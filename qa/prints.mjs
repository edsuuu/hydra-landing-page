import { spawn } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:net';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'qa/saida');
const APP_PORT = Number(process.env.PORTA ?? 4510);
const CDP_PORT = APP_PORT + 1;
const APP_URL = `http://127.0.0.1:${APP_PORT}/`;
const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PRINT_WIDTHS = [1440, 768, 375];
const SCROLL_WIDTHS = [320, 1024, 1179, 1180, 1920];
const FORM_WIDTHS = [1440, 768, 375, 320];

const sleep = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

async function assertPortFree(port) {
    await new Promise((resolve, reject) => {
        const server = createServer();
        server.once('error', () => reject(new Error(`porta ${port} ocupada`)));
        server.listen(port, '127.0.0.1', () => server.close(resolve));
    });
}

async function waitFor(description, check) {
    for (let attempt = 0; attempt < 100; attempt++) {
        const result = await check().catch(() => null);
        if (result) return result;
        await sleep(100);
    }
    throw new Error(`tempo esgotado esperando ${description}`);
}

function stop(child) {
    if (child.exitCode !== null || child.signalCode !== null) return Promise.resolve();
    return new Promise((resolve) => {
        child.once('exit', resolve);
        child.kill();
    });
}

/** Chrome sem janela com perfil temporário próprio. Chame close() no finally. */
export async function openChrome(port = CDP_PORT) {
    await assertPortFree(port);
    const profile = mkdtempSync('/tmp/hydra-landing-page-');
    const chrome = spawn(
        CHROME,
        [
            '--headless=new',
            '--disable-gpu',
            '--no-first-run',
            '--hide-scrollbars',
            `--remote-debugging-port=${port}`,
            '--remote-debugging-address=127.0.0.1',
            `--user-data-dir=${profile}`,
            'about:blank',
        ],
        { stdio: 'ignore' },
    );
    let spawnError;
    chrome.on('error', (error) => (spawnError = error));
    const close = async () => {
        if (!spawnError) await stop(chrome);
        rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
    };
    try {
        const page = await waitFor('o Chrome', async () => {
            if (spawnError) return { spawnError };
            const targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
            return targets.find((target) => target.type === 'page');
        });
        if (page.spawnError) throw new Error(`Chrome não abriu (${CHROME}): ${page.spawnError.message}`);
        const socket = new WebSocket(page.webSocketDebuggerUrl);
        await new Promise((resolve, reject) => {
            socket.onopen = resolve;
            socket.onerror = () => reject(new Error('CDP não conectou'));
        });
        const pending = new Map();
        const listeners = [];
        let lastId = 0;
        socket.onmessage = (event) => {
            const message = JSON.parse(event.data);
            if (!message.id) return listeners.forEach((listener) => listener(message.method, message.params));
            pending.get(message.id)?.(message);
            pending.delete(message.id);
        };
        const send = (method, params = {}) =>
            new Promise((resolve, reject) => {
                const id = ++lastId;
                const timer = setTimeout(() => reject(new Error(`CDP sem resposta: ${method}`)), 30000);
                pending.set(id, ({ result, error }) => {
                    clearTimeout(timer);
                    if (error) return reject(new Error(`CDP ${method}: ${error.message}`));
                    resolve(result);
                });
                socket.send(JSON.stringify({ id, method, params }));
            });
        const evaluate = async (expression) => {
            const { result, exceptionDetails } = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
            if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
            return result.value;
        };
        return {
            send,
            evaluate,
            on: (listener) => listeners.push(listener),
            close: async () => {
                socket.close();
                await close();
            },
        };
    } catch (error) {
        await close();
        throw error;
    }
}

export async function startPreview() {
    await assertPortFree(APP_PORT);
    const server = spawn(process.execPath, [join(ROOT, 'node_modules/vite/bin/vite.js'), 'preview', '--host', '127.0.0.1', '--port', String(APP_PORT), '--strictPort'], { cwd: ROOT, stdio: 'ignore' });
    try {
        await waitFor('o vite preview (rodou npm run build?)', async () => (await fetch(APP_URL)).ok);
    } catch (error) {
        await stop(server);
        throw error;
    }
    return { url: APP_URL, close: () => stop(server) };
}

function watchPage(chrome, failures) {
    const requests = new Map();
    chrome.on((method, params) => {
        if (method === 'Network.requestWillBeSent') {
            const { url } = params.request;
            requests.set(params.requestId, url);
            if (!url.startsWith(APP_URL) && !url.startsWith('data:')) failures.add(`pedido para fora de 127.0.0.1: ${url}`);
        }
        if (method === 'Network.loadingFailed' && !params.canceled) failures.add(`pedido falhou: ${requests.get(params.requestId)} (${params.errorText})`);
        if (method === 'Network.responseReceived') {
            const { url, status, mimeType } = params.response;
            if (status >= 400) failures.add(`pedido com status ${status}: ${url}`);
            // o vite preview responde index.html com 200 para arquivo que não existe
            if (['Image', 'Font'].includes(params.type) && mimeType === 'text/html') failures.add(`arquivo não existe: ${url}`);
        }
        if (method === 'Runtime.consoleAPICalled' && params.type === 'error') failures.add(`erro no console: ${params.args.map((arg) => arg.value ?? arg.description).join(' ')}`);
        if (method === 'Runtime.exceptionThrown') failures.add(`exceção: ${params.exceptionDetails.exception?.description ?? params.exceptionDetails.text}`);
        if (method === 'Log.entryAdded' && params.entry.level === 'error') failures.add(`erro no console: ${params.entry.text} ${params.entry.url ?? ''}`);
    });
}

async function openAt(chrome, width, height, hash = '') {
    await chrome.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 768 });
    await chrome.send('Page.navigate', { url: 'about:blank' });
    await chrome.send('Page.navigate', { url: APP_URL + hash });
    await waitFor('a página', () => chrome.evaluate(`location.href.startsWith('${APP_URL}') && document.readyState === 'complete' && !!document.querySelector('#root > *')`));
    await chrome.evaluate('document.fonts.ready.then(() => new Promise((resolve) => setTimeout(resolve, 500)))');
}

const KEY_CODES = { Tab: 9, Enter: 13, ArrowLeft: 37, ArrowRight: 39 };

async function pressKey(chrome, key) {
    const base = { key, code: key, windowsVirtualKeyCode: KEY_CODES[key] };
    await chrome.send('Input.dispatchKeyEvent', { type: 'keyDown', ...base, ...(key === 'Enter' && { text: '\r' }) });
    await chrome.send('Input.dispatchKeyEvent', { type: 'keyUp', ...base });
}

async function waitScrollEnd(chrome) {
    let last = -1;
    let still = 0;
    while (still < 3) {
        await sleep(50);
        const current = await chrome.evaluate('scrollY');
        still = current === last ? still + 1 : 0;
        last = current;
    }
}

async function checkScrollWidth(chrome, width, failures, state = '') {
    const scrollWidth = await chrome.evaluate('document.documentElement.scrollWidth');
    if (scrollWidth !== width) failures.add(`${width}${state}: rolagem horizontal (scrollWidth ${scrollWidth})`);
}

const FADED = (selector) => `[...document.querySelectorAll('${selector}')]
    .filter((element) => getComputedStyle(element).opacity !== '1')
    .map((element) => (element.id || element.tagName.toLowerCase()) + ' com opacidade ' + getComputedStyle(element).opacity)`;

async function checkOpacity(chrome, label, selector, failures) {
    let faded = [];
    await waitFor('opacidade 1', async () => (faded = await chrome.evaluate(FADED(selector))).length === 0).catch(() => {});
    faded.forEach((element) => failures.add(`${label}: ${element}`));
}

async function printWidth(chrome, width, failures) {
    await openAt(chrome, width, 900);
    await checkScrollWidth(chrome, width, failures);
    const structure = await chrome.evaluate(`({ sections: document.querySelectorAll('section').length, footer: !!document.querySelector('footer') })`);
    if (!structure.sections || !structure.footer) failures.add(`${width}: a página não tem <section> ou <footer>`);
    await chrome.evaluate(`window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' })`);
    await sleep(500);
    await checkOpacity(chrome, `${width} no fim da rolagem`, 'footer', failures);

    const height = await chrome.evaluate('document.documentElement.scrollHeight');
    await chrome.evaluate(`window.scrollTo({ top: 0, behavior: 'instant' })`);
    await chrome.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 768 });
    // imagem lazy só é pedida quando o slide chega perto da tela; a que está com display: none nunca é
    const slideTo = (index) => chrome.evaluate(`document.querySelectorAll('.swiper').forEach((element) => element.swiper.slideTo(${index}, 0))`);
    for (const index of [1, 2, 3]) {
        await slideTo(index);
        await sleep(200);
    }
    await slideTo(0);
    let missing = [];
    await waitFor('as imagens', async () => {
        missing = await chrome.evaluate(`[...document.images].filter((image) => image.checkVisibility() && (!image.complete || !image.naturalWidth)).map((image) => image.currentSrc || image.src)`);
        return missing.length === 0;
    }).catch(() => {});
    missing.forEach((source) => failures.add(`${width}: imagem não carregou: ${source}`));
    await checkOpacity(chrome, width, 'section, footer, [data-entra]', failures);
    const hasFont = await chrome.evaluate(`[...document.fonts].some((font) => font.family.includes('Montserrat') && font.status === 'loaded')`);
    if (!hasFont) failures.add(`${width}: fonte Montserrat não carregou`);
    await sleep(500);

    const bodyHeight = await chrome.evaluate('Math.ceil(document.body.getBoundingClientRect().height)');
    const { data } = await chrome.send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width, height: bodyHeight, scale: 1 } });
    writeFileSync(join(OUT, `${width}.png`), Buffer.from(data, 'base64'));
}

async function checkWidth(chrome, width, failures) {
    await openAt(chrome, width, 900);
    await checkScrollWidth(chrome, width, failures);
    if (width !== 1180) return;
    const menu = await chrome.evaluate(
        `[...document.querySelectorAll('header nav a')].map((link) => ({ text: link.textContent, height: link.offsetHeight, size: parseFloat(getComputedStyle(link).fontSize) }))`,
    );
    if (menu.length !== 4) failures.add(`1180: o menu tem ${menu.length} links, esperado 4`);
    menu.filter((link) => !link.height || link.height >= 2 * link.size).forEach((link) => failures.add(`1180: link "${link.text}" escondido ou em duas linhas`));
}

/** Campo vazio, inválido e focado: o rótulo sobe e divide o vão acima do campo com o texto do erro. */
async function checkFormLabels(chrome, width, failures) {
    await openAt(chrome, width, 900);
    await chrome.evaluate(`document.querySelector('form button').click()`);
    const fields = await chrome.evaluate(`(async () => {
        const fields = [];
        for (const input of document.querySelectorAll('form :user-invalid')) {
            input.focus();
            const [label, error] = ['label', 'span'].map((tag) => input.parentElement.querySelector(tag));
            await new Promise((resolve) => setTimeout(resolve, 50));
            await Promise.all(label.getAnimations().map((animation) => animation.finished));
            const [labelBox, errorBox] = [label, error].map((element) => element.getBoundingClientRect());
            fields.push({
                id: input.id,
                floating: labelBox.bottom <= input.getBoundingClientRect().top,
                visible: getComputedStyle(error).visibility === 'visible',
                gap: Math.round(errorBox.left - labelBox.right),
                errorBelow: errorBox.top >= input.getBoundingClientRect().bottom,
            });
        }
        return fields;
    })()`);
    if (fields.length !== 5) failures.add(`${width}: ${fields.length} campos inválidos no formulário vazio, esperado 5`);
    fields
        .filter((field) => !field.floating || !field.visible || (field.gap < 8 && !field.errorBelow))
        .forEach((field) => failures.add(`${width}: rótulo e erro se sobrepõem: ${JSON.stringify(field)}`));
}

async function checkForm(chrome, failures) {
    await openAt(chrome, 1440, 900);
    const requests = [];
    chrome.on((method, params) => method === 'Network.requestWillBeSent' && requests.push(params.request.url.slice(0, 80)));
    const read = () =>
        chrome.evaluate(`({
            invalid: document.querySelectorAll('form :user-invalid').length,
            errors: [...document.querySelectorAll('form span')].filter((error) => getComputedStyle(error).visibility === 'visible').length,
            status: document.querySelector('form [role=status]').textContent,
            disabled: document.querySelector('form button').getAttribute('aria-disabled') === 'true',
            focused: document.activeElement === document.querySelector('form button'),
            first: document.querySelector('#firstName').value,
            marked: window.formMarker === true,
        })`);
    const expect = (label, condition, state) => condition || failures.add(`formulário ${label}: ${JSON.stringify(state)}`);
    // rola antes para as imagens lazy não contarem como pedido do envio
    await chrome.evaluate(`window.formMarker = true; document.querySelector('form button').scrollIntoView({ behavior: 'instant', block: 'center' })`);
    await sleep(500);
    requests.length = 0;

    await chrome.evaluate(`document.querySelector('form button').click()`);
    const empty = await read();
    expect('vazio', empty.invalid === 5 && empty.errors === 5 && empty.status === '', empty);

    for (const [id, text] of Object.entries({ firstName: 'Ada', lastName: 'Silva', email: 'ada', subject: 'VR', message: 'Olá' })) {
        await chrome.evaluate(`document.getElementById('${id}').focus()`);
        await chrome.send('Input.insertText', { text });
    }
    await chrome.evaluate(`document.querySelector('form button').click()`);
    const badEmail = await read();
    expect('com e-mail inválido', badEmail.invalid === 1 && badEmail.errors === 1 && badEmail.status === '', badEmail);

    await chrome.evaluate(`document.getElementById('email').focus()`);
    await chrome.send('Input.insertText', { text: '@example.com' });
    await chrome.evaluate(`document.querySelector('form button').focus()`);
    await pressKey(chrome, 'Enter');
    const sending = await read();
    expect('enviando', sending.status.startsWith('Sending') && sending.disabled && sending.focused, sending);
    await sleep(900);
    const sent = await read();
    expect('enviado', sent.status.startsWith('Thank you') && !sent.disabled && sent.focused && sent.first === '' && sent.errors === 0 && sent.marked, sent);
    for (const target of ['form button', '#firstName']) {
        await chrome.evaluate(`document.querySelector('${target}').focus()`);
        await pressKey(chrome, 'Enter');
        await sleep(100);
        const again = await read();
        expect(`com Enter repetido em ${target}`, again.invalid === 0 && again.errors === 0 && again.status.startsWith('Thank you'), again);
    }
    await chrome.send('Input.insertText', { text: 'Ada' });
    await pressKey(chrome, 'Enter');
    const restarted = await read();
    expect('recomeçado depois do envio', restarted.invalid === 4 && restarted.errors === 4 && restarted.status === '', restarted);
    if (requests.length) failures.add(`formulário: pedido de rede no envio: ${requests.join(', ')}`);
}

const REDUCED = (value) => ({ features: [{ name: 'prefers-reduced-motion', value }] });

/** Entradas: esperam fora da tela, tocam ao chegar e nunca escondem nada sem o observador ou com movimento reduzido. */
async function checkMotion(chrome, failures) {
    const read = () =>
        chrome.evaluate(`({
            entries: document.querySelectorAll('[data-entra]').length,
            hidden: [...document.querySelectorAll('[data-entra]')].filter((element) => getComputedStyle(element).opacity !== '1').length,
            running: document.getAnimations().filter((animation) => animation.playState === 'running').length,
        })`);
    await openAt(chrome, 1440, 900);
    const before = await read();
    if (!before.hidden) failures.add(`movimento: nenhuma entrada espera fora da tela: ${JSON.stringify(before)}`);
    if (!before.running) failures.add('movimento: o topo está parado');
    for (const id of ['about', 'why', 'technologies', 'how-to', 'join']) {
        await chrome.evaluate(`document.getElementById('${id}').scrollIntoView({ behavior: 'instant' })`);
        await sleep(300);
    }
    await chrome.evaluate(`window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' })`);
    await checkOpacity(chrome, 'movimento depois de rolar', '[data-entra]', failures);

    await chrome.send('Emulation.setEmulatedMedia', REDUCED('reduce'));
    await openAt(chrome, 1440, 900);
    const reduced = await read();
    if (reduced.hidden || reduced.running) failures.add(`movimento reduzido: ${JSON.stringify(reduced)}`);
    await chrome.send('Emulation.setEmulatedMedia', REDUCED('no-preference'));

    const { identifier } = await chrome.send('Page.addScriptToEvaluateOnNewDocument', { source: 'delete window.IntersectionObserver' });
    await openAt(chrome, 1440, 900);
    await sleep(2000);
    const withoutObserver = await read();
    if (withoutObserver.hidden) failures.add(`sem IntersectionObserver: ${JSON.stringify(withoutObserver)}`);
    await chrome.send('Page.removeScriptToEvaluateOnNewDocument', { identifier });
}

async function checkHash(chrome, width, failures) {
    await openAt(chrome, width, 900, '#about');
    await chrome.evaluate(`window.scrollTo({ top: 3000, behavior: 'instant' })`);
    await sleep(500);
    await chrome.send('Page.reload');
    await sleep(1500);
    const reloaded = await chrome.evaluate('scrollY');
    if (reloaded < 2500) failures.add(`${width}: recarregar em 3000 px com #about foi para ${reloaded} px`);
    for (const id of ['about', 'technologies', 'join']) {
        await openAt(chrome, width, 900, `#${id}`);
        const top = await chrome.evaluate(`document.querySelector('#${id} h2').getBoundingClientRect().top`);
        if (top < 0 || top > 450) failures.add(`${width}: abrir com #${id} deixa o título em ${Math.round(top)} px`);
    }
}

const FOCUS_RING = `(() => {
    const element = document.activeElement;
    const box = element.getBoundingClientRect();
    const clip = element.closest('.swiper')?.getBoundingClientRect() ?? { left: 0, top: 0, right: innerWidth, bottom: innerHeight };
    return {
        name: element.id || element.getAttribute('aria-label') || element.textContent,
        outline: getComputedStyle(element).outlineWidth,
        room: Math.floor(Math.min(box.top, box.left, innerHeight - box.bottom, innerWidth - box.right, box.top - clip.top, box.left - clip.left, clip.bottom - box.bottom, clip.right - box.right)),
    };
})()`;

/** Tab pela página toda: elemento, contorno de 3 px e afastamento de 3 px dentro da janela e do carrossel. */
async function checkFocusRing(chrome, width, failures) {
    await openAt(chrome, width, 900);
    let stops = 0;
    for (;;) {
        await pressKey(chrome, 'Tab');
        const isNew = await chrome.evaluate(`(() => {
            const element = document.activeElement;
            window.focusStops ??= new Set([document.body]);
            return !window.focusStops.has(element) && !!window.focusStops.add(element);
        })()`);
        if (!isNew) break;
        await waitScrollEnd(chrome);
        let stop;
        // a rolagem suave pode demorar a começar
        await waitFor('o anel inteiro', async () => {
            stop = await chrome.evaluate(FOCUS_RING);
            return stop.outline === '3px' && stop.room >= 6;
        }).catch(() => failures.add(`${width}: anel de foco cortado: ${JSON.stringify(stop)}`));
        stops++;
    }
    if (stops < 30) failures.add(`${width}: Tab parou em ${stops} elementos, esperado pelo menos 30`);
}

async function checkCarouselKeys(chrome, failures) {
    await openAt(chrome, 768, 900);
    const read = () =>
        chrome.evaluate(`({
            slides: [...document.querySelectorAll('.swiper')].map((element) => element.swiper.activeIndex).join(),
            visible: [...document.querySelectorAll('.swiper')].filter((element) => { const box = element.getBoundingClientRect(); return box.bottom > 0 && box.top < innerHeight; }).length,
            focused: document.activeElement === document.querySelector('#how-to [aria-label="Next slide"]'),
        })`);
    await chrome.evaluate(`document.querySelector('#how-to [aria-label="Next slide"]').focus({ preventScroll: true })`);
    await chrome.evaluate(`window.scrollTo({ top: scrollY + document.querySelector('#why .swiper').getBoundingClientRect().bottom - 80, behavior: 'instant' })`);
    for (const [key, slides] of [
        ['ArrowRight', '0,0,1'],
        ['ArrowRight', '0,0,2'],
        ['ArrowRight', '0,0,2'],
        ['ArrowLeft', '0,0,1'],
        ['Enter', '0,0,2'],
    ]) {
        await pressKey(chrome, key);
        await sleep(400);
        const state = await read();
        if (state.slides !== slides || !state.focused || state.visible < 2) failures.add(`carrosséis: ${key} deu ${JSON.stringify(state)}, esperado ${slides}`);
    }
    await chrome.evaluate(`document.querySelector('#how-to .swiper-pagination-bullet').focus()`);
    await pressKey(chrome, 'Enter');
    await sleep(400);
    const { slides } = await read();
    if (slides !== '0,0,0') failures.add(`carrosséis: Enter no primeiro marcador deu ${slides}, esperado 0,0,0`);
}

/** Girar o tablet ou estreitar a janela destrava o carrossel sem recarregar: a seta "Next" tem de acender. */
async function checkCarouselResize(chrome, failures) {
    for (const [from, to] of [
        [1440, 768],
        [1440, 375],
        [1366, 1024],
        [1180, 820],
    ]) {
        await openAt(chrome, from, 900);
        await chrome.send('Emulation.setDeviceMetricsOverride', { width: to, height: 900, deviceScaleFactor: 1, mobile: to < 768 });
        await sleep(500);
        const arrows = await chrome.evaluate(
            `['Previous slide', 'Next slide'].map((name) => [...document.querySelectorAll('[aria-label="' + name + '"]')].filter((arrow) => arrow.checkVisibility()).map((arrow) => arrow.getAttribute('aria-disabled')).join()).join(' | ')`,
        );
        if (arrows !== 'true,true,true | false,false,false') failures.add(`carrosséis: de ${from} para ${to} sem recarregar, aria-disabled das setas deu ${arrows}`);
    }
}

async function checkLargeFont(chrome, failures) {
    await chrome.send('Page.setFontSizes', { fontSizes: { standard: 32 } });
    for (const width of [...PRINT_WIDTHS, 320]) {
        await checkFormLabels(chrome, width, failures);
        await checkScrollWidth(chrome, width, failures, ' com fonte de 32 px');
        await chrome.evaluate(`document.querySelector('header button').click()`);
        await sleep(400);
        await checkScrollWidth(chrome, width, failures, ' com fonte de 32 px e menu aberto');
        const height = await chrome.evaluate('document.documentElement.scrollHeight');
        await chrome.evaluate(`window.scrollTo({ top: 0, behavior: 'instant' })`);
        // meia escala: com a janela de 1440 por 10 mil px, a captura em escala 1 não volta
        await chrome.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 0.5, mobile: width < 768 });
        await sleep(500);
        const { data } = await chrome.send('Page.captureScreenshot', { format: 'png' });
        writeFileSync(join(OUT, `fonte-32px-${width}.png`), Buffer.from(data, 'base64'));
    }
    await chrome.send('Page.setFontSizes', { fontSizes: { standard: 16 } });
}

async function main() {
    const failures = new Set();
    mkdirSync(OUT, { recursive: true });
    let preview;
    let chrome;
    try {
        preview = await startPreview();
        chrome = await openChrome();
        watchPage(chrome, failures);
        await Promise.all(['Page.enable', 'Runtime.enable', 'Network.enable', 'Log.enable'].map((method) => chrome.send(method)));
        // sem janela a página não tem foco e :focus nunca casa
        await chrome.send('Emulation.setFocusEmulationEnabled', { enabled: true });
        for (const width of PRINT_WIDTHS) await printWidth(chrome, width, failures);
        for (const width of SCROLL_WIDTHS) await checkWidth(chrome, width, failures);
        for (const width of FORM_WIDTHS) await checkFormLabels(chrome, width, failures);
        await checkForm(chrome, failures);
        await checkMotion(chrome, failures);
        for (const width of PRINT_WIDTHS) await checkHash(chrome, width, failures);
        for (const width of PRINT_WIDTHS) await checkFocusRing(chrome, width, failures);
        await checkCarouselKeys(chrome, failures);
        await checkCarouselResize(chrome, failures);
        await checkLargeFont(chrome, failures);
    } finally {
        await chrome?.close();
        await preview?.close();
    }
    if (failures.size) {
        console.error(`qa: ${failures.size} falha(s)\n- ${[...failures].join('\n- ')}`);
        process.exitCode = 1;
        return;
    }
    console.log(
        `qa: ok. Prints em qa/saida (${PRINT_WIDTHS.join(', ')}); scrollWidth conferido também em ${SCROLL_WIDTHS.join(', ')}; formulário conferido vazio, inválido, enviando e enviado; rótulo e erro sem sobreposição em ${FORM_WIDTHS.join(', ')}; endereço com #secao, anel de foco, setas dos carrosséis (teclado e mudança de largura) e fonte de 32 px conferidos; entradas conferidas com rolagem, com movimento reduzido e sem IntersectionObserver.`,
    );
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) await main();

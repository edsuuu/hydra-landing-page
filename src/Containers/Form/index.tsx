import { FormEvent, useState } from 'react';
import { FiCheckCircle, FiLoader } from 'react-icons/fi';
import Button from '../../Components/Button';
import { FormContact, FormsContactGroup, FormMainContact, TitleFormContact, ButtonContainer } from './styled';

const fields = [
    { name: 'firstName', label: 'First Name', type: 'text', autoComplete: 'given-name', required: true, error: 'Required' },
    { name: 'lastName', label: 'Last Name', type: 'text', autoComplete: 'family-name', required: true, error: 'Required' },
    { name: 'email', label: 'E-Mail', type: 'email', autoComplete: 'email', required: true, error: 'Enter a valid e-mail' },
    { name: 'phone', label: 'Phone Number (optional)', type: 'tel', autoComplete: 'tel', required: false },
    { name: 'subject', label: 'Subject', type: 'text', autoComplete: 'off', required: true, error: 'Required' },
];

const statusText = {
    idle: '',
    sending: 'Sending your message…',
    sent: 'Thank you! This is a demo form, so your message was not delivered.',
};

export default function Form() {
    const [status, setStatus] = useState<keyof typeof statusText>('idle');

    const send = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const form = event.currentTarget;
        if (status === 'sent') form.reset();
        if (status !== 'idle') return;

        setStatus('sending');
        // ponytail: envio simulado, nada sai do navegador; trocar esta espera pelo fetch quando houver destino
        await new Promise((resolve) => setTimeout(resolve, 600));
        form.reset();
        setStatus('sent');
    };

    return (
        <FormMainContact data-cena data-entra>
            <TitleFormContact>
                <h2>JOIN HYDRA</h2>
                <p>Let’s Build Your VR Experience</p>
            </TitleFormContact>
            <FormContact onSubmit={send} onInput={() => status === 'sent' && setStatus('idle')} aria-busy={status === 'sending'}>
                {fields.map(({ label, error, required, ...field }) => (
                    <FormsContactGroup key={field.name}>
                        <input {...field} id={field.name} placeholder=" " required={required && status !== 'sent'} readOnly={status === 'sending'} aria-describedby={error && `${field.name}-error`} />
                        <label htmlFor={field.name}>{label}</label>
                        {error && <span id={`${field.name}-error`}>{error}</span>}
                    </FormsContactGroup>
                ))}
                <FormsContactGroup>
                    <textarea
                        id="message"
                        name="message"
                        placeholder=" "
                        required={status !== 'sent'}
                        readOnly={status === 'sending'}
                        aria-describedby="message-error"
                        onFocus={(event) => event.currentTarget.scrollIntoView({ block: 'nearest' })}
                    />
                    <label htmlFor="message">Tell Us Something...</label>
                    <span id="message-error">Required</span>
                </FormsContactGroup>
                <ButtonContainer>
                    <Button primary={false} text={status === 'sending' ? 'SENDING…' : 'SEND TO HYDRA'} disabled={status === 'sending'} />
                    <p role="status" data-status={status}>
                        {status === 'sending' && <FiLoader aria-hidden />}
                        {status === 'sent' && <FiCheckCircle aria-hidden />}
                        {statusText[status]}
                    </p>
                </ButtonContainer>
            </FormContact>
        </FormMainContact>
    );
}

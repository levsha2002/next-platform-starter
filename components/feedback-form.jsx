'use client';

import { useState } from 'react';
import { Alert } from './alert';
import { Card } from './card';

export function FeedbackForm() {
    const [status, setStatus] = useState(null);
    const [error, setError] = useState(null);

    const handleFormSubmit = async (event) => {
        event.preventDefault();
        try {
            setStatus('pending');
            setError(null);
            const myForm = event.target;
            const formData = new FormData(myForm);
            const res = await fetch('/__forms.html', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: new URLSearchParams(formData).toString()
            });
            if (res.status === 200) {
                setStatus('ok');
                myForm.reset();
            } else {
                setStatus('error');
                setError(`${res.status} ${res.statusText}`);
            }
        } catch (e) {
            setStatus('error');
            setError(`${e}`);
        }
    };

    return (
        <div className="w-full md:max-w-md">
            <Card title="Leave Feedback">
                <form name="feedback" onSubmit={handleFormSubmit} className="flex flex-col gap-3 align-center">
                    <input type="hidden" name="form-name" value="feedback" />
                    <p className="hidden">
                        <label>
                            Don&apos;t fill this out if you&apos;re human: <input name="bot-field" />
                        </label>
                    </p>
                    <label className="sr-only" htmlFor="feedback-name">
                        Name
                    </label>
                    <input id="feedback-name" name="name" type="text" placeholder="Name" required className="input" />
                    <label className="sr-only" htmlFor="feedback-email">
                        Email (optional)
                    </label>
                    <input
                        id="feedback-email"
                        name="email"
                        type="email"
                        placeholder="Email (optional)"
                        className="input"
                    />
                    <label className="sr-only" htmlFor="feedback-message">
                        Message
                    </label>
                    <input
                        id="feedback-message"
                        name="message"
                        type="text"
                        placeholder="Message"
                        required
                        className="input"
                    />
                    <button className="btn" type="submit" disabled={status === 'pending'}>
                        {status === 'pending' ? 'Sending…' : 'Submit'}
                    </button>
                    {status === 'ok' && <Alert type="success">Submitted!</Alert>}
                    {status === 'error' && <Alert type="error">{error}</Alert>}
                </form>
            </Card>
        </div>
    );
}

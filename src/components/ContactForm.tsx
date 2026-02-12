"use client";

import { useState } from "react";
import { z } from "zod";

export const contactSchema = z.object({
    name: z
        .string()
        .min(3, "Nome deve ter pelo menos 3 caracteres"),

    email: z
        .string()
        .email("Email inválido"),

    message: z
        .string()
        .min(10, "Mensagem deve ter pelo menos 10 caracteres"),
});

export type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactForm() {
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [success, setSuccess] = useState(false);

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setSuccess(false);

        const formData = new FormData(event.currentTarget);

        const data = {
            name: formData.get("name")?.toString() || "",
            email: formData.get("email")?.toString() || "",
            message: formData.get("message")?.toString() || "",
        };

        const result = contactSchema.safeParse(data);

        if (!result.success) {
            const fieldErrors: Record<string, string> = {};

            result.error.issues.forEach(issue => {
                const field = issue.path[0] as string;
                fieldErrors[field] = issue.message;
            });

            setErrors(fieldErrors);
            return;
        }

        setErrors({});
        setSuccess(true);
    }

    return (
        <form onSubmit={handleSubmit} noValidate>
            <div>
                <label htmlFor="name">Nome</label>
                <input id="name" name="name" />
                {errors.name && (
                    <span role="alert">{errors.name}</span>
                )}
            </div>

            <div>
                <label htmlFor="email">Email</label>
                <input id="email" name="email" />
                {errors.email && (
                    <span role="alert">{errors.email}</span>
                )}
            </div>

            <div>
                <label htmlFor="message">Mensagem</label>
                <textarea id="message" name="message" />
                {errors.message && (
                    <span role="alert">{errors.message}</span>
                )}
            </div>

            <button type="submit">Enviar</button>

            {success && (
                <p>Mensagem enviada com sucesso!</p>
            )}
        </form>
    );
}
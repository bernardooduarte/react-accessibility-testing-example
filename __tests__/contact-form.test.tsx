import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import ContactForm from "@/src/components/ContactForm";

describe("ContactForm", () => {
    it("should show validation errors when form is empty", async () => {
        render(<ContactForm />);

        fireEvent.click(screen.getByRole("button", { name: /enviar/i }));

        expect(await screen.findByText(/nome deve ter pelo menos 3 caracteres/i)).toBeInTheDocument();
        expect(await screen.findByText(/email inválido/i)).toBeInTheDocument();
        expect(await screen.findByText(/mensagem deve ter pelo menos 10 caracteres/i)).toBeInTheDocument();
    });

    it("should submit successfully with valid data", async () => {
        render(<ContactForm />);

        fireEvent.change(screen.getByLabelText(/nome/i), {
            target: { value: "Bernardo" }
        });

        fireEvent.change(screen.getByLabelText(/email/i), {
            target: { value: "bernardo@email.com" }
        });

        fireEvent.change(screen.getByLabelText(/mensagem/i), {
            target: { value: "Mensagem válida com mais de 10 caracteres" }
        });

        fireEvent.click(screen.getByRole("button", { name: /enviar/i }));

        expect(await screen.findByText(/mensagem enviada com sucesso/i)).toBeInTheDocument();
    });
});
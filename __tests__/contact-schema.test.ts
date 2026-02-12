import { contactSchema } from "@/src/components/ContactForm";

describe("contactSchema", () => {

    it("should fail when email is invalid", () => {
        const result = contactSchema.safeParse({
            name: "Bernardo",
            email: "email-invalido",
            message: "Mensagem válida suficiente"
        });

        expect(result.success).toBe(false);
    });

    it("should pass with valid data", () => {
        const result = contactSchema.safeParse({
            name: "Bernardo",
            email: "bernardoduarte.mg@email.com",
            message: "Mensagem válida suficiente"
        });

        expect(result.success).toBe(true);
    });

});
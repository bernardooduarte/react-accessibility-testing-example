export default function ContactForm() {
    return (
        <form>
            <h2>Fale conosco</h2>

            <div>
                <label htmlFor="nome">Nome:</label>
                <input type="text" name="nome" id="nome" />
            </div>

            <button type="submit" aria-label="Enviar formulário de contato">
                <svg width="20" height="20" viewBox="0 0 20 20">
                    <path d="M2 10h16M10 2l8 8-8 8" stroke="currentColor" fill="none" />
                </svg>
            </button>
        </form>
    )
}
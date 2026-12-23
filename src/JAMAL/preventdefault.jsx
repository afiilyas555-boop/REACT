
export function Prevent() {
    function handleSubmit(e) {
    e.preventDefault();

    console.log("Form submitted !");
}

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Votre nom" />

            <button type="submit">
                Envoyer
            </button>
        </form>
    );
}
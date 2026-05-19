
document.querySelector(".form-contato").addEventListener("submit", function(e) {
    e.preventDefault();

    const nome = this.querySelector("input[type=text]").value;
    const email = this.querySelector("input[type=email]").value;
    const mensagem = this.querySelector("textarea").value;

    const texto = `Olá, me chamo ${nome}%0AEmail: ${email}%0AMensagem: ${mensagem}`;

    const numero = "5583998943094"; // seu número
    const url = `https://wa.me/${numero}?text=${texto}`;

    window.open(url, "_blank");
});

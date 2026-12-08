const formulario = document.getElementById("form-login");
const campoSenha = document.getElementById("senha");
const botaoMostrar = document.getElementById("mostrar-senha");
const mensagem = document.getElementById("login-status");

botaoMostrar.addEventListener("click", () => {
    const mostrar = campoSenha.type === "password";

    campoSenha.type = mostrar ? "text" : "password";

    botaoMostrar.setAttribute(
        "aria-label",
        mostrar ? "Ocultar senha" : "Mostrar senha"
    );

    botaoMostrar.setAttribute("aria-pressed", String(mostrar));

    document.getElementById("risco-olho").style.display =
        mostrar ? "block" : "none";
});
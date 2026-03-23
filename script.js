document.getElementById("formContato").addEventListener("submit", function(e) {
    e.preventDefault();

    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let mensagem = document.getElementById("mensagem").value;

    if (nome === "" || email === "" || mensagem === "") {
        alert("Preencha todos os campos!");
        return;
    }

    if (!email.includes("@")) {
        alert("Digite um email válido!");
        return;
    }

    alert("Mensagem enviada com sucesso!");

    document.getElementById("formContato").reset();
});

function toggleTema() {
    document.body.classList.toggle("dark");
}
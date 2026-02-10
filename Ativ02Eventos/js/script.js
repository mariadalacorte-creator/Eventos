// pega o botão pelo id
const botao = document.getElementById("btn");

// adiciona o evento de clique
botao.addEventListener("click", function () {

    // pega os valores dos inputs
    const v1 = Number(document.getElementById("valor1").value);
    const v2 = Number(document.getElementById("valor2").value);

    // soma os valores
    const resultado = v1 + v2;

    // mostra o resultado em um alert
    alert("O resultado da soma é: " + resultado);
});

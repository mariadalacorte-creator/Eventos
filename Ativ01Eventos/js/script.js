//usando addeventlistener para apertar botão e o fundo mudar de cor
const btn = document.getElementById("btn");

function alteraFundo(){ //para mudar de cor conforme clica nas setas
    const fundo = document.body;

    fundo.style.backgroundColor = fundo.style.backgroundColor=== "pink" ? "green": "pink";
}

btn.addEventListener("click", alteraFundo)
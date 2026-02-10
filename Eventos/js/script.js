const btn = document.getElementById("btn");
btn.addEventListener("click", () => { //aerofunction
    confirm ("Parabéns você clicou no botão");
})

function alteraFundo(){ //para mudar de cor conforme clica nas setas
    const fundo = document.body;

    fundo.style.backgroundColor = fundo.style.backgroundColor=== "pink" ? "green": "pink";
}


let valor1 = 0;
let valor2= 0;
document.addEventListener("keydown", (e) =>{ //e do evento
    console.log(e.key); //para descobrir qual tecla foi escolhida no console (key para a tecla apenas)

    const quad = document.getElementById("quad");

    if(e.key === "ArrowRight"){
    valor1 += 10;
    quad.style.left = valor1 + "px";
    }

    if(e.key === "ArrowLeft"){
    valor1 -= 10;
    quad.style.left = valor1 + "px";
    }

    if(e.key === "ArrowUp"){
    valor2 -= 10;
    quad.style.top = valor2 + "px";
    }

    if(e.key === "ArrowDown"){
    valor2 += 10;
    quad.style.top = valor2 + "px";
    }

    alteraFundo();
});
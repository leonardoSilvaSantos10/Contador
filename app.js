function incrementar() {
    let p = document.getElementById("contador");
    let valor = parseInt(p.textContent);
    p.textContent = valor + 1;
}

function decrementar() {
    let p = document.getElementById("contador");
    let valor = parseInt(p.textContent);
    p.textContent = valor - 1;
}
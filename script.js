function calcular() {
    const preco = parseFloat(document.getElementById("preco").value);
    const taxa = parseFloat(document.getElementById("taxa").value);
    const desconto = parseFloat(document.getElementById("desconto").value) || 0;

    if (isNaN(preco) || isNaN(taxa)) {
        alert("Preencha os campos corretamente!");
        return;
    }

    // cálculo da taxa
    const valorTaxa = (preco * taxa) / 100;

    // cálculo final
    let lucro = (preco - desconto) - valorTaxa;

    // arredondar para cima
    lucro = Math.ceil(lucro);

    // mostrar resultados
    document.getElementById("out-taxa").textContent = "R$ " + valorTaxa.toFixed(2);

    const outLucro = document.getElementById("out-lucro");
    outLucro.textContent = "R$ " + lucro.toFixed(2);

    // cor dinâmica
    if (lucro < 50) {
        outLucro.style.color = "red";
    } else {
        outLucro.style.color = "green";
    }

    document.getElementById("resultado").classList.remove("hidden");
}

// impedir recarregamento do form
document.getElementById("calc-form").addEventListener("submit", function(e) {
    e.preventDefault();
    calcular();
});
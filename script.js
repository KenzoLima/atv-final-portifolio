function alternarCuriosidade() {
    const botaoCuriosidade = document.querySelector("#botao-curiosidade");
    const textoCuriosidade = document.querySelector("#texto-curiosidade");

    if (!botaoCuriosidade || !textoCuriosidade) {
        return;
    }

    botaoCuriosidade.addEventListener("click", () => {
        const estaOculto = textoCuriosidade.hasAttribute("hidden");

        if (estaOculto) {
            textoCuriosidade.removeAttribute("hidden");
            botaoCuriosidade.textContent = "Esconder curiosidade";
        } else {
            textoCuriosidade.setAttribute("hidden", "");
            botaoCuriosidade.textContent = "Mostrar curiosidade";
        }
    });
}

function atualizarContadorProjetos() {
    const cartoesProjeto = document.querySelectorAll(".cartao-projeto");
    const contadorProjetos = document.querySelector("#contador-projetos");

    if (!contadorProjetos || cartoesProjeto.length === 0) {
        return;
    }

    contadorProjetos.textContent = `Total de projetos cadastrados: ${cartoesProjeto.length}`;
}

alternarCuriosidade();
atualizarContadorProjetos();

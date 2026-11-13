const slider = document.querySelector(".slider");
const slides = document.querySelectorAll(".slide");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");
const dots = document.querySelectorAll(".dot");

let index = 0;
let intervalo;

// CARROSSEL PRINCIPAL

if (slider && slides.length > 0 && prev && next) {

    function atualizarCarrossel() {

        slider.style.transform = `translateX(-${index * 100}%)`;

        dots.forEach(dot => dot.classList.remove("active"));

        if (dots[index]) {
            dots[index].classList.add("active");
        }
    }


    function proximoSlide() {

        index++;

        if (index >= slides.length) {
            index = 0;
        }

        atualizarCarrossel();
    }


    function slideAnterior() {

        index--;

        if (index < 0) {
            index = slides.length - 1;
        }

        atualizarCarrossel();
    }


    next.addEventListener("click", () => {

        proximoSlide();
        reiniciarIntervalo();

    });


    prev.addEventListener("click", () => {

        slideAnterior();
        reiniciarIntervalo();

    });


    dots.forEach((dot, i) => {

        dot.addEventListener("click", () => {

            index = i;

            atualizarCarrossel();

            reiniciarIntervalo();

        });

    });


    function iniciarIntervalo() {

        intervalo = setInterval(proximoSlide, 4000);

    }


    function reiniciarIntervalo() {

        clearInterval(intervalo);

        iniciarIntervalo();

    }


    iniciarIntervalo();

    atualizarCarrossel();

}

// CARROSSEL DA FUNILARIA
const imagemFunilaria = document.querySelector("#imagem-carrossel-funilaria");
const botaoAnteriorFunilaria = document.querySelector(".anterior-funilaria");
const botaoProximoFunilaria = document.querySelector(".proximo-funilaria");
const indicadoresFunilaria = document.querySelector(".indicadores-funilaria");

if (
    imagemFunilaria &&
    botaoAnteriorFunilaria &&
    botaoProximoFunilaria &&
    indicadoresFunilaria
) {
    const imagensFunilaria = [
        "../img/funilaria_antes.jpeg",
        "../img/funilaria_depois.jpeg"
    ];

    let indiceFunilaria = 0;

    indicadoresFunilaria.innerHTML = "";

    imagensFunilaria.forEach((imagem, indice) => {
        const indicador = document.createElement("span");

        indicador.classList.toggle("ativo", indice === 0);

        indicador.addEventListener("click", () => {
            indiceFunilaria = indice;
            atualizarFunilaria();
        });

        indicadoresFunilaria.appendChild(indicador);
    });

    function atualizarFunilaria() {
        imagemFunilaria.src = imagensFunilaria[indiceFunilaria];

        indicadoresFunilaria.querySelectorAll("span").forEach((indicador, indice) => {
            indicador.classList.toggle("ativo", indice === indiceFunilaria);
        });
    }

    botaoAnteriorFunilaria.addEventListener("click", () => {
        indiceFunilaria =
            (indiceFunilaria - 1 + imagensFunilaria.length) % imagensFunilaria.length;

        atualizarFunilaria();
    });

    botaoProximoFunilaria.addEventListener("click", () => {
        indiceFunilaria =
            (indiceFunilaria + 1) % imagensFunilaria.length;

        atualizarFunilaria();
    });

    atualizarFunilaria();
}



// MENU MOBILE

const menuMobile = document.querySelector(".menu-mobile");
const menuLista = document.querySelector("nav ul");

if (menuMobile && menuLista) {

    menuMobile.addEventListener("click", () => {

        menuLista.classList.toggle("menu-aberto");

    });

    const linksMenu = menuLista.querySelectorAll("a");

    linksMenu.forEach(link => {

        link.addEventListener("click", () => {

            menuLista.classList.remove("menu-aberto");

        });

    });

}



// GALERIA

const filtros = document.querySelectorAll(".filtro");
const itensGaleria = document.querySelectorAll(".galeria-item");

if (filtros.length > 0 && itensGaleria.length > 0) {

    filtros.forEach(filtro => {

        filtro.addEventListener("click", () => {

            const categoria = filtro.dataset.filtro;


            filtros.forEach(botao => {

                botao.classList.remove("ativo");

            });


            filtro.classList.add("ativo");

            itensGaleria.forEach(item => {

                const categoriaItem = item.dataset.categoria;

                if (categoria === "todos" || categoria === categoriaItem) {

                    item.style.display = "block";

                } else {

                    item.style.display = "none";

                }

            });

        });

    });

}

// MODAL DA GALERIA

const itensGaleriaModal = document.querySelectorAll(".galeria-item");
const modalGaleria = document.querySelector(".modal-galeria");
const modalImagem = document.querySelector(".modal-imagem");
const modalFechar = document.querySelector(".modal-fechar");
const modalAnterior = document.querySelector(".modal-anterior");
const modalProximo = document.querySelector(".modal-proximo");

let modalIndiceAtual = 0;



function abrirModal(indice) {
    modalIndiceAtual = indice;
    const imagem = itensGaleriaModal[modalIndiceAtual].querySelector("img");

    modalImagem.src = imagem.src;
    modalImagem.alt = imagem.alt;
    modalGaleria.classList.add("aberto");

}

// PEGAR SOMENTE AS IMAGENS VISÍVEIS

function obterImagensVisiveis() {

    return Array.from(itensGaleriaModal).filter(item => {
        return item.style.display !== "none";

    });

}

// PRÓXIMA IMAGEM

function proximaImagem() {
    const imagensVisiveis = obterImagensVisiveis();

    if (imagensVisiveis.length === 0) {
        return;

    }


    let posicaoAtual = imagensVisiveis.indexOf(
        itensGaleriaModal[modalIndiceAtual]
    );

    posicaoAtual++;

    if (posicaoAtual >= imagensVisiveis.length) {
        posicaoAtual = 0;

    }


    const proxima = imagensVisiveis[posicaoAtual];
    modalIndiceAtual = Array.from(itensGaleriaModal).indexOf(proxima);
    abrirModal(modalIndiceAtual);

}

// IMAGEM ANTERIOR

function imagemAnterior() {

    const imagensVisiveis = obterImagensVisiveis();


    if (imagensVisiveis.length === 0) {

        return;

    }


    let posicaoAtual = imagensVisiveis.indexOf(
        itensGaleriaModal[modalIndiceAtual]
    );

    posicaoAtual--;

    if (posicaoAtual < 0) {
     posicaoAtual = imagensVisiveis.length - 1;

    }

    const anterior = imagensVisiveis[posicaoAtual];
    modalIndiceAtual = Array.from(itensGaleriaModal).indexOf(anterior);
    abrirModal(modalIndiceAtual);

}

// EVENTOS DO MODAL

if (
    itensGaleriaModal.length > 0 &&
    modalGaleria &&
    modalImagem &&
    modalFechar &&
    modalAnterior &&
    modalProximo
) {


    itensGaleriaModal.forEach((item, indice) => {

        item.addEventListener("click", () => {

            abrirModal(indice);

        });

    });

    // FECHAR NO X
    modalFechar.addEventListener("click", () => {

        modalGaleria.classList.remove("aberto");

    });

    // SETA ESQUERDA

    modalAnterior.addEventListener("click", () => {

        imagemAnterior();

    });

    // SETA DIREITA

    modalProximo.addEventListener("click", () => {

        proximaImagem();

    });

    // TECLADO

    document.addEventListener("keydown", (event) => {

        if (!modalGaleria.classList.contains("aberto")) {

            return;

        }

        if (event.key === "ArrowLeft") {
            imagemAnterior();

        }

        if (event.key === "ArrowRight") {
            proximaImagem();

        }

        if (event.key === "Escape") {
            modalGaleria.classList.remove("aberto");

        }

    });

}

// FORMULÁRIO DE ORÇAMENTO PELO WHATSAPP

const formularioWhatsApp = document.getElementById(
    "formulario-whatsapp"
);

if (formularioWhatsApp) {
    formularioWhatsApp.addEventListener("submit", function (evento) {
        evento.preventDefault();

        const nome = document.getElementById("nome-cliente").value.trim();
        const telefone = document.getElementById("telefone-cliente").value.trim();
        const veiculo = document.getElementById("veiculo-cliente").value.trim();
        const servico = document.getElementById("servico-cliente").value;
        const assunto = document.getElementById("assunto-cliente").value;
        const mensagem = document.getElementById("mensagem-cliente").value.trim();

        const numeroEmpresa = "5518998230998";

        const texto = `Olá, Claudino Estética Automotiva!

Gostaria de entrar em contato pelo site.

*Nome:* ${nome}
*Telefone:* ${telefone}
*Veículo:* ${veiculo}
*Serviço:* ${servico}
*Assunto:* ${assunto}

*Detalhes da solicitação:*
${mensagem}`;

        const linkWhatsApp =
            `https://wa.me/${numeroEmpresa}?text=${encodeURIComponent(texto)}`;

        window.open(linkWhatsApp, "_blank");
    });
}



/* =========================
   CARROSSEL DE PINTURA
========================= */

const imagemCarrosselPintura = document.getElementById("imagem-carrossel");
const botaoAnteriorPintura = document.querySelector(".carrossel .anterior");
const botaoProximoPintura = document.querySelector(".carrossel .proximo");
const indicadoresPintura = document.querySelector(".indicadores");

if (
    imagemCarrosselPintura &&
    botaoAnteriorPintura &&
    botaoProximoPintura &&
    indicadoresPintura
) {
    const imagensPintura = [
        "../img/pintura-04.jpg",
        "../img/pintura-05.jpg"
    ];

    let indicePintura = 0;

    indicadoresPintura.innerHTML = "";

    imagensPintura.forEach((imagem, indice) => {
        const ponto = document.createElement("span");

        ponto.classList.toggle("ativo", indice === 0);

        ponto.addEventListener("click", () => {
            indicePintura = indice;
            atualizarPintura();
        });

        indicadoresPintura.appendChild(ponto);
    });

    function atualizarPintura() {
        imagemCarrosselPintura.src = imagensPintura[indicePintura];

        imagemCarrosselPintura.alt = indicePintura === 0
            ? "Antes da pintura automotiva"
            : "Depois da pintura automotiva";

        indicadoresPintura.querySelectorAll("span").forEach((ponto, indice) => {
            ponto.classList.toggle("ativo", indice === indicePintura);
        });
    }

    botaoAnteriorPintura.addEventListener("click", () => {
        indicePintura =
            (indicePintura - 1 + imagensPintura.length) % imagensPintura.length;

        atualizarPintura();
    });

    botaoProximoPintura.addEventListener("click", () => {
        indicePintura = (indicePintura + 1) % imagensPintura.length;

        atualizarPintura();
    });

    atualizarPintura();
}

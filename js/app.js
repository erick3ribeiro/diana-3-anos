
/* ==========================================
   SITE DIANA - FLORESTA ENCANTADA
   Arquivo: js/app.js
   Versão: 2.0
========================================== */

"use strict";


/* 01 - CONFIGURAÇÕES DO PROJETO */

const CONFIG_SITE = {

    nome: "Diana",

    tema: "Chapeuzinho Vermelho",

    modoDesenvolvimento: true,

    quantidadeParticulas: 35,

   dataEvento: "13 de fevereiro de 2027",

horarioEvento: "Sábado, às 12h00",

    linkLocalizacao: ""

};


/* 02 - ELEMENTOS PRINCIPAIS */

const telaAbertura = document.getElementById(
    "tela-abertura"
);

const sitePrincipal = document.getElementById(
    "site-principal"
);

const bloqueioDesktop = document.getElementById(
    "bloqueio-desktop"
);

let desafioConcluido = false;


/* 03 - IDENTIFICAÇÃO DO DISPOSITIVO */

function dispositivoMobile() {

    const agente = navigator.userAgent;

    const celular =

        /iPhone|iPod|Windows Phone/i.test(agente)

        ||

        (
            /Android/i.test(agente) &&
            /Mobile/i.test(agente)
        );

    return celular;

}


/* 04 - CONTROLE DE ACESSO */

function verificarDispositivo() {

    const permitido =

        CONFIG_SITE.modoDesenvolvimento ||

        dispositivoMobile();

    bloqueioDesktop.hidden = permitido;

    telaAbertura.hidden =

        !permitido || desafioConcluido;

    sitePrincipal.hidden =

        !permitido || !desafioConcluido;

    return permitido;

}


/* 05 - PARTÍCULAS MÁGICAS */

function criarParticulas() {

    const container = document.getElementById(
        "particulas"
    );

    if (!container) {

        return;

    }

    container.innerHTML = "";

    for (
        let i = 0;
        i < CONFIG_SITE.quantidadeParticulas;
        i++
    ) {

        const particula = document.createElement(
            "span"
        );

        particula.className = "particula";

        const tamanho =
            Math.random() * 4 + 2;

        const posicaoX =
            Math.random() * 100;

        const posicaoY =
            Math.random() * 100;

        const duracao =
            Math.random() * 8 + 5;

        const atraso =
            Math.random() * 10;

        particula.style.width =
            tamanho + "px";

        particula.style.height =
            tamanho + "px";

        particula.style.left =
            posicaoX + "%";

        particula.style.top =
            posicaoY + "%";

        particula.style.animationDuration =
            duracao + "s";

        particula.style.animationDelay =
            atraso + "s";

        container.appendChild(particula);

    }

}


/* 06 - NAVEGAÇÃO ENTRE AS PÁGINAS */

function abrirPagina(nomePagina) {

    const paginaDestino = document.getElementById(

        "pagina-" + nomePagina

    );


    /* VERIFICAÇÃO DA PÁGINA */

    if (!paginaDestino) {

        console.warn(

            "Página ainda não implementada:",

            nomePagina

        );

        return;

    }


    /* OCULTAR PÁGINAS ANTERIORES */

    document.querySelectorAll(

        "#site-principal .pagina"

    ).forEach(function (pagina) {

        pagina.hidden = true;

    });


    /* EXIBIR PÁGINA SELECIONADA */

    paginaDestino.hidden = false;


    /* ATUALIZAR MENU INFERIOR */

    document.querySelectorAll(

        ".menu-inferior button[data-pagina]"

    ).forEach(function (botao) {

        const selecionado =

            botao.dataset.pagina === nomePagina;

        botao.classList.toggle(

            "ativo",

            selecionado

        );

        if (selecionado) {

            botao.setAttribute(

                "aria-current",

                "page"

            );

        } else {

            botao.removeAttribute(

                "aria-current"

            );

        }

    });


    /* RETORNAR AO TOPO */

    window.scrollTo(0, 0);


    /* REGISTRO NO CONSOLE */

    console.log(

        "Página aberta:",

        nomePagina

    );

}


/* 07 - LIBERAÇÃO DA FLORESTA */

function liberarSite() {

    if (!verificarDispositivo()) {

        return;

    }

    if (desafioConcluido) {

        return;

    }

    desafioConcluido = true;

    telaAbertura.hidden = true;

    sitePrincipal.hidden = false;

    abrirPagina("home");


    /* INICIAR MÚSICA APENAS UMA VEZ */

    if (typeof iniciarMusica === "function") {

        iniciarMusica();

    }

    console.log(

        "Bem-vindo à Floresta Encantada da Diana!"

    );

}


/* 08 - EVENTOS DO MENU */

function configurarMenu() {

    document.addEventListener(

        "click",

        function (evento) {

            const botao = evento.target.closest(

                "button[data-pagina]"

            );

            if (!botao || !desafioConcluido) {

                return;

            }

            abrirPagina(

                botao.dataset.pagina

            );

        }

    );

}


/* 09 - LOCALIZAÇÃO DA FESTA */

function configurarLocalizacao() {

    const botao = document.getElementById(

        "btn-localizacao"

    );

    /* EVITAR ERRO CASO O BOTÃO NÃO EXISTA */

    if (!botao) {

        return;

    }

    botao.addEventListener(

        "click",

        function () {

            if (!CONFIG_SITE.linkLocalizacao) {

                alert(

                    "A localização da festa " +

                    "será disponibilizada em breve!"

                );

                return;

            }

            window.open(

                CONFIG_SITE.linkLocalizacao,

                "_blank",

                "noopener,noreferrer"

            );

        }

    );

}


/* 10 - INFORMAÇÕES DO EVENTO */

function atualizarInformacoes() {

    const data = document.getElementById(

        "data-evento"

    );

    const horario = document.getElementById(

        "horario-evento"

    );

    if (data) {

        data.textContent =

            CONFIG_SITE.dataEvento ||

            "Data a definir";

    }

    if (horario) {

        horario.textContent =

            CONFIG_SITE.horarioEvento ||

            "Horário a definir";

    }

}


/* 11 - TESTE DE DESENVOLVIMENTO */

function configurarTeste() {

    if (!CONFIG_SITE.modoDesenvolvimento) {

        return;

    }

    window.testarHome = function () {

        liberarSite();

    };

}


/* 12 - INICIALIZAÇÃO DO PROJETO */

function inicializarSite() {

    if (!verificarDispositivo()) {

        return;

    }

    criarParticulas();

    configurarMenu();

    configurarLocalizacao();

    atualizarInformacoes();

    configurarTeste();

    console.log(

        "Site Diana iniciado com sucesso!"

    );

    if (CONFIG_SITE.modoDesenvolvimento) {

        console.log(

            "Modo desenvolvimento ativo."

        );

        console.log(

            "Digite testarHome() para testar a Home."

        );

    }

}


document.addEventListener(

    "DOMContentLoaded",

    inicializarSite

);


/* ==========================================
   FIM DO ARQUIVO APP.JS
========================================== */

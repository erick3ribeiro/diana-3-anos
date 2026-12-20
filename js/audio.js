
/* ==========================================
   SITE DIANA - FLORESTA ENCANTADA
   Arquivo: js/audio.js
   Versão: 1.0
========================================== */

"use strict";


/* 01 - CONTROLE DA TRILHA SONORA */

const AudioDiana = (function () {

    const musica = document.getElementById(
        "musica-fundo"
    );

    const botao = document.getElementById(
        "btn-audio"
    );

    const configuracao = {

        volume: 0.35,

        repetir: true

    };


    /* 02 - CONFIGURAÇÕES INICIAIS */

    musica.volume = configuracao.volume;

    musica.loop = configuracao.repetir;


    /* 03 - ATUALIZAÇÃO DO BOTÃO */

    function atualizarBotao() {

        if (musica.paused) {

            botao.textContent = "♫ Tocar música";

            botao.classList.remove("audio-ativo");

            botao.setAttribute(
                "aria-label",
                "Reproduzir música"
            );

            botao.setAttribute(
                "aria-pressed",
                "false"
            );

        } else {

            botao.textContent = "Ⅱ Pausar música";

            botao.classList.add("audio-ativo");

            botao.setAttribute(
                "aria-label",
                "Pausar música"
            );

            botao.setAttribute(
                "aria-pressed",
                "true"
            );

        }

    }


    /* 04 - INICIAR MÚSICA */

    function reproduzir() {

        if (!musica.paused) {

            return;

        }

        const tentativa = musica.play();

        if (
            tentativa &&
            typeof tentativa.catch === "function"
        ) {

            tentativa.catch(function (erro) {

                atualizarBotao();

                if (
                    erro.name === "NotAllowedError"
                ) {

                    console.warn(
                        "Reprodução automática bloqueada."
                    );

                    botao.textContent =
                        "♫ Ativar música";

                } else {

                    console.warn(
                        "Não foi possível reproduzir:",
                        erro.message
                    );

                    botao.textContent =
                        "♫ Tentar novamente";

                }

            });

        }

    }


    /* 05 - PAUSAR MÚSICA */

    function pausar() {

        musica.pause();

        atualizarBotao();

    }


    /* 06 - ALTERNAR REPRODUÇÃO */

    function alternar() {

        if (musica.paused) {

            reproduzir();

        } else {

            pausar();

        }

    }


    /* 07 - EVENTOS DO ÁUDIO */

    musica.addEventListener(

        "playing",

        atualizarBotao

    );

    musica.addEventListener(

        "pause",

        atualizarBotao

    );

    musica.addEventListener(

        "ended",

        atualizarBotao

    );

    musica.addEventListener(

        "error",

        function () {

            console.warn(

                "Verifique o arquivo " +
                "assets/audio/chapeuzinho-vermelho.mp3"

            );

            botao.textContent =
                "♫ Áudio indisponível";

            botao.classList.remove(
                "audio-ativo"
            );

            botao.setAttribute(
                "aria-pressed",
                "false"
            );

        }

    );


    /* 08 - EVENTO DO BOTÃO */

    botao.addEventListener(

        "click",

        alternar

    );


    /* 09 - INICIALIZAÇÃO */

    atualizarBotao();

    console.log(

        "Sistema de áudio da Diana configurado."

    );


    /* 10 - FUNÇÕES DISPONÍVEIS */

    return {

        reproduzir: reproduzir,

        pausar: pausar,

        alternar: alternar

    };

})();


/* 11 - INTEGRAÇÃO COM APP.JS */

function iniciarMusica() {

    AudioDiana.reproduzir();

}


/* ==========================================
   FIM DO ARQUIVO AUDIO.JS
========================================== */

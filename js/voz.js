
/* ==========================================
   SITE DIANA - FLORESTA ENCANTADA
   Arquivo: js/voz.js
   Versão: 2.0 - Reconhecimento aprimorado
========================================== */

"use strict";

(function () {

    /* 01 - ELEMENTOS */

    const botao = document.getElementById("btn-microfone");

    const status = document.getElementById("status-voz");

    const progresso = document.getElementById("progresso-voz");

    const linhas = document.querySelectorAll(".letra-musica p");


    /* 02 - LETRA DA MÚSICA */

    const letra = [

        "pela",
        "estrada",
        "fora",
        "eu",
        "vou",
        "bem",
        "sozinha",
        "levar",
        "esses",
        "doces",
        "para",
        "a",
        "vovozinha"

    ];

    const palavrasPrincipais = [

        "estrada",
        "fora",
        "vou",
        "sozinha",
        "levar",
        "doces",
        "vovozinha"

    ];


    /* 03 - VARIÁVEIS DE CONTROLE */

    let reconhecimento = null;

    let ouvindo = false;

    let iniciando = false;

    let concluido = false;

    let houveErro = false;

    let percentualAtual = 0;

    let palavrasConfirmadas = new Set();

    let palavrasDetectadas = new Set();


    /* 04 - COMPATIBILIDADE */

    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;


    /* 05 - INDICADOR PERCENTUAL */

    const indicador = document.createElement("p");

    indicador.id = "percentual-voz";

    indicador.textContent = "0%";

    progresso.insertAdjacentElement(
        "afterend",
        indicador
    );


    /* 06 - NORMALIZAÇÃO */

    function normalizar(texto) {

        return texto

            .toLowerCase()

            .normalize("NFD")

            .replace(/[\u0300-\u036f]/g, "")

            .replace(/[^a-z\s]/g, " ")

            .replace(/\s+/g, " ")

            .trim();

    }


    /* 07 - IDENTIFICAÇÃO DE PALAVRAS */

    function identificarPalavras(texto) {

        const palavras = normalizar(texto).split(" ");

        const encontradas = new Set();

        palavras.forEach(function (palavra) {

            if (letra.includes(palavra)) {

                encontradas.add(palavra);

            }

            // Variações comuns de transcrição.

            if (palavra === "docinho") {

                encontradas.add("doces");

            }

            if (palavra === "sozimha") {

                encontradas.add("sozinha");

            }

        });

        // Trata variações da palavra vovozinha.

        const textoNormalizado = normalizar(texto);

        if (
            textoNormalizado.includes("vovo zinha") ||
            textoNormalizado.includes("vovosinha") ||
            textoNormalizado.includes("vovozinha")
        ) {

            encontradas.add("vovozinha");

        }

        return encontradas;

    }


    /* 08 - PREPARAR LETRA INTERATIVA */

    function prepararLetra() {

        linhas.forEach(function (linha) {

            const texto = linha.textContent.trim();

            linha.textContent = "";

            texto.split(/\s+/).forEach(function (palavra) {

                const span = document.createElement("span");

                span.className = "palavra-musica";

                span.textContent = palavra;

                span.dataset.palavra = normalizar(palavra);

                linha.appendChild(span);

                linha.appendChild(
                    document.createTextNode(" ")
                );

            });

        });

    }


    /* 09 - ATUALIZAÇÃO DA INTERFACE */

    function atualizarProgresso(palavras) {

        const quantidade = letra.filter(function (palavra) {

            return palavras.has(palavra);

        }).length;

        percentualAtual = Math.min(

            99,

            Math.round(
                quantidade / letra.length * 100
            )

        );

        progresso.value = percentualAtual;

        indicador.textContent =
            percentualAtual + "%";

        const elementos = document.querySelectorAll(
            ".palavra-musica"
        );

        elementos.forEach(function (elemento) {

            elemento.classList.toggle(

                "palavra-reconhecida",

                palavras.has(
                    elemento.dataset.palavra
                )

            );

        });

        if (percentualAtual === 0) {

            status.textContent =
                "Estou ouvindo... Comece a cantar!";

        } else if (percentualAtual < 30) {

            status.textContent =
                "Muito bem! Continue cantando!";

        } else if (percentualAtual < 60) {

            status.textContent =
                "A floresta está ouvindo você!";

        } else if (percentualAtual < 85) {

            status.textContent =
                "Estamos quase chegando à vovozinha!";

        } else {

            status.textContent =
                "Está quase conseguindo!";

        }

    }


    /* 10 - VALIDAR CONCLUSÃO */

    function validarConclusao() {

        const principaisEncontradas =
            palavrasPrincipais.filter(function (palavra) {

                return palavrasConfirmadas.has(palavra);

            }).length;

        // Exige pelo menos seis das sete
        // palavras principais.

        const quantidadeSuficiente =
            principaisEncontradas >= 6;

        // Exige o reconhecimento do final da música.

        const finalReconhecido =
            palavrasConfirmadas.has("vovozinha");

        // Exige pelo menos dez palavras da letra.

        const letraSuficiente =
            palavrasConfirmadas.size >= 10;

        if (
            quantidadeSuficiente &&
            finalReconhecido &&
            letraSuficiente
        ) {

            finalizarDesafio();

        }

    }


    /* 11 - FINALIZAR DESAFIO */

    function finalizarDesafio() {

        if (concluido) {

            return;

        }

        concluido = true;

        progresso.value = 100;

        indicador.textContent = "100%";

        botao.disabled = true;

        botao.classList.remove("ouvindo");

        document.querySelectorAll(
            ".palavra-musica"
        ).forEach(function (palavra) {

            palavra.classList.add(
                "palavra-reconhecida"
            );

        });

        status.textContent =
            "Parabéns! A floresta está aberta!";

        if (reconhecimento && ouvindo) {

            try {

                reconhecimento.stop();

            } catch (erro) {

                console.warn(erro);

            }

        }

        setTimeout(function () {

            if (typeof liberarSite === "function") {

                liberarSite();

            }

        }, 1200);

    }


    /* 12 - CONFIGURAR RECONHECIMENTO */

    function configurarReconhecimento() {

        reconhecimento = new SpeechRecognition();

        reconhecimento.lang = "pt-BR";

        reconhecimento.continuous = true;

        reconhecimento.interimResults = true;

        reconhecimento.maxAlternatives = 3;


        /* MICROFONE INICIADO */

        reconhecimento.onstart = function () {

            iniciando = false;

            ouvindo = true;

            houveErro = false;

            botao.disabled = false;

            botao.classList.add("ouvindo");

            botao.setAttribute(
                "aria-label",
                "Parar reconhecimento"
            );

            status.textContent =
                "Estou ouvindo... Pode cantar!";

            console.log("Microfone iniciado.");

        };


        /* DETECÇÃO DE ÁUDIO */

        reconhecimento.onaudiostart = function () {

            console.log("Áudio captado pelo microfone.");

        };


        reconhecimento.onspeechstart = function () {

            console.log("Voz detectada.");

        };


        /* RESULTADOS DO RECONHECIMENTO */

        reconhecimento.onresult = function (evento) {

            palavrasDetectadas = new Set(
                palavrasConfirmadas
            );

            for (
                let i = 0;
                i < evento.results.length;
                i++
            ) {

                const resultado = evento.results[i];

                const texto = resultado[0].transcript;

                // Diagnóstico para desenvolvimento.

                if (
                    typeof CONFIG_SITE !== "undefined" &&
                    CONFIG_SITE.modoDesenvolvimento
                ) {

                    console.log(

                        "Reconhecido:",

                        texto,

                        resultado.isFinal
                            ? "(Final)"
                            : "(Parcial)"

                    );

                }

                const encontradas =
                    identificarPalavras(texto);

                encontradas.forEach(function (palavra) {

                    palavrasDetectadas.add(palavra);

                    if (resultado.isFinal) {

                        palavrasConfirmadas.add(palavra);

                    }

                });

            }

            atualizarProgresso(palavrasDetectadas);

            validarConclusao();

        };


        /* ERROS */

        reconhecimento.onerror = function (evento) {

            if (concluido) {

                return;

            }

            houveErro = true;

            iniciando = false;

            botao.disabled = false;

            const mensagens = {

                "not-allowed":
                    "Autorize o acesso ao microfone.",

                "audio-capture":
                    "Microfone não encontrado.",

                "network":
                    "Verifique sua conexão com a internet.",

                "no-speech":
                    "Não ouvimos sua voz. Tente novamente.",

                "aborted":
                    "Reconhecimento interrompido.",

                "service-not-allowed":
                    "Serviço de voz indisponível."

            };

            status.textContent =

                mensagens[evento.error] ||

                "Não foi possível reconhecer. Tente novamente.";

            console.error(

                "Erro no reconhecimento:",

                evento.error

            );

        };


        /* MICROFONE ENCERRADO */

        reconhecimento.onend = function () {

            ouvindo = false;

            iniciando = false;

            botao.disabled = concluido;

            botao.classList.remove("ouvindo");

            botao.setAttribute(
                "aria-label",
                "Ativar microfone"
            );

            if (concluido) {

                return;

            }

            const mensagemAnterior =
                status.textContent;

            atualizarProgresso(
                palavrasConfirmadas
            );

            if (houveErro) {

                status.textContent = mensagemAnterior;

            } else {

                status.textContent =
                    "Toque no microfone para continuar.";

            }

            console.log(

                "Reconhecimento encerrado.",

                "Progresso confirmado:",

                percentualAtual + "%"

            );

        };

    }


    /* 13 - BOTÃO DO MICROFONE */

    function controlarMicrofone() {

        if (concluido || iniciando) {

            return;

        }

        if (ouvindo) {

            reconhecimento.stop();

            return;

        }

        try {

            iniciando = true;

            houveErro = false;

            botao.disabled = true;

            status.textContent =
                "Preparando o microfone...";

            reconhecimento.start();

        } catch (erro) {

            iniciando = false;

            botao.disabled = false;

            status.textContent =
                "Não foi possível iniciar. Tente novamente.";

            console.error(erro);

        }

    }


    /* 14 - INICIALIZAÇÃO */

    prepararLetra();

    if (!SpeechRecognition) {

        botao.disabled = true;

        status.textContent =
            "Seu navegador não suporta reconhecimento de voz.";

        return;

    }

    configurarReconhecimento();

    botao.addEventListener(

        "click",

        controlarMicrofone

    );

    console.log(

        "Reconhecimento musical V2.0 iniciado."

    );

})();


/* ==========================================
   FIM DO ARQUIVO VOZ.JS
========================================== */

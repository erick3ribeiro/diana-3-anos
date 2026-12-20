
/* ==========================================
   SITE DIANA - FLORESTA ENCANTADA
   Arquivo: js/presenca.js
   Versão: 1.0
========================================== */

"use strict";

(function () {


    /* 01 - CONFIGURAÇÕES */

    const CONFIG_PRESENCA = {

        whatsapp: "5562984464747",

        maxAdultos: 10,

        maxCriancas: 10,

        dataEvento: "13/02/2027",

        horarioEvento: "12h00",

        localEvento: "Mundo Mágico Festas"

    };


    /* 02 - INICIALIZAÇÃO */

    function inicializarPresenca() {

        const form = document.getElementById(
            "form-rsvp"
        );

        if (!form) {

            console.warn(
                "Formulário de presença não encontrado."
            );

            return;

        }


        /* 03 - ELEMENTOS DO FORMULÁRIO */

        const nome = document.getElementById(
            "rsvp-nome"
        );

        const adultoPrincipal = document.getElementById(
            "rsvp-adulto-principal"
        );

        const acompanhantes = document.getElementById(
            "rsvp-acompanhantes"
        );

        const camposAdultos = document.getElementById(
            "rsvp-campos-adultos"
        );

        const camposCriancas = document.getElementById(
            "rsvp-campos-criancas"
        );

        const grupoCriancas = document.getElementById(
            "rsvp-grupo-criancas"
        );

        const botaoEnviar = document.getElementById(
            "rsvp-enviar"
        );

        const textoBotao = document.getElementById(
            "rsvp-texto-botao"
        );

        const status = document.getElementById(
            "rsvp-status"
        );

        const adultoMais = document.getElementById(
            "rsvp-adulto-mais"
        );

        const adultoMenos = document.getElementById(
            "rsvp-adulto-menos"
        );

        const criancaMais = document.getElementById(
            "rsvp-crianca-mais"
        );

        const criancaMenos = document.getElementById(
            "rsvp-crianca-menos"
        );


        /* 04 - CONTADORES INICIAIS */

        let quantidadeAdultos = 1;

        let quantidadeCriancas = 0;


        /* 05 - FUNÇÕES AUXILIARES */

        function numeroFormatado(numero) {

            return String(numero).padStart(2, "0");

        }


        function limparNome(valor) {

            return valor.trim().replace(/\s+/g, " ");

        }


     function nomeValido(valor) {

    const texto = limparNome(valor);

    return texto.length >= 2 &&
        /\p{L}/u.test(texto);


        }


        function respostaPresenca() {

            const resposta = form.querySelector(

                'input[name="rsvp-resposta"]:checked'

            );

            return resposta ? resposta.value : "";

        }


        /* 06 - CRIAR CAMPO DE NOME */

        function criarCampoNome(id, titulo) {

            const container = document.createElement(
                "div"
            );

            const label = document.createElement(
                "label"
            );

            label.htmlFor = id;

            label.textContent = titulo;

            const input = document.createElement(
                "input"
            );

           input.type = "text";

input.id = id;

input.name = id;

input.inputMode = "text";

input.autocomplete = "off";

input.autocapitalize = "words";

input.spellcheck = false;

input.readOnly = false;

input.disabled = false;

input.placeholder = "Nome completo";

input.maxLength = 120;

input.required = true;

            container.appendChild(label);

            container.appendChild(input);

            return container;

        }


        /* 07 - CRIAR CAMPOS DE ADULTOS */

        function atualizarAdultos() {

            const nomesExistentes = Array.from(

                camposAdultos.querySelectorAll("input")

            ).map(function (campo) {

                return campo.value;

            });


            camposAdultos.replaceChildren();


            for (
                let i = 2;
                i <= quantidadeAdultos;
                i++
            ) {

                const campo = criarCampoNome(

                    "rsvp-adulto-" + i,

                    "Adulto " +
                    numeroFormatado(i) +
                    " *"

                );

                campo.className =
                    "campo-adulto-presenca";

                campo.querySelector("input").value =

                    nomesExistentes[i - 2] || "";

                camposAdultos.appendChild(campo);

            }

        }


        /* 08 - CRIAR CAMPOS DE CRIANÇAS */

        function atualizarCriancas() {

            const dadosExistentes = Array.from(

                camposCriancas.querySelectorAll(
                    ".campo-crianca-presenca"
                )

            ).map(function (campo) {

                return {

                    nome: campo.querySelector(
                        "input"
                    ).value,

                    idade: campo.querySelector(
                        "select"
                    ).value

                };

            });


            camposCriancas.replaceChildren();

            grupoCriancas.hidden =
                quantidadeCriancas === 0;


            for (
                let i = 1;
                i <= quantidadeCriancas;
                i++
            ) {

                const container = document.createElement(
                    "div"
                );

                container.className =
                    "campo-crianca-presenca";


                const titulo = document.createElement(
                    "h4"
                );

                titulo.textContent =

                    "Criança " + numeroFormatado(i);

                container.appendChild(titulo);


                /* NOME DA CRIANÇA */

                const campoNome = criarCampoNome(

                    "rsvp-crianca-nome-" + i,

                    "Nome completo *"

                );

                container.appendChild(campoNome);


                /* LABEL DA IDADE */

                const labelIdade = document.createElement(
                    "label"
                );

                labelIdade.htmlFor =
                    "rsvp-crianca-idade-" + i;

                labelIdade.textContent =
                    "Idade *";

                container.appendChild(labelIdade);


                /* SELETOR DE IDADE */

                const select = document.createElement(
                    "select"
                );

                select.id =
                    "rsvp-crianca-idade-" + i;

                select.required = true;


                const inicial = document.createElement(
                    "option"
                );

                inicial.value = "";

                inicial.textContent =
                    "Selecione a idade";

                inicial.disabled = true;

                inicial.selected = true;

                select.appendChild(inicial);


                for (
                    let idade = 0;
                    idade <= 17;
                    idade++
                ) {

                    const opcao = document.createElement(
                        "option"
                    );

                    opcao.value = String(idade);

                    if (idade === 0) {

                        opcao.textContent =
                            "Menos de 1 ano";

                    } else if (idade === 1) {

                        opcao.textContent =
                            "1 ano";

                    } else {

                        opcao.textContent =
                            idade + " anos";

                    }

                    select.appendChild(opcao);

                }


                container.appendChild(select);


                /* PRESERVAR DADOS JÁ DIGITADOS */

                const anterior =
                    dadosExistentes[i - 1];

                if (anterior) {

                    campoNome.querySelector(
                        "input"
                    ).value = anterior.nome;

                    select.value = anterior.idade;

                }


                camposCriancas.appendChild(container);

            }

        }


        /* 09 - ATUALIZAR CONTADORES */

        function atualizarContadores() {

            document.getElementById(
                "rsvp-total-adultos"
            ).textContent = quantidadeAdultos;

            document.getElementById(
                "rsvp-total-criancas"
            ).textContent = quantidadeCriancas;


            document.getElementById(
                "rsvp-resumo-adultos"
            ).textContent =

                numeroFormatado(quantidadeAdultos);


            document.getElementById(
                "rsvp-resumo-criancas"
            ).textContent =

                numeroFormatado(quantidadeCriancas);


            document.getElementById(
                "rsvp-resumo-total"
            ).textContent = numeroFormatado(

                quantidadeAdultos +
                quantidadeCriancas

            );


            adultoMenos.disabled =
                quantidadeAdultos <= 1;

            adultoMais.disabled =
                quantidadeAdultos >=
                CONFIG_PRESENCA.maxAdultos;

            criancaMenos.disabled =
                quantidadeCriancas <= 0;

            criancaMais.disabled =
                quantidadeCriancas >=
                CONFIG_PRESENCA.maxCriancas;

        }


        /* 10 - VALIDAR FORMULÁRIO */

        function validarFormulario() {

            adultoPrincipal.value = nome.value;

            const resposta = respostaPresenca();

            let valido = nomeValido(nome.value) &&

                (resposta === "sim" ||
                 resposta === "nao");


            if (resposta === "sim") {

                const adultosValidos = Array.from(

                    camposAdultos.querySelectorAll(
                        "input"
                    )

                ).every(function (campo) {

                    return nomeValido(campo.value);

                });


                const criancasValidas = Array.from(

                    camposCriancas.querySelectorAll(
                        ".campo-crianca-presenca"
                    )

                ).every(function (campo) {

                    const nomeCrianca =
                        campo.querySelector(
                            "input"
                        ).value;

                    const idadeCrianca =
                        campo.querySelector(
                            "select"
                        ).value;

                    return nomeValido(nomeCrianca) &&
                           idadeCrianca !== "" &&
                           Number.isInteger(
                               Number(idadeCrianca)
                           ) &&
                           Number(idadeCrianca) >= 0 &&
                           Number(idadeCrianca) <= 17;

                });


                valido = valido &&
                    adultosValidos &&
                    criancasValidas;

            }


            botaoEnviar.disabled = !valido;


            status.textContent = valido

                ? "Tudo pronto! Abra o WhatsApp para enviar sua resposta."

                : "Preencha todos os campos obrigatórios para continuar.";


            return valido;

        }


        /* 11 - ALTERAR QUANTIDADE DE ADULTOS */

        adultoMais.addEventListener(
            "click",
            function () {

                if (
                    quantidadeAdultos <
                    CONFIG_PRESENCA.maxAdultos
                ) {

                    quantidadeAdultos++;

                    atualizarAdultos();

                    atualizarContadores();

                    validarFormulario();

                }

            }
        );


        adultoMenos.addEventListener(
            "click",
            function () {

                if (quantidadeAdultos > 1) {

                    quantidadeAdultos--;

                    atualizarAdultos();

                    atualizarContadores();

                    validarFormulario();

                }

            }
        );


        /* 12 - ALTERAR QUANTIDADE DE CRIANÇAS */

        criancaMais.addEventListener(
            "click",
            function () {

                if (
                    quantidadeCriancas <
                    CONFIG_PRESENCA.maxCriancas
                ) {

                    quantidadeCriancas++;

                    atualizarCriancas();

                    atualizarContadores();

                    validarFormulario();

                }

            }
        );


        criancaMenos.addEventListener(
            "click",
            function () {

                if (quantidadeCriancas > 0) {

                    quantidadeCriancas--;

                    atualizarCriancas();

                    atualizarContadores();

                    validarFormulario();

                }

            }
        );


        /* 13 - OPÇÕES SIM E NÃO */

        function atualizarResposta() {

            const presente =
                respostaPresenca() === "sim";


            acompanhantes.hidden = !presente;


            acompanhantes.querySelectorAll(

                "input, select"

            ).forEach(function (campo) {

                campo.disabled = !presente;

            });


            textoBotao.textContent = presente

                ? "Confirmar pelo WhatsApp"

                : "Enviar resposta pelo WhatsApp";


            validarFormulario();

        }


        form.querySelectorAll(

            'input[name="rsvp-resposta"]'

        ).forEach(function (campo) {

            campo.addEventListener(

                "change",

                atualizarResposta

            );

        });


        /* 14 - VALIDAÇÃO EM TEMPO REAL */

        form.addEventListener(

            "input",

            validarFormulario

        );

        form.addEventListener(

            "change",

            validarFormulario

        );


        /* 15 - FORMATAR IDADE */

        function formatarIdade(idade) {

            if (idade === "0") {

                return "Menos de 1 ano";

            }

            if (idade === "1") {

                return "1 ano";

            }

            return idade + " anos";

        }


        /* 16 - MONTAR MENSAGEM DO WHATSAPP */

        function montarMensagem() {

            const linhas = [

                "🌹 *O ENCANTO DOS 3 ANOS*",

                "Aniversário da Diana",

                "",

                "📅 " + CONFIG_PRESENCA.dataEvento +
                " — " + CONFIG_PRESENCA.horarioEvento,

                "📍 " + CONFIG_PRESENCA.localEvento,

                ""

            ];


            if (respostaPresenca() === "nao") {

                linhas.push(

                    "❌ *Não poderei comparecer.*",

                    "",

                    "*Convidado:* " +
                    limparNome(nome.value),

                    "",

                    "Obrigado pelo convite! ❤️"

                );

                return linhas.join("\n");

            }


            linhas.push(

                "✅ *Presença confirmada!*",

                "",

                "*Adultos (" +
                numeroFormatado(quantidadeAdultos) +
                ")*",

                "1. " + limparNome(nome.value)

            );


            Array.from(

                camposAdultos.querySelectorAll(
                    "input"
                )

            ).forEach(function (campo, indice) {

                linhas.push(

                    (indice + 2) + ". " +
                    limparNome(campo.value)

                );

            });


            linhas.push(

                "",

                "*Crianças (" +
                numeroFormatado(quantidadeCriancas) +
                ")*"

            );


            if (quantidadeCriancas === 0) {

                linhas.push("Nenhuma");

            } else {

                Array.from(

                    camposCriancas.querySelectorAll(
                        ".campo-crianca-presenca"
                    )

                ).forEach(function (campo, indice) {

                    const nomeCrianca = limparNome(

                        campo.querySelector(
                            "input"
                        ).value

                    );

                    const idadeCrianca = formatarIdade(

                        campo.querySelector(
                            "select"
                        ).value

                    );

                    linhas.push(

                        (indice + 1) + ". " +
                        nomeCrianca + " — " +
                        idadeCrianca

                    );

                });

            }


            linhas.push(

                "",

                "*Total de convidados: " +

                numeroFormatado(

                    quantidadeAdultos +
                    quantidadeCriancas

                ) + "*",

                "",

                "Estaremos presentes nessa aventura encantada!",

                "",

                "Até lá! ❤️"

            );


            return linhas.join("\n");

        }


        /* 17 - ABRIR WHATSAPP */

        form.addEventListener(
            "submit",
            function (evento) {

                evento.preventDefault();

                if (!validarFormulario()) {

                    return;

                }


                const mensagem = montarMensagem();


                const url =

                    "https://wa.me/" +

                    CONFIG_PRESENCA.whatsapp +

                    "?text=" +

                    encodeURIComponent(mensagem);


                window.open(

                    url,

                    "_blank",

                    "noopener,noreferrer"

                );


                status.textContent =

                    "Mensagem preparada! " +
                    "Pressione Enviar no WhatsApp " +
                    "para concluir a confirmação.";

            }
        );


        /* 18 - BOTÃO EXTRA NA HOME */

        const conteudoHome = document.querySelector(

            "#pagina-home .conteudo-home"

        );


        if (
            conteudoHome &&
            !document.getElementById(
                "btn-presenca-home"
            )
        ) {

            const botaoHome = document.createElement(
                "button"
            );

            botaoHome.type = "button";

            botaoHome.id = "btn-presenca-home";

            botaoHome.dataset.pagina = "presenca";

            botaoHome.textContent =
                "Confirmar minha presença";

            conteudoHome.appendChild(botaoHome);

        }


        /* 19 - INICIALIZAÇÃO DO FORMULÁRIO */

        atualizarAdultos();

        atualizarCriancas();

        atualizarContadores();

        atualizarResposta();


        console.log(

            "Sistema de confirmação de presença iniciado."

        );

    }


    /* 20 - CARREGAMENTO DA PÁGINA */

    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            inicializarPresenca

        );

    } else {

        inicializarPresenca();

    }

})();


/* ==========================================
   FIM DO ARQUIVO PRESENCA.JS
========================================== */

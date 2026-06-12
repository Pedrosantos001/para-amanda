function abrirCarta() {
    document.getElementById("carta").style.display = "flex";
}

function continuar() {

    document.getElementById("carta").style.display = "none";
    document.getElementById("inicio").style.display = "none";

    const cena = document.getElementById("botafogo-scene");

    cena.classList.remove("hidden");
    cena.style.display = "flex";

    iniciarCenaBotafogo();
}

function iniciarCenaBotafogo() {

    criarEstrelas();

    escreverTexto(
        "Dizem que existe uma Estrela Solitária...",
        () => {

            setTimeout(() => {

                escreverTexto(
                    "Mas a minha favorita tem nome.",
                    () => {

                        document
                            .getElementById("nome-amanda")
                            .classList.add("aparecer");

                        setTimeout(() => {

                            mostrarEscudo();

                        }, 2500);

                    }
                );

            }, 2000);

        }
    );

}

function escreverTexto(texto, callback) {

    const elemento =
        document.getElementById("mensagem-estrela");

    elemento.innerHTML = "";

    let i = 0;

    const intervalo = setInterval(() => {

        elemento.innerHTML += texto.charAt(i);

        i++;

        if (i >= texto.length) {

            clearInterval(intervalo);

            if (callback) {
                callback();
            }

        }

    }, 50);

}

function criarEstrelas() {

    const cena =
        document.getElementById("botafogo-scene");

    const estrelasExistentes =
        document.querySelectorAll(".star");

    if (estrelasExistentes.length > 0) return;

    for (let i = 0; i < 100; i++) {

        const estrela =
            document.createElement("div");

        estrela.classList.add("star");

        estrela.innerHTML = "✦";

        estrela.style.left =
            Math.random() * 100 + "%";

        estrela.style.top =
            Math.random() * 100 + "%";

        estrela.style.fontSize =
            (Math.random() * 15 + 5) + "px";

        cena.appendChild(estrela);

    }

}

function mostrarEscudo() {

    const escudo =
        document.getElementById("escudo-container");

    if (!escudo) return;

    escudo.style.opacity = "1";

    setTimeout(() => {

        transformarEmFoto();

    }, 4000);

}

function transformarEmFoto() {

    const escudo =
        document.getElementById("escudo-container");

    const foto =
        document.getElementById("foto1-container");

    if (escudo) {
        escudo.style.opacity = "0";
    }

    if (foto) {
        foto.style.opacity = "1";
    }

}

/* ===========================
   GALERIA DE FOTOS
=========================== */

let fotoAtual = 1;

function proximaFoto() {

    const foto = document.getElementById("foto1");
    const texto = document.getElementById("texto-foto");
    const botao = document.getElementById("btn-proxima");

    foto.style.opacity = "0";

    setTimeout(() => {

        if (fotoAtual === 1) {

            foto.src = "img/foto2.jpg";

            texto.innerHTML =
                "Seu sorriso sempre teve um jeito especial de iluminar meus dias ✨";

            fotoAtual = 2;

        } else if (fotoAtual === 2) {

            foto.src = "img/foto3.jpg";

            texto.innerHTML =
                "E entre todas as lembranças, essa é uma das minhas favoritas ❤️";

            botao.innerHTML =
                "Ver mensagem final ❤️";

            fotoAtual = 3;

        } else {

            mostrarMensagemFinal();
            return;

        }

        foto.style.opacity = "1";

    }, 500);

}

/* ===========================
   MENSAGEM FINAL
=========================== */

function mostrarMensagemFinal() {

    document.getElementById("botafogo-scene").innerHTML = `

        <div class="final-container">

            <h1>Amanda ❤️</h1>

            <p class="mensagem-final">

                Hoje eu poderia ter escolhido um presente qualquer.

                <br><br>

                Mas queria te entregar algo feito por mim.

                <br><br>

                Cada detalhe deste site foi criado pensando em você.

                <br><br>

                Talvez não seja o presente mais caro.

                <br><br>

                Mas certamente é um dos mais sinceros.

                <br><br>

                Obrigado pelos momentos,
                pelos sorrisos,
                pelas conversas
                e por fazer parte da minha vida.

                <br><br>

                Feliz Dia dos Namorados ❤️

            </p>

            <h2 style="margin-top:30px;">
                Com carinho,
                <br>
                Pedro
            </h2>

            <button
                onclick="mostrarSegredo()"
                style="
                    margin-top:25px;
                    padding:12px 25px;
                    border:none;
                    border-radius:10px;
                    cursor:pointer;
                "
            >
                ⭐ Clique aqui
            </button>

        </div>

    `;
}

/* ===========================
   EASTER EGG
=========================== */

function mostrarSegredo() {

    alert(
        "Entre bilhões de estrelas no universo, encontrei a minha favorita. ❤️"
    );

}
/* 
  PORTFÓLIO - LUCAS POLATO PEREIRA
  ARQUIVO JAVASCRIPT GLOBAL
*/

document.addEventListener("DOMContentLoaded", function () {

  // --- Lógica de alternância de tema Claro/Escuro ---
  const botaoTema = document.getElementById("botao-tema");

  // Altera o texto do botão conforme o tema que está ativo
  function atualizarTextoBotao() {
    if (document.body.classList.contains("tema-escuro")) {
      botaoTema.textContent = "Tema Claro";
    } else {
      botaoTema.textContent = "Tema Escuro";
    }
  }

  function aplicarTema(tema) {
    if (tema === "escuro") {
      document.body.classList.add("tema-escuro");
    } else {
      document.body.classList.remove("tema-escuro");
    }
    if (botaoTema) {
      atualizarTextoBotao();
    }
  }

  // Recupera o tema escolhido anteriormente
  const temaSalvo = localStorage.getItem("tema-escolhido");
  if (temaSalvo) {
    aplicarTema(temaSalvo);
  } else if (botaoTema) {
    atualizarTextoBotao();
  }

  if (botaoTema) {
    botaoTema.addEventListener("click", function () {
      if (document.body.classList.contains("tema-escuro")) {
        aplicarTema("claro");
        localStorage.setItem("tema-escolhido", "claro");
      } else {
        aplicarTema("escuro");
        localStorage.setItem("tema-escolhido", "escuro");
      }
    });
  }

  // --- Controle do Menu Responsivo (Celular) ---
  const btnHamburguer = document.getElementById("btn-hamburguer");
  const navMenu = document.getElementById("nav-menu");

  if (btnHamburguer && navMenu) {
    btnHamburguer.addEventListener("click", function () {
      btnHamburguer.classList.toggle("ativo");
      navMenu.classList.toggle("aberto");
    });

    const links = navMenu.querySelectorAll(".nav-link");
    links.forEach(function (link) {
      link.addEventListener("click", function () {
        btnHamburguer.classList.remove("ativo");
        navMenu.classList.remove("aberto");
      });
    });
  }

  // --- Validação do Formulário de Contato ---
  const formulario = document.getElementById("formulario-contato");
  const modal = document.getElementById("modal-sucesso");
  const btnFecharModal = document.getElementById("btn-fechar-modal");

  if (formulario) {
    const campoNome = document.getElementById("nome");
    const campoEmail = document.getElementById("email");
    const campoMensagem = document.getElementById("mensagem");

    const erroNome = document.getElementById("erro-nome");
    const erroEmail = document.getElementById("erro-email");
    const erroMensagem = document.getElementById("erro-mensagem");

    formulario.addEventListener("submit", function (evento) {
      evento.preventDefault();

      let formValido = true;

      // Validação do campo Nome
      if (campoNome.value.trim() === "") {
        erroNome.textContent = "Por favor, preencha o seu nome.";
        erroNome.style.display = "block";
        campoNome.style.borderColor = "var(--cor-erro)";
        formValido = false;
      } else {
        erroNome.style.display = "none";
        campoNome.style.borderColor = "var(--cor-borda)";
      }

      // Validação do campo E-mail
      const valorEmail = campoEmail.value.trim();
      const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (valorEmail === "") {
        erroEmail.textContent = "Por favor, preencha o seu e-mail.";
        erroEmail.style.display = "block";
        campoEmail.style.borderColor = "var(--cor-erro)";
        formValido = false;
      } else if (!regexEmail.test(valorEmail)) {
        erroEmail.textContent = "Por favor, digite um e-mail em formato válido.";
        erroEmail.style.display = "block";
        campoEmail.style.borderColor = "var(--cor-erro)";
        formValido = false;
      } else {
        erroEmail.style.display = "none";
        campoEmail.style.borderColor = "var(--cor-borda)";
      }

      // Validação do campo Mensagem
      if (campoMensagem.value.trim() === "") {
        erroMensagem.textContent = "Por favor, digite a sua mensagem.";
        erroMensagem.style.display = "block";
        campoMensagem.style.borderColor = "var(--cor-erro)";
        formValido = false;
      } else {
        erroMensagem.style.display = "none";
        campoMensagem.style.borderColor = "var(--cor-borda)";
      }

      // Abre o modal de sucesso se o formulário for válido
      if (formValido) {
        if (modal) {
          modal.showModal();
        }
        formulario.reset();
      }
    });

    if (btnFecharModal && modal) {
      btnFecharModal.addEventListener("click", function () {
        modal.close();
      });
    }
  }
});

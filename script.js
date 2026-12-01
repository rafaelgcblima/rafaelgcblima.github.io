"use strict";

/* 1. Tradutor: português (padrão) e inglês.
   O texto em português fica no próprio HTML. As traduções para o inglês ficam abaixo.
   Cada elemento com data-i18n="chave" troca de texto quando o idioma muda. */
const EN = {
  "skip": "Skip to content",
  "nav": "Main",
  "nav-index": "Home",
  "nav-projetos": "Projects",
  "nav-contato": "Contact",
  "titulo-index": "Rafael Góes | Computer Science student",
  "desc-index": "Personal website of Rafael Góes, Computer Science student at Cesar School.",
  "titulo-projetos": "Projects | Rafael Góes",
  "desc-projetos": "Projects by Rafael Góes, including Hydrocool and Cofre Seguro.",
  "titulo-contato": "Contact | Rafael Góes",
  "desc-contato": "Get in touch with Rafael Góes by email, LinkedIn or GitHub.",

  "hero-titulo": "Hi, I'm <span>Rafael Góes</span>",
  "hero-texto": "I study Computer Science at Cesar School, in Recife, Brazil. I'm learning to turn ideas into code, circuits and projects that work.",
  "ver-projetos": "View projects",
  "falar": "Talk to me",
  "resumo": "Summary",
  "foto-alt": "Photo of Rafael Góes",
  "curso": "Degree",
  "ccomp": "Computer Science",
  "instituicao": "School",
  "momento": "Now",
  "periodo": "1st semester",
  "sobre": "About me",
  "sobre-p1": "I'm a first-semester Computer Science student at Cesar School, in Recife, Brazil, with a strong interest in technology and software development.",
  "sobre-p2": "I know Python, JavaScript and C++ (applied to Arduino projects). Right now, my main areas of interest are Back-End Development and Cybersecurity.",
  "habilidades": "Skills",

  "proj-sub": "Some of the projects I've built and am still building.",
  "destaque": "Featured",
  "hydro-desc": "Group project: a smart fan and humidifier for bus stops. Presence and temperature sensors adjust how it works to the number of people and the weather. The final version will be a prototype built with Arduino.",
  "sensor-presenca": "Presence sensor",
  "sensor-temp": "Temperature sensor",
  "minha-parte": "My part",
  "aprendi": "What I learned",
  "hydro-parte": "I took part in all the planning, from the problem to the solution, in the physical assembly with Arduino and breadboard, and in programming the prototype.",
  "hydro-aprendi": "I learned to program in C++ and to work with Arduino and physical components.",
  "cofre-desc": "Group project, built in Python, to manage digital credentials. It rates password strength, organizes information and detects repeated passwords.",
  "cofre-parte": "I built the CRUD and the general login of the system.",
  "cofre-aprendi": "I understood what software is really like behind the interface and learned concepts such as file handling.",
  "ver-github": "View on GitHub",
  "outros": "Other work",
  "outros-texto": "See other projects and repositories on my GitHub.",
  "ver-meu-github": "View my GitHub",

  "contato-sub": "Want to talk about a project, internship or opportunity? Write to me.",
  "enviar-h2": "Send a message",
  "nome": "Name",
  "seu-email": "Your email",
  "mensagem": "Message",
  "enviar-btn": "Send message",
  "canais": "Other channels"
};

/* Mensagens do formulário e rótulos do botão de idioma */
const MSG = {
  pt: {
    obrigatorio: "Preencha este campo.",
    emailInvalido: "Digite um e-mail válido, como nome@dominio.com.",
    corrigir: "Corrija os campos destacados e envie de novo.",
    abrindo: "Abrindo seu programa de e-mail…",
    enviando: "Enviando…",
    enviado: "Mensagem enviada. Obrigado!",
    falhou: "Não foi possível enviar. Tente de novo ou escreva para r.goes.tech@gmail.com.",
    assunto: "Contato pelo site: ",
    responder: "Responder para: ",
    botao: "EN",
    botaoAria: "Mudar para inglês"
  },
  en: {
    obrigatorio: "Fill in this field.",
    emailInvalido: "Enter a valid email, like name@domain.com.",
    corrigir: "Fix the highlighted fields and send again.",
    abrindo: "Opening your email app…",
    enviando: "Sending…",
    enviado: "Message sent. Thank you!",
    falhou: "Could not send. Try again or write to r.goes.tech@gmail.com.",
    assunto: "Contact from the website: ",
    responder: "Reply to: ",
    botao: "PT",
    botaoAria: "Switch to Portuguese"
  }
};

let idioma = "pt";

/* Guarda o texto original (português) de cada elemento traduzível */
document.querySelectorAll("[data-i18n]").forEach(function (el) {
  el.dataset.pt = el.innerHTML;
});
document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
  el.dataset.ptAlt = el.getAttribute("alt");
});
document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
  el.dataset.ptAria = el.getAttribute("aria-label");
});
document.querySelectorAll("[data-i18n-content]").forEach(function (el) {
  el.dataset.ptContent = el.getAttribute("content");
});

function traduzir(lang) {
  idioma = lang;
  const ingles = lang === "en";
  document.documentElement.lang = ingles ? "en" : "pt-BR";

  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    const chave = el.dataset.i18n;
    el.innerHTML = ingles && EN[chave] !== undefined ? EN[chave] : el.dataset.pt;
  });
  document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
    const chave = el.dataset.i18nAlt;
    el.setAttribute("alt", ingles && EN[chave] !== undefined ? EN[chave] : el.dataset.ptAlt);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
    const chave = el.dataset.i18nAria;
    el.setAttribute("aria-label", ingles && EN[chave] !== undefined ? EN[chave] : el.dataset.ptAria);
  });
  document.querySelectorAll("[data-i18n-content]").forEach(function (el) {
    const chave = el.dataset.i18nContent;
    el.setAttribute("content", ingles && EN[chave] !== undefined ? EN[chave] : el.dataset.ptContent);
  });

  const botao = document.getElementById("botao-idioma");
  if (botao) {
    botao.textContent = MSG[lang].botao;
    botao.setAttribute("aria-label", MSG[lang].botaoAria);
  }

  /* Limpa avisos do formulário, que ficariam no idioma antigo */
  document.querySelectorAll(".erro, #status").forEach(function (el) {
    el.textContent = "";
  });
  document.querySelectorAll("[aria-invalid]").forEach(function (el) {
    el.setAttribute("aria-invalid", "false");
  });

  try {
    localStorage.setItem("idioma", lang);
  } catch (e) {
    /* sem armazenamento: o idioma só vale até recarregar a página */
  }
}

const botaoIdioma = document.getElementById("botao-idioma");
if (botaoIdioma) {
  botaoIdioma.addEventListener("click", function () {
    traduzir(idioma === "pt" ? "en" : "pt");
  });
}

let salvo = "pt";
try {
  salvo = localStorage.getItem("idioma") === "en" ? "en" : "pt";
} catch (e) {
  salvo = "pt";
}
if (salvo === "en") {
  traduzir("en");
}

/* 2. Ano atual no rodapé */
const anoEl = document.getElementById("ano");
if (anoEl) {
  anoEl.textContent = new Date().getFullYear();
}

/* 3. Formulário de contato (contato.html): valida e abre o e-mail */
const form = document.getElementById("form-contato");
if (form) {
  const EMAIL_DESTINO = "r.goes.tech@gmail.com";
  /* Endereço do seu formulário no Formspree (formspree.io). Enquanto estiver como
     SEU_ID, o formulário usa o plano B: abrir o programa de e-mail do visitante. */
  const FORMSPREE_URL = "https://formspree.io/f/maeorwak";
  const botaoEnviar = form.querySelector("button[type=submit]");
  const status = document.getElementById("status");

  function validarCampo(campo) {
    const erro = document.getElementById(campo.id + "-erro");
    let msg = "";
    if (campo.value.trim() === "") {
      msg = MSG[idioma].obrigatorio;
    } else if (campo.type === "email" && !/^\S+@\S+\.\S+$/.test(campo.value)) {
      msg = MSG[idioma].emailInvalido;
    }
    erro.textContent = msg;
    campo.setAttribute("aria-invalid", msg ? "true" : "false");
    return msg === "";
  }

  form.addEventListener("submit", async function (evento) {
    evento.preventDefault();
    const campos = Array.from(form.querySelectorAll("input, textarea"));
    const todosValidos = campos.map(validarCampo).every(Boolean);
    if (!todosValidos) {
      status.textContent = MSG[idioma].corrigir;
      return;
    }

    /* Envio de verdade, pelo Formspree */
    if (FORMSPREE_URL.indexOf("SEU_ID") === -1) {
      status.textContent = MSG[idioma].enviando;
      botaoEnviar.disabled = true;
      try {
        const resposta = await fetch(FORMSPREE_URL, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" }
        });
        if (resposta.ok) {
          form.reset();
          status.textContent = MSG[idioma].enviado;
        } else {
          status.textContent = MSG[idioma].falhou;
        }
      } catch (erro) {
        status.textContent = MSG[idioma].falhou;
      }
      botaoEnviar.disabled = false;
      return;
    }

    /* Plano B: abre o programa de e-mail */
    const nome = form.elements["nome"].value.trim();
    const email = form.elements["email"].value.trim();
    const mensagem = form.elements["mensagem"].value.trim();
    const assunto = encodeURIComponent(MSG[idioma].assunto + nome);
    const corpo = encodeURIComponent(mensagem + "\n\n" + MSG[idioma].responder + email);
    status.textContent = MSG[idioma].abrindo;
    window.location.href = "mailto:" + EMAIL_DESTINO + "?subject=" + assunto + "&body=" + corpo;
  });
}

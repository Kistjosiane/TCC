// ======================================================
// BOTÃO VOLTAR AO TOPO
// ======================================================
(function () {
  const btn = document.getElementById('backToTop');
  const showAfter = 300; // mostra o botão após 300px de scroll

  // evita erro caso o botão não exista em alguma página
  if (!btn) return;

  // mostra/oculta botão ao rolar
  window.addEventListener('scroll', () => {
    if (window.scrollY > showAfter) {
      btn.classList.add('show');
    } else {
      btn.classList.remove('show');
    }
  });

  // ao clicar, rola suave até o topo
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    btn.blur();
  });

  // acessibilidade: Enter ou Espaço ativam o botão
  btn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      btn.click();
    }
  });
})();
function moverCarrossel(botao, direcao) {
    const carrossel = botao.parentElement;
    const container = carrossel.querySelector(".carrossel-container");
    const imagens = container.querySelectorAll("img");

    const larguraImagem = imagens[0].clientWidth;    // largura real da imagem
    const total = imagens.length;

    let index = Number(container.dataset.index) || 0;

    index += direcao;

    // Não deixa passar do início
    if (index < 0) index = 0;

    // Não deixa passar do final
    if (index > total - 1) index = total - 1;

    container.dataset.index = index;

    const deslocamento = -(index * larguraImagem);
    container.style.transform = `translateX(${deslocamento}px)`;
}


// === LIGHTBOX ===
let imagensLightbox = [];
let indexAtual = 0;

document.querySelectorAll(".carrossel-container img").forEach((img, index) => {
    imagensLightbox.push(img.src);
    img.addEventListener("click", () => abrirLightbox(index));
});

function abrirLightbox(index) {
    indexAtual = index;
    document.getElementById("lightbox-img").src = imagensLightbox[indexAtual];
    document.getElementById("lightbox").style.display = "flex";
}

function fecharLightbox() {
    document.getElementById("lightbox").style.display = "none";
}

function mudarLightbox(direcao) {
    indexAtual += direcao;

    if (indexAtual < 0) indexAtual = 0;
    if (indexAtual > imagensLightbox.length - 1) indexAtual = imagensLightbox.length - 1;

    document.getElementById("lightbox-img").src = imagensLightbox[indexAtual];
}

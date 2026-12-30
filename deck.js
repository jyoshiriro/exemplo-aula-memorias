/* --------------------------------------------------------------------------
   Deck — navegação e hash (#1, #2, ...)
   Reaproveitado do deck anterior: palco 16:9 escalado, estados internos
   ([data-question]) e troca de slides (clique / teclado).
   -------------------------------------------------------------------------- */

(() => {
  'use strict';

  const STAGE_W = 1600;
  const STAGE_H = 900;

  const stage = document.querySelector('[data-stage]');
  const slides = Array.from(document.querySelectorAll('[data-slide]'));
  if (!stage || slides.length === 0) return;

  const totalSlides = slides.length;
  let currentSlide = 0;
  let currentQuestion = 0;

  /* ------------------------------------------------------------------------
     Palco: mantém a proporção 16:9 e cabe em qualquer tela
     ------------------------------------------------------------------------ */

  function fitStage() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const scale = Math.min(vw / STAGE_W, vh / STAGE_H);
    document.documentElement.style.setProperty('--scale', String(scale));
  }

  /* ------------------------------------------------------------------------
     Slides
     ------------------------------------------------------------------------ */

  function getQuestions(slide = slides[currentSlide]) {
    return Array.from(slide.querySelectorAll('[data-question]'));
  }

  /* Quantidade de estados internos do slide: elementos [data-question]
     ou, para revelação progressiva simples, o atributo data-steps. */
  function getStateCount(slide) {
    const questions = getQuestions(slide);
    if (questions.length > 0) return questions.length;
    const steps = Number.parseInt(slide.dataset.steps || '', 10);
    return Number.isFinite(steps) && steps > 0 ? steps : 0;
  }

  function updatePageNumbers() {
    slides.forEach((slide, index) => {
      const label = slide.querySelector('[data-page-number]');
      if (label) label.textContent = `${index + 1}/${totalSlides}`;
    });
  }

  function renderQuestion() {
    const slide = slides[currentSlide];
    const questions = getQuestions(slide);
    const stateCount = getStateCount(slide);
    if (stateCount === 0) return;

    currentQuestion = Math.max(0, Math.min(currentQuestion, stateCount - 1));
    slide.dataset.step = String(currentQuestion);

    questions.forEach((question, index) => {
      const isActive = index === currentQuestion;
      question.classList.toggle('is-active', isActive);
      question.setAttribute('aria-hidden', isActive ? 'false' : 'true');
      if (isActive) {
        question.removeAttribute('inert');
      } else {
        question.setAttribute('inert', '');
      }
    });

    updateSlideVideos();
    updateLazyImages();
  }

  function syncHash() {
    const hash = `#${currentSlide + 1}`;
    if (window.location.hash === hash) return;
    try {
      window.history.replaceState(null, '', hash);
    } catch (_error) {
      /* file:// em alguns navegadores pode bloquear replaceState */
    }
  }

  function goToSlide(index, options = {}) {
    const target = Math.max(0, Math.min(index, totalSlides - 1));
    const { questionIndex = null } = options;

    currentSlide = target;

    slides.forEach((slide, i) => {
      const isActive = i === target;
      slide.classList.toggle('is-active', isActive);
      slide.setAttribute('aria-hidden', isActive ? 'false' : 'true');
      if (isActive) {
        slide.removeAttribute('inert');
      } else {
        slide.setAttribute('inert', '');
      }
    });

    const slide = slides[currentSlide];
    if (slide.dataset.type === 'questions') {
      const stateCount = getStateCount(slide);
      currentQuestion = questionIndex === null
        ? 0
        : Math.max(0, Math.min(questionIndex, stateCount - 1));
      renderQuestion();
    } else {
      currentQuestion = 0;
    }

    syncHash();
    updateSlideVideos();
    updateLazyImages();
  }

  /* ------------------------------------------------------------------------
     Vídeos dos slides: o vídeo do slide ativo inicia sozinho (com fallback
     sem som se o navegador bloquear o autoplay); os demais ficam pausados.
     ------------------------------------------------------------------------ */

  function applyVideoVolume(video) {
    const raw = video.dataset.volume;
    if (raw === undefined) return;
    const value = Number.parseFloat(raw);
    if (Number.isFinite(value)) {
      video.volume = Math.max(0, Math.min(1, value));
    }
  }

  function playVideo(video) {
    applyVideoVolume(video);
    if (video.ended) video.currentTime = 0;

    const attempt = video.play();
    if (attempt && typeof attempt.catch === 'function') {
      attempt.catch(() => {
        video.muted = true;
        const retry = video.play();
        if (retry && typeof retry.catch === 'function') retry.catch(() => {});
      });
    }
  }

  function shouldPlayVideo(slide, video, index) {
    if (index !== currentSlide) return false;

    const gate = video.dataset.playAtStep;
    if (gate === undefined) return true;

    const step = Number.parseInt(gate, 10);
    if (!Number.isFinite(step)) return true;

    const isQuestions = slide.dataset.type === 'questions';
    return isQuestions && currentQuestion >= step;
  }

  function updateSlideVideos() {
    slides.forEach((slide, index) => {
      slide.querySelectorAll('video').forEach((video) => {
        applyVideoVolume(video);
        if (shouldPlayVideo(slide, video, index)) {
          playVideo(video);
        } else {
          video.pause();
          /* Vídeos liberados por estado voltam ao início enquanto escondidos */
          if (video.dataset.playAtStep !== undefined) {
            try {
              video.currentTime = 0;
            } catch (_error) {
              /* metadados ainda não carregados */
            }
          }
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Imagens sob demanda: <img data-src="..." data-src-step="N"> só recebe o
     src quando o slide está ativo e no passo >= N (e perde o src ao sair).
     Assim animações SVG internas só começam quando a imagem fica visível e
     reiniciam do início toda vez que ela é exibida de novo.
     ------------------------------------------------------------------------ */

  function shouldShowLazyImage(slide, img, index) {
    if (index !== currentSlide) return false;

    const gate = Number.parseInt(img.dataset.srcStep || '0', 10);
    const step = Number.isFinite(gate) ? gate : 0;
    const isQuestions = slide.dataset.type === 'questions';
    return !isQuestions || currentQuestion >= step;
  }

  function updateLazyImages() {
    slides.forEach((slide, index) => {
      slide.querySelectorAll('img[data-src]').forEach((img) => {
        const source = img.dataset.src;
        if (!source) return;

        if (shouldShowLazyImage(slide, img, index)) {
          if (img.getAttribute('src') !== source) img.setAttribute('src', source);
        } else if (img.hasAttribute('src')) {
          img.removeAttribute('src');
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Navegação
     - Clique ou seta para a direita: avança. Em slides do tipo "questions"
       percorre os estados internos ([data-question] ou data-steps) antes de
       ir ao próximo slide.
     - Seta para a esquerda: sempre volta para o slide anterior.
     - PageDown / PageUp: saltam até 5 slides de uma vez (adiante / atrás),
       limitados ao último e ao primeiro slide.
     ------------------------------------------------------------------------ */

  function advance() {
    const slide = slides[currentSlide];

    if (slide.dataset.type === 'questions') {
      const stateCount = getStateCount(slide);
      if (currentQuestion < stateCount - 1) {
        currentQuestion += 1;
        renderQuestion();
        return;
      }
    }

    if (currentSlide < totalSlides - 1) {
      goToSlide(currentSlide + 1, { questionIndex: 0 });
    }
  }

  function retreat() {
    if (currentSlide === 0) return;

    const previous = slides[currentSlide - 1];
    const previousQuestions = previous.dataset.type === 'questions'
      ? getStateCount(previous) - 1
      : null;

    goToSlide(currentSlide - 1, { questionIndex: previousQuestions });
  }

  /* PageDown / PageUp: pulam até 5 slides. Ao avançar, o slide de destino
     entra no estado inicial; ao recuar, entra no último estado (como em
     retreat). Os saltos são limitados ao primeiro e ao último slide. */
  const JUMP_SIZE = 5;

  function jumpForward() {
    const target = Math.min(currentSlide + JUMP_SIZE, totalSlides - 1);
    if (target === currentSlide) return;
    goToSlide(target, { questionIndex: 0 });
  }

  function jumpBackward() {
    const target = Math.max(currentSlide - JUMP_SIZE, 0);
    if (target === currentSlide) return;

    const previous = slides[target];
    const previousQuestions = previous.dataset.type === 'questions'
      ? getStateCount(previous) - 1
      : null;

    goToSlide(target, { questionIndex: previousQuestions });
  }

  function toggleFullscreen() {
    const root = document.documentElement;
    if (!document.fullscreenElement) {
      if (root.requestFullscreen) root.requestFullscreen().catch(() => {});
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }

  /* ------------------------------------------------------------------------
     Eventos
     ------------------------------------------------------------------------ */

  stage.addEventListener('click', (event) => {
    if (event.target.closest('a, button, input, select, textarea, label, video')) return;
    advance();
  });

  window.addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.target && /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName)) return;

    const onButton = event.target && event.target.closest && event.target.closest('button, a, video');
    if (onButton && (event.key === ' ' || event.key === 'Enter')) return;

    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown':
      case ' ':
      case 'Enter':
        event.preventDefault();
        advance();
        break;

      case 'ArrowLeft':
      case 'ArrowUp':
      case 'Backspace':
        event.preventDefault();
        retreat();
        break;

      case 'PageDown':
        event.preventDefault();
        jumpForward();
        break;

      case 'PageUp':
        event.preventDefault();
        jumpBackward();
        break;

      case 'Home':
        event.preventDefault();
        goToSlide(0);
        break;

      case 'End': {
        event.preventDefault();
        const last = totalSlides - 1;
        const lastSlide = slides[last];
        const lastQuestion = lastSlide.dataset.type === 'questions'
          ? getStateCount(lastSlide) - 1
          : null;
        goToSlide(last, { questionIndex: lastQuestion });
        break;
      }

      case 'f':
      case 'F':
        event.preventDefault();
        toggleFullscreen();
        break;

      default:
        break;
    }
  });

  window.addEventListener('resize', fitStage);
  window.addEventListener('orientationchange', fitStage);
  document.addEventListener('fullscreenchange', fitStage);

  window.addEventListener('hashchange', () => {
    const parsed = Number.parseInt(window.location.hash.replace('#', ''), 10);
    if (!Number.isFinite(parsed)) return;
    const index = parsed - 1;
    if (index < 0 || index >= totalSlides || index === currentSlide) return;
    goToSlide(index, { questionIndex: 0 });
  });

  /* ------------------------------------------------------------------------
     Inicialização
     ------------------------------------------------------------------------ */

  fitStage();
  updatePageNumbers();

  const initial = Number.parseInt(window.location.hash.replace('#', ''), 10);
  const startIndex = Number.isFinite(initial) && initial >= 1 && initial <= totalSlides
    ? initial - 1
    : 0;

  goToSlide(startIndex, { questionIndex: 0 });
})();

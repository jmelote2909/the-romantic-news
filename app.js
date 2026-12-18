(function () {
  const DATA = window.ROMANTIC_NEWS_DATA;

  const state = {
    year: 2,
    tab: 'all',
    deferredPrompt: null
  };

  const els = {
    main: document.getElementById('main-content'),
    editionDate: document.getElementById('edition-date'),
    editionMotto: document.getElementById('edition-motto'),
    liveCounter: document.getElementById('live-counter'),
    editionBtns: document.querySelectorAll('.edition-btn'),
    navBtns: document.querySelectorAll('.nav-item'),
    navInteractiveLabel: document.getElementById('nav-interactive-label'),
    modal: document.getElementById('article-modal'),
    modalBackdrop: document.getElementById('modal-backdrop'),
    modalClose: document.getElementById('modal-close'),
    modalKicker: document.getElementById('modal-kicker'),
    modalBody: document.getElementById('modal-body'),
    downloadPdfBtn: document.getElementById('download-pdf-btn'),
    installBtn: document.getElementById('install-app-btn'),
    toast: document.getElementById('toast'),
    confettiCanvas: document.getElementById('confetti-canvas')
  };

  /* -------------------- Contador en vivo -------------------- */
  function updateLiveCounter() {
    const start = new Date(DATA.startDate).getTime();
    const now = Date.now();
    const diff = Math.max(0, now - start);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    els.liveCounter.textContent = `${days} días · ${String(hours).padStart(2, '0')}h ${String(
      mins
    ).padStart(2, '0')}m ${String(secs).padStart(2, '0')}s juntos`;
  }

  /* -------------------- Toast -------------------- */
  let toastTimer = null;
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.classList.add('hidden');
    }, 3400);
  }

  /* -------------------- Confeti en blanco y negro -------------------- */
  function launchBWConfetti() {
    const canvas = els.confettiCanvas;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const shades = ['#111111', '#333333', '#666666', '#999999', '#e6e6e6', '#ffffff'];
    const particles = Array.from({ length: 70 }, () => ({
      x: Math.random() * canvas.width,
      y: -10 - Math.random() * 120,
      w: 6 + Math.random() * 6,
      h: 4 + Math.random() * 5,
      vy: 2.5 + Math.random() * 3.5,
      vx: (Math.random() - 0.5) * 2.5,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.15,
      color: shades[Math.floor(Math.random() * shades.length)]
    }));

    let frame = 0;
    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.strokeStyle = '#111111';
        ctx.lineWidth = 0.6;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.strokeRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });

      frame++;
      if (frame < 130) {
        requestAnimationFrame(draw);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(draw);
  }

  /* -------------------- Modal Lector -------------------- */
  function openArticleModal(article) {
    els.modalKicker.textContent = article.kicker || article.kickerBox || 'THE ROMANTIC NEWS';
    const photoHtml = article.photo
      ? `<div class="news-photo-wrap"><img class="news-photo" src="${article.photo}" alt="${escapeHtml(
          article.headline
        )}" /></div>`
      : '';

    const paragraphs = article.body.map((p) => `<p>${escapeHtml(p)}</p>`).join('');
    els.modalBody.innerHTML = `
      <h2 class="news-headline">${escapeHtml(article.headline)}</h2>
      ${photoHtml}
      ${paragraphs}
    `;
    els.modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    els.modal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  /* -------------------- Utilidades -------------------- */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function normalizeText(str) {
    return str
      .toUpperCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^A-Z0-9]/g, '');
  }

  /* -------------------- Render: Noticias -------------------- */
  function renderArticles(edition) {
    const fragment = document.createDocumentFragment();

    edition.articles.forEach((article) => {
      const card = document.createElement('article');
      card.className = `news-card ${article.lead ? 'news-card--lead' : ''}`;

      const kickerBoxHtml = article.kickerBox
        ? `<div class="news-kicker-box">${escapeHtml(article.kickerBox)}</div>`
        : '';

      const photoHtml = article.photo
        ? `<div class="news-photo-wrap"><img class="news-photo" src="${article.photo}" alt="${escapeHtml(
            article.headline
          )}" /></div>`
        : article.photoCaption
        ? `<div class="news-photo-wrap"><div class="photo-placeholder">[ FOTO: ${escapeHtml(
            article.photoCaption
          )} ]</div></div>`
        : '';

      const previewText = article.body[0] || '';

      card.innerHTML = `
        ${kickerBoxHtml}
        <h2 class="news-headline">${escapeHtml(article.headline)}</h2>
        ${photoHtml}
        <p class="news-excerpt">${escapeHtml(previewText)}</p>
        <div class="news-actions">
          <span class="news-tag">${escapeHtml(article.kicker || 'CRÓNICA')}</span>
          <button class="btn-outline" type="button">Leer completa →</button>
        </div>
      `;

      card.querySelector('.btn-outline').addEventListener('click', () => openArticleModal(article));
      fragment.appendChild(card);
    });

    return fragment;
  }

  /* -------------------- Render: Crucigrama (Año 1) -------------------- */
  function renderCrossword(crossword) {
    const section = document.createElement('section');
    section.className = 'section-box';

    const savedAnswers = JSON.parse(localStorage.getItem('rn_crossword_y1') || '{}');

    const cluesHtml = crossword.items
      .map((item) => `<li><strong>${item.id}.</strong> ${escapeHtml(item.clue)}</li>`)
      .join('');

    section.innerHTML = `
      <h2 class="section-box-title">${escapeHtml(crossword.title)}</h2>
      <ol class="crossword-clues">${cluesHtml}</ol>
      <div id="crossword-inputs"></div>
      <button id="check-crossword-btn" class="btn-solid" type="button">Comprobar crucigrama</button>
      <div id="crossword-status" class="crossword-status"></div>
    `;

    const inputsContainer = section.querySelector('#crossword-inputs');

    crossword.items.forEach((item) => {
      const row = document.createElement('div');
      row.className = 'crossword-row';

      const chars = item.answer.split('');
      const savedWord = (savedAnswers[item.id] || '').split('');

      const label = document.createElement('div');
      label.className = 'crossword-row-label';
      label.innerHTML = `<span>Palabra ${item.id}</span><span>${
        item.answer.replace(/\s+/g, '').length
      } letras</span>`;

      const boxes = document.createElement('div');
      boxes.className = 'letter-boxes';

      let letterIdx = 0;
      chars.forEach((ch) => {
        if (ch === ' ') {
          const space = document.createElement('span');
          space.className = 'letter-space';
          boxes.appendChild(space);
          return;
        }
        const input = document.createElement('input');
        input.type = 'text';
        input.maxLength = 1;
        input.autocomplete = 'off';
        input.className = 'letter-input';
        input.dataset.itemId = item.id;
        input.dataset.idx = letterIdx;
        input.value = savedWord[letterIdx] || '';

        input.addEventListener('input', (e) => {
          e.target.value = e.target.value.toUpperCase().slice(-1);
          saveCrosswordProgress(inputsContainer);
          if (e.target.value) {
            const allInputs = Array.from(boxes.querySelectorAll('.letter-input'));
            const pos = allInputs.indexOf(e.target);
            if (pos >= 0 && pos < allInputs.length - 1) {
              allInputs[pos + 1].focus();
            }
          }
        });

        input.addEventListener('keydown', (e) => {
          if (e.key === 'Backspace' && !e.target.value) {
            const allInputs = Array.from(boxes.querySelectorAll('.letter-input'));
            const pos = allInputs.indexOf(e.target);
            if (pos > 0) {
              allInputs[pos - 1].focus();
            }
          }
        });

        boxes.appendChild(input);
        letterIdx++;
      });

      row.appendChild(label);
      row.appendChild(boxes);
      inputsContainer.appendChild(row);
    });

    section.querySelector('#check-crossword-btn').addEventListener('click', () => {
      let solvedCount = 0;

      crossword.items.forEach((item) => {
        const boxInputs = Array.from(
          inputsContainer.querySelectorAll(`.letter-input[data-item-id="${item.id}"]`)
        );
        const userWord = normalizeText(boxInputs.map((i) => i.value).join(''));
        const targetWord = normalizeText(item.answer);

        const isCorrect = userWord === targetWord;
        boxInputs.forEach((inp) => inp.classList.toggle('correct', isCorrect));
        if (isCorrect) solvedCount++;
      });

      const statusEl = section.querySelector('#crossword-status');
      if (solvedCount === crossword.items.length) {
        statusEl.textContent = '¡EDICIÓN COMPLETADA! 4/4 ACIERTOS.';
        launchBWConfetti();
        showToast('¡Crucigrama completado!');
      } else {
        statusEl.textContent = `Aciertos: ${solvedCount} de ${crossword.items.length}. ¡Sigue intentando!`;
      }
    });

    return section;
  }

  function saveCrosswordProgress(container) {
    const data = {};
    container.querySelectorAll('.letter-input').forEach((inp) => {
      const id = inp.dataset.itemId;
      data[id] = (data[id] || '') + (inp.value || ' ');
    });
    localStorage.setItem('rn_crossword_y1', JSON.stringify(data));
  }

  /* -------------------- Render: Noticia Editable (Año 2) -------------------- */
  function renderEditableNews() {
    const section = document.createElement('section');
    section.className = 'section-box';

    const saved = JSON.parse(localStorage.getItem('rn_helena_news') || 'null');

    section.innerHTML = `
      <h2 class="section-box-title">AQUÍ FALTA UNA NOTICIA... Y LA ESCRIBES TÚ</h2>
      <div id="custom-news-preview"></div>
      <form id="custom-news-form" class="editable-news-form">
        <input
          id="custom-headline"
          class="news-input"
          type="text"
          maxlength="80"
          placeholder="Escribe tu titular..."
          value="${saved ? escapeHtml(saved.headline) : ''}"
          required
        />
        <textarea
          id="custom-body"
          class="news-textarea"
          placeholder="Escribe aquí tu recuerdo favorito o tu noticia del 2º año..."
          required
        >${saved ? escapeHtml(saved.body) : ''}</textarea>
        <button class="btn-solid" type="submit">Publicar en portada</button>
      </form>
    `;

    const previewEl = section.querySelector('#custom-news-preview');
    function drawPreview(entry) {
      if (!entry) {
        previewEl.innerHTML = '';
        return;
      }
      previewEl.innerHTML = `
        <div class="published-custom-news">
          <div class="news-tag">EDICIÓN DE HELENA · PUBLICADA</div>
          <h3 class="news-headline" style="margin-top:6px;">${escapeHtml(entry.headline)}</h3>
          <p class="news-excerpt" style="margin-bottom:0; white-space:pre-line;">${escapeHtml(
            entry.body
          )}</p>
        </div>
      `;
    }

    drawPreview(saved);

    section.querySelector('#custom-news-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const headline = section.querySelector('#custom-headline').value.trim();
      const body = section.querySelector('#custom-body').value.trim();
      if (!headline || !body) return;

      const entry = { headline, body, updatedAt: new Date().toISOString() };
      localStorage.setItem('rn_helena_news', JSON.stringify(entry));
      drawPreview(entry);
      launchBWConfetti();
      showToast('¡Noticia publicada en el periódico!');
    });

    return section;
  }

  /* -------------------- Render: Clasificados (Año 2) -------------------- */
  function renderClassifieds(classifieds) {
    const section = document.createElement('section');
    section.className = 'section-box';
    section.innerHTML = `<h2 class="section-box-title">ANUNCIOS CLASIFICADOS</h2>`;

    const grid = document.createElement('div');
    grid.className = 'classifieds-grid';

    const acceptedJob = localStorage.getItem('rn_copilot_accepted') === 'true';

    classifieds.forEach((item) => {
      const box = document.createElement('div');
      box.className = 'classified-item';
      box.innerHTML = `
        <strong>${escapeHtml(item.title)}</strong>
        <div>${escapeHtml(item.text)}</div>
      `;

      if (item.interactiveAction) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = acceptedJob ? 'btn-solid classified-action' : 'btn-outline classified-action';
        btn.textContent = acceptedJob
          ? item.interactiveAction.acceptedLabel
          : item.interactiveAction.label;

        btn.addEventListener('click', () => {
          localStorage.setItem('rn_copilot_accepted', 'true');
          btn.className = 'btn-solid classified-action';
          btn.textContent = item.interactiveAction.acceptedLabel;
          launchBWConfetti();
          showToast('Contrato vitalicio firmado. ¡Por mil viajes más!');
        });

        box.appendChild(btn);
      }

      grid.appendChild(box);
    });

    section.appendChild(grid);
    return section;
  }

  /* -------------------- Render: Carta -------------------- */
  function renderLetter(letter) {
    const section = document.createElement('section');
    section.className = 'letter-card';
    section.innerHTML = `
      <h2 class="letter-header">${escapeHtml(letter.title)}</h2>
      <p class="letter-body">${escapeHtml(letter.body)}</p>
      <div class="letter-signature">${escapeHtml(letter.signature)}</div>
    `;
    return section;
  }

  /* -------------------- Render principal -------------------- */
  function render() {
    const edition = DATA.editions[state.year];
    els.editionDate.textContent = edition.dateLabel;
    els.editionMotto.textContent = edition.motto;
    els.navInteractiveLabel.textContent = state.year === 1 ? 'Pasatiempo' : 'Tu Noticia';
    if (edition.pdfPath) {
      els.downloadPdfBtn.setAttribute('href', edition.pdfPath);
      els.downloadPdfBtn.setAttribute('download', edition.pdfFilename || 'The-Romantic-News.pdf');
      els.downloadPdfBtn.querySelector('span').textContent = `⬇ DESCARGAR AÑO ${state.year} EN PDF`;
    }

    els.editionBtns.forEach((btn) => {
      const isSelected = Number(btn.dataset.year) === state.year;
      btn.classList.toggle('active', isSelected);
      btn.setAttribute('aria-selected', String(isSelected));
    });

    els.navBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === state.tab);
    });

    els.main.innerHTML = '';

    if (state.tab === 'all' || state.tab === 'news') {
      els.main.appendChild(renderArticles(edition));
    }

    if (state.tab === 'all' || state.tab === 'interactive') {
      if (state.year === 1 && edition.crossword) {
        els.main.appendChild(renderCrossword(edition.crossword));
      }
      if (state.year === 2) {
        els.main.appendChild(renderEditableNews());
        if (edition.classifieds) {
          els.main.appendChild(renderClassifieds(edition.classifieds));
        }
      }
    }

    if (state.tab === 'all' || state.tab === 'letter') {
      els.main.appendChild(renderLetter(edition.letter));
    }
  }

  /* -------------------- Eventos -------------------- */
  els.editionBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.year = Number(btn.dataset.year);
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  els.navBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.tab = btn.dataset.tab;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  els.modalBackdrop.addEventListener('click', closeModal);
  els.modalClose.addEventListener('click', closeModal);

  // Comprobar si existe el PDF antes de descargarlo para dar feedback claro
  els.downloadPdfBtn.addEventListener('click', async (e) => {
    try {
      const res = await fetch(els.downloadPdfBtn.getAttribute('href'), { method: 'HEAD' });
      if (!res.ok) {
        e.preventDefault();
        showToast('Coloca tu PDF en assets/the-romantic-news.pdf para descargarlo.');
      }
    } catch {
      // Si se abre en file:// o falla HEAD, deja que el navegador intente la descarga normal
    }
  });

  // Soporte PWA instalación en móvil
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    state.deferredPrompt = e;
    els.installBtn.classList.remove('hidden');
  });

  els.installBtn.addEventListener('click', async () => {
    if (!state.deferredPrompt) return;
    state.deferredPrompt.prompt();
    await state.deferredPrompt.userChoice;
    state.deferredPrompt = null;
    els.installBtn.classList.add('hidden');
  });

  /* -------------------- Inicio -------------------- */
  updateLiveCounter();
  setInterval(updateLiveCounter, 1000);
  render();
})();

(() => {
  const loadingEl = document.getElementById('loading');
  const loadingTitleEl = document.getElementById('loadingTitle');
  const loadingStoryEl = document.getElementById('loadingStory');
  const loadingSubEl = document.getElementById('loadingSub');
  const loadingBarEl = document.getElementById('loadingBar');
  const screen = document.getElementById('screenContent');
  const monitor = document.getElementById('monitor');
  const room = document.getElementById('room');
  const toast = document.getElementById('mailToast');
  const toastSubj = document.getElementById('toastSubj');
  const toastBody = document.getElementById('toastBody');

  const metrics = {
    loyalty: 50,
    publicMood: 58,
    chaos: 18
  };

  const state = {
    mode: 'loading',
    introIndex: 0,
    dayIndex: 0,
    selectedIndex: 0,
    currentEmail: null,
    endingGood: false,
    busy: false,
    ticker: 'Кабинет загружается...',
    adText: '',
    adStarted: 0,
    adDuration: 0
  };

  const introCards = [
    {
      title: 'ДОБРО ПОЖАЛОВАТЬ',
      body:
        'Вы пришли на работу.\n' +
        'Сегодня вы — директор Роскомнадзора.\n' +
        'Все решения теперь на вас.',
      button: 'ДАЛЕЕ'
    },
    {
      title: 'ЧТО ПРОИСХОДИТ',
      body:
        'На столе уже лежат первые папки.\n' +
        'Система ждёт подписи.\n' +
        'От ваших решений зависит, кто доволен, а кто шумит.',
      button: 'ДАЛЕЕ'
    },
    {
      title: 'УПРАВЛЕНИЕ',
      body:
        'Мышь — выбрать.\n' +
        'Стрелки / WASD — сменить вариант.\n' +
        'Enter / Space — подтвердить.\n' +
        'Можно пропустить обучение.',
      button: 'НАЧАТЬ'
    }
  ];

  const events = [
    {
      day: 'ДЕНЬ 1',
      intro: 'На столе — папка: «Замедлить YouTube».',
      headline: 'Сводка: пользователи жалуются на буферизацию YouTube.',
      question: 'Подписываем?',
      options: [
        {
          text: 'Замедлить YouTube',
          delta: { loyalty: 14, publicMood: -15, chaos: 9 },
          email: {
            subject: 'YouTube замедлен',
            body: 'Пользователи жалуются на буферизацию.\nНачальство довольно: отчёт выглядит убедительно.'
          }
        },
        {
          text: 'Отказать',
          delta: { loyalty: -10, publicMood: 12, chaos: -4 },
          email: {
            subject: 'YouTube не тронут',
            body: 'Интернет жив.\nНарод доволен, но в кабинете стало подозрительно тихо.'
          }
        },
        {
          text: 'Оставить на завтра',
          delta: { loyalty: -2, publicMood: 2, chaos: 0 },
          email: {
            subject: 'Вопрос отложен',
            body: 'Сегодня без скандала.\nНо папка явно вернётся.'
          }
        }
      ]
    },
    {
      day: 'ДЕНЬ 2',
      intro: 'Следующая папка: «Ограничить Telegram».',
      headline: 'Сводка: чаты обсуждают обходные пути.',
      question: 'Что делаем?',
      options: [
        {
          text: 'Ограничить Telegram',
          delta: { loyalty: 12, publicMood: -13, chaos: 7 },
          email: {
            subject: 'Telegram ограничен',
            body: 'Люди срочно ищут обходные пути.\nВ чатах — мемы, паника и инструкции.'
          }
        },
        {
          text: 'Не трогать',
          delta: { loyalty: -9, publicMood: 11, chaos: -3 },
          email: {
            subject: 'Telegram оставлен',
            body: 'Пользователи удивлены.\nНачальство просит объяснительную.'
          }
        },
        {
          text: 'Передать в комиссию',
          delta: { loyalty: -1, publicMood: 2, chaos: 0 },
          email: {
            subject: 'Проверка начата',
            body: 'Все ждут бумагу.\nВремя идёт, кабинет живёт.'
          }
        }
      ]
    },
    {
      day: 'ДЕНЬ 3',
      intro: 'На стол попал отчёт по Discord.',
      headline: 'Сводка: геймеры внезапно стали очень тихими.',
      question: 'Ограничиваем голосовые?',
      options: [
        {
          text: 'Замедлить Discord',
          delta: { loyalty: 11, publicMood: -12, chaos: 6 },
          email: {
            subject: 'Discord ограничен',
            body: 'Голосовые комнаты скрипят.\nПользователи пишут, что стало слишком тихо.'
          }
        },
        {
          text: 'Оставить как есть',
          delta: { loyalty: -8, publicMood: 9, chaos: -2 },
          email: {
            subject: 'Discord не тронут',
            body: 'Геймеры выдохнули.\nВ кабинете — нет.'
          }
        },
        {
          text: 'Проверить позже',
          delta: { loyalty: -1, publicMood: 1, chaos: 0 },
          email: {
            subject: 'Discord на проверке',
            body: 'Пока никто не злится.\nНо комиссия уже собирается.'
          }
        }
      ]
    },
    {
      day: 'ДЕНЬ 4',
      intro: 'Следующий конверт: Roblox.',
      headline: 'Сводка: школьники начали истерить из-за Roblox и зовут друг друга на митинги.',
      question: 'Блокируем?',
      options: [
        {
          text: 'Блокировать Roblox',
          delta: { loyalty: 12, publicMood: -16, chaos: 12 },
          email: {
            subject: 'Roblox заблокирован',
            body: 'Школьники начали истерить из-за Roblox.\nВышли на митинги, в чатах мемы, паника и шум.'
          }
        },
        {
          text: 'Не трогать',
          delta: { loyalty: -10, publicMood: 14, chaos: -4 },
          email: {
            subject: 'Roblox оставлен',
            body: 'Школьники недолго радовались.\nВ кабинете это назвали опасной мягкостью.'
          }
        },
        {
          text: 'Отправить на пересмотр',
          delta: { loyalty: -2, publicMood: 3, chaos: 0 },
          email: {
            subject: 'Roblox на пересмотре',
            body: 'Все ждут новую печать.\nБюрократия работает, как часы.'
          }
        }
      ]
    },
    {
      day: 'ДЕНЬ 5',
      intro: 'На повестке Spotify и музыка.',
      headline: 'Сводка: плейлисты молчат, в офисах стало тихо.',
      question: 'Что решаем?',
      options: [
        {
          text: 'Заблокировать Spotify',
          delta: { loyalty: 10, publicMood: -13, chaos: 6 },
          email: {
            subject: 'Spotify заблокирован',
            body: 'Плейлисты замолчали.\nВ офисах стало подозрительно тихо.'
          }
        },
        {
          text: 'Нет (реклама)',
          rewarded: true,
          delta: { loyalty: 3, publicMood: 7, chaos: -2 },
          email: {
            subject: 'Spotify оставлен с компромиссом',
            body: 'Вы посмотрели рекламу и нашли компромисс.\nНарод расслабился, начальство ворчит, но терпит.'
          }
        },
        {
          text: 'Оставить на завтра',
          delta: { loyalty: -2, publicMood: 1, chaos: 0 },
          email: {
            subject: 'Spotify перенесён',
            body: 'Пока тишина.\nНо завтра придётся отвечать снова.'
          }
        }
      ]
    },
    {
      day: 'ДЕНЬ 6',
      intro: 'Итоговая папка лежит отдельно. Она решит финал.',
      headline: 'Сводка: страна ждёт последней подписи директора.',
      question: 'Подписываем финальный пакет?',
      options: [
        {
          text: 'Подписать общий пакет',
          delta: { loyalty: 15, publicMood: -18, chaos: 15 },
          email: {
            subject: 'Пакет подписан',
            body: 'Документы ушли наверх.\nНа улицах и в чатах начинается громкий спор.'
          }
        },
        {
          text: 'Снять часть ограничений',
          delta: { loyalty: -8, publicMood: 12, chaos: -6 },
          email: {
            subject: 'Часть мер снята',
            body: 'Люди выдохнули.\nНачальство — не очень.'
          }
        },
        {
          text: 'Отправить на пересмотр',
          delta: { loyalty: -2, publicMood: 3, chaos: 0 },
          email: {
            subject: 'Решение отложено',
            body: 'Последняя подпись не поставлена.\nВ кабинете наступила редкая тишина.'
          }
        }
      ]
    }
  ];

  const loadingSteps = [
    {
      p: 8,
      title: 'Вы пришли на работу',
      story: 'Сегодня вы — директор Роскомнадзора. Все решения теперь на вас.',
      sub: 'Проверка экрана...'
    },
    {
      p: 22,
      title: 'Первый рабочий день',
      story: 'На столе уже лежат первые папки. От вашего выбора зависят отчёты и настроение страны.',
      sub: 'Подключаем кабинет...'
    },
    {
      p: 40,
      title: 'Офис просыпается',
      story: 'Лампа, окно и старый монитор собираются в одну сцену.',
      sub: 'Собираем атмосферу...'
    },
    {
      p: 58,
      title: 'Почта готова',
      story: 'Новости и сводки будут приходить между днями.',
      sub: 'Открываем почтовый ящик...'
    },
    {
      p: 76,
      title: 'CRT-экран',
      story: 'Синий фон, полоски и пиксельный шрифт уже на месте.',
      sub: 'Поднимаем интерфейс...'
    },
    {
      p: 92,
      title: 'Почти готово',
      story: 'Вы пришли на работу. Все в ваших руках.',
      sub: 'Вход в кабинет открыт'
    }
  ];

  const esc = (s) => String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

  const nl = (s) => esc(s).replace(/\n/g, '<br>');

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));

  let toastTimer = 0;
  let loadTimer = 0;

  function meterHTML(label, value, cls){
    const w = clamp(value, 0, 100);
    return `
      <div class="meter ${cls}">
        <div class="meter-head">
          <span>${esc(label)}</span>
          <b>${Math.round(w)}</b>
        </div>
        <div class="meter-track"><i style="width:${w}%"></i></div>
      </div>
    `;
  }

  function metersHTML(){
    return `
      <div class="meters">
        ${meterHTML('ЛОЯЛЬНОСТЬ', metrics.loyalty, 'blue')}
        ${meterHTML('НАРОД', metrics.publicMood, 'gold')}
        ${meterHTML('ХАОС', metrics.chaos, 'red')}
      </div>
    `;
  }

  function tickerHTML(){
    const t = esc(state.ticker || '');
    return `
      <div class="ticker">
        <div class="ticker-track">
          <span>${t}</span>
          <span>${t}</span>
        </div>
      </div>
    `;
  }

  function baseHeader(kicker, meta){
    return `
      <div class="screen-header">
        <div class="kicker">${esc(kicker)}</div>
        <div class="meta">${esc(meta)}</div>
      </div>
      ${metersHTML()}
    `;
  }

  function renderScreen(){
    let html = '';

    if (state.mode === 'intro'){
      const c = introCards[state.introIndex];
      html = `
        ${baseHeader('КАБИНЕТ ДИРЕКТОРА', 'ПЕРВЫЙ ЗАПУСК СИСТЕМЫ')}
        <div class="panel big">
          <div class="panel-title">${esc(c.title)}</div>
          <div class="panel-body">${nl(c.body)}</div>
          <div class="btn-row">
            <button class="cta" data-action="next">${esc(c.button)}</button>
            <button class="ghost" data-action="skip">ПРОПУСТИТЬ</button>
          </div>
        </div>
        <div class="footer">Enter / Space — продолжить</div>
        ${tickerHTML()}
      `;
    } else if (state.mode === 'dayIntro'){
      const ev = events[state.dayIndex];
      html = `
        ${baseHeader(ev.day, 'Новый рабочий день')}
        <div class="panel big">
          <div class="panel-title">${esc(ev.day)}</div>
          <div class="panel-body">${nl(ev.intro)}</div>
          <div class="screen-note">Сегодня на экране появится одно важное решение.<br>Следите за лояльностью, народом и хаосом.</div>
          <div class="btn-row">
            <button class="cta" data-action="startDay">К ДЕЛУ</button>
          </div>
        </div>
        <div class="footer">Enter / Space — начать день</div>
        ${tickerHTML()}
      `;
    } else if (state.mode === 'event'){
      const ev = events[state.dayIndex];
      html = `
        ${baseHeader(ev.day, ev.headline)}
        <div class="panel">
          <div class="panel-title" style="font-size:20px;">${esc(ev.day)}</div>
          <div class="panel-sub">${nl(ev.intro)}</div>
          <div class="question">${esc(ev.question)}</div>
          <div class="options">
            ${ev.options.map((opt, i) => `
              <button class="option ${i === state.selectedIndex ? 'active' : ''}" data-index="${i}">
                <span class="arrow">${i === state.selectedIndex ? '->' : '  '}</span>
                <span class="option-text">${esc(opt.text)}</span>
                ${opt.rewarded ? '<span class="option-tag">(реклама)</span>' : ''}
              </button>
            `).join('')}
          </div>
        </div>
        <div class="footer">Стрелки / WASD — выбор • Enter / Space — подтвердить</div>
        ${tickerHTML()}
      `;
    } else if (state.mode === 'email'){
      const mail = state.currentEmail || { subject:'Сводка', body:'Письмо пустое.' };
      html = `
        ${baseHeader('ПОЧТА', mail.subject)}
        <div class="panel">
          <div class="mail-box">
            <div class="mail-row">Тема:</div>
            <div class="mail-subject">${esc(mail.subject)}</div>
            <div class="mail-row">Содержание:</div>
            <div class="mail-body">${nl(mail.body)}</div>
          </div>
          <div class="btn-row" style="margin-top:auto;">
            <button class="cta" data-action="closeEmail">ЗАКРЫТЬ ПИСЬМО</button>
          </div>
        </div>
        <div class="footer">Enter / Space — закрыть</div>
        ${tickerHTML()}
      `;
    } else if (state.mode === 'ad'){
      const p = clamp(((performance.now() - state.adStarted) / state.adDuration) * 100, 0, 100);
      html = `
        ${baseHeader('РЕКЛАМА', 'ПАУЗА МЕЖДУ ДНЯМИ')}
        <div class="panel">
          <div class="ad-box">
            <div class="ad-title">РЕКЛАМА</div>
            <div class="ad-copy">${esc(state.adText || 'СМОТРИМ РЕКЛАМУ')}</div>
            <div class="progress"><i id="adProgressBar" style="width:${p}%"></i></div>
            <div class="screen-note">Сейчас вернёмся в кабинет.</div>
          </div>
        </div>
        <div class="footer">Рекламный блок обрабатывается автоматически</div>
        ${tickerHTML()}
      `;
    } else if (state.mode === 'ending'){
      const good = state.endingGood;
      html = `
        ${baseHeader(good ? 'СПОКОЙНЫЙ КОНЕЦ' : 'КОНЕЦ С ПАНИКОЙ', good ? 'ВСЁ ОЧЕНЬ УМЕРЕННО' : 'ОБЩЕСТВО НЕРВНИЧАЕТ')}
        <div class="panel">
          <div class="panel-title">${good ? 'ХОРОШАЯ КОНЦОВКА' : 'ПЛОХАЯ КОНЦОВКА'}</div>
          <div class="panel-body">${nl(good
            ? 'Вы делали жёсткие, но осторожные решения.\nНарод ворчит, но страна не развалилась.\nВы удержали баланс и остались директором.'
            : 'Блокировок стало слишком много.\nНачались митинги, паника и хаос.\nЭкономика просела, кабинет ушёл в красный туман отчётов.'
          )}</div>
          <div class="screen-note">Лояльность: ${Math.round(metrics.loyalty)}   Народ: ${Math.round(metrics.publicMood)}   Хаос: ${Math.round(metrics.chaos)}</div>
          <div class="btn-row" style="margin-top:auto;">
            <button class="cta" data-action="restart">НОВАЯ ИГРА</button>
          </div>
        </div>
        <div class="footer">Enter / Space — начать заново</div>
        ${tickerHTML()}
      `;
    } else {
      html = `
        ${baseHeader('ЗАГРУЗКА', 'Подготовка кабинета')}
        <div class="panel big">
          <div class="panel-title">ЗАГРУЗКА...</div>
          <div class="panel-body">Кабинет поднимается.</div>
        </div>
        ${tickerHTML()}
      `;
    }

    screen.innerHTML = html;
  }

  function setTicker(text){
    state.ticker = text || '';
    renderScreen();
  }

  function applyDelta(delta){
    metrics.loyalty = clamp(metrics.loyalty + (delta.loyalty || 0), 0, 100);
    metrics.publicMood = clamp(metrics.publicMood + (delta.publicMood || 0), 0, 100);
    metrics.chaos = clamp(metrics.chaos + (delta.chaos || 0), 0, 100);
  }

  function showToast(subject, body){
    toastSubj.textContent = subject || '';
    toastBody.textContent = body || '';
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
  }

  function nextIntro(){
    if (state.introIndex < introCards.length - 1){
      state.introIndex++;
      renderScreen();
    } else {
      state.dayIndex = 0;
      state.mode = 'dayIntro';
      state.selectedIndex = 0;
      setTicker(events[0].headline);
      renderScreen();
    }
  }

  function skipIntro(){
    state.dayIndex = 0;
    state.mode = 'dayIntro';
    state.selectedIndex = 0;
    setTicker(events[0].headline);
    renderScreen();
  }

  function startDay(){
    state.mode = 'event';
    state.selectedIndex = 0;
    setTicker(events[state.dayIndex].headline);
    renderScreen();
  }

  async function chooseOption(index){
    if (state.busy || state.mode !== 'event') return;
    const ev = events[state.dayIndex];
    const opt = ev.options[index];
    if (!opt) return;

    state.busy = true;
    state.selectedIndex = index;
    renderScreen();

    if (opt.rewarded){
      state.mode = 'ad';
      state.adText = 'СМОТРИМ РЕКЛАМУ, ЧТОБЫ ОТКРЫТЬ МЯГКИЙ ВАРИАНТ';
      state.adStarted = performance.now();
      state.adDuration = 1300;
      setTicker('Рекламный блок...');
      renderScreen();
      await sleep(1300);
    }

    applyDelta(opt.delta);
    state.currentEmail = {
      subject: opt.email?.subject || ev.day,
      body: opt.email?.body || 'Служебная сводка.'
    };

    showToast(state.currentEmail.subject, state.currentEmail.body);
    setTicker(`${state.currentEmail.subject} — ${state.currentEmail.body.replace(/\n/g, ' ')}`);
    state.mode = 'email';
    state.busy = false;
    renderScreen();
  }

  async function closeEmail(){
    if (state.busy || state.mode !== 'email') return;
    state.busy = true;

    if (state.dayIndex >= events.length - 1){
      state.endingGood = (
        metrics.publicMood >= 58 &&
        metrics.chaos <= 40 &&
        metrics.loyalty >= 35
      );
      state.mode = 'ending';
      setTicker(state.endingGood
        ? 'Страна выдохнула. Вы удержали баланс.'
        : 'Кабинет в хаосе. На улицах и в чатах шум.'
      );
      state.busy = false;
      renderScreen();
      return;
    }

    state.mode = 'ad';
    state.adText = 'МЕЖСТРАНИЧНАЯ РЕКЛАМА';
    state.adStarted = performance.now();
    state.adDuration = 900;
    setTicker('Межстраничная реклама...');
    renderScreen();

    await sleep(900);

    state.dayIndex++;
    state.mode = 'dayIntro';
    setTicker(events[state.dayIndex].headline);
    state.busy = false;
    renderScreen();
  }

  function restartGame(){
    metrics.loyalty = 50;
    metrics.publicMood = 58;
    metrics.chaos = 18;
    state.mode = 'intro';
    state.introIndex = 0;
    state.dayIndex = 0;
    state.selectedIndex = 0;
    state.currentEmail = null;
    state.endingGood = false;
    state.busy = false;
    setTicker('Кабинет перезапущен...');
    renderScreen();
  }

  function updateLoading(step){
    loadingBarEl.style.width = step.p + '%';
    loadingTitleEl.textContent = step.title;
    loadingStoryEl.textContent = step.story;
    loadingSubEl.textContent = step.sub;
  }

  function startLoading(){
    let i = 0;
    updateLoading(loadingSteps[0]);

    loadTimer = setInterval(() => {
      i++;
      if (i < loadingSteps.length){
        updateLoading(loadingSteps[i]);
      } else {
        clearInterval(loadTimer);
        loadingBarEl.style.width = '100%';
        loadingTitleEl.textContent = 'Готово';
        loadingStoryEl.textContent = 'Вы пришли на работу. Все в ваших руках.';
        loadingSubEl.textContent = 'Вход в кабинет открыт';
        setTimeout(() => {
          loadingEl.classList.add('hide');
          state.mode = 'intro';
          state.ticker = 'Вас назначили директором. Нажмите далее.';
          renderScreen();
        }, 500);
      }
    }, 700);
  }

  function tick(){
    const t = performance.now() / 1000;

    room.style.transform =
      `translate(-50%, -50%) translate(${Math.sin(t * 0.28) * 2.8}px, ${Math.cos(t * 0.22) * 2.0}px)`;

    monitor.style.transform =
      `translateX(-50%) translateZ(190px) translate(${Math.sin(t * 0.45) * 1.4}px, ${Math.cos(t * 0.38) * 1.0}px)`;

    if (state.mode === 'ad'){
      const bar = document.getElementById('adProgressBar');
      if (bar){
        const p = clamp(((performance.now() - state.adStarted) / state.adDuration) * 100, 0, 100);
        bar.style.width = p + '%';
      }
    }

    requestAnimationFrame(tick);
  }

  screen.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action], button[data-index]');
    if (!btn) return;

    const action = btn.dataset.action;
    const idx = btn.dataset.index != null ? Number(btn.dataset.index) : null;

    if (action === 'next') nextIntro();
    else if (action === 'skip') skipIntro();
    else if (action === 'startDay') startDay();
    else if (action === 'closeEmail') closeEmail();
    else if (action === 'restart') restartGame();
    else if (idx !== null && !Number.isNaN(idx)){
      state.selectedIndex = idx;
      renderScreen();
      chooseOption(idx);
    }
  });

  window.addEventListener('keydown', (e) => {
    const key = e.key.toLowerCase();
    if (['arrowup','arrowdown','arrowleft','arrowright','w','a','s','d',' ','enter','escape'].includes(key)){
      e.preventDefault();
    }

    if (state.mode === 'intro'){
      if (key === 'enter' || key === ' ' || key === 'arrowright' || key === 'd') nextIntro();
      if (key === 'escape') skipIntro();
      return;
    }

    if (state.mode === 'dayIntro'){
      if (key === 'enter' || key === ' ' || key === 'arrowright' || key === 'd') startDay();
      return;
    }

    if (state.mode === 'event'){
      const len = events[state.dayIndex].options.length;
      if (key === 'arrowdown' || key === 's' || key === 'arrowright' || key === 'd'){
        state.selectedIndex = (state.selectedIndex + 1) % len;
        renderScreen();
      } else if (key === 'arrowup' || key === 'w' || key === 'arrowleft' || key === 'a'){
        state.selectedIndex = (state.selectedIndex - 1 + len) % len;
        renderScreen();
      } else if (key === 'enter' || key === ' '){
        chooseOption(state.selectedIndex);
      }
      return;
    }

    if (state.mode === 'email'){
      if (key === 'enter' || key === ' ' || key === 'escape') closeEmail();
      return;
    }

    if (state.mode === 'ending'){
      if (key === 'enter' || key === ' ') restartGame();
    }
  });

  window.addEventListener('resize', () => {
    // всё адаптируется через CSS
  });

  tick();
  startLoading();
  renderScreen();
})();


(() => {
  'use strict';


  const DEFAULT_CONFIG = {
    passcode: '2512',
    recipient: 'YannyHuy',
    hint: 'Ngày đẹp trời, khắp nơi muôn nhà đi chơi chỉ có Huy dành tâm huyết cho những lời chúc',
    sender: 'YannyHuy',
    starMessage:
      'Chúc bạn một mùa Giáng Sinh thật vui vẻ bên bạn bè và gia đình\n\ncảm ơn vì đã làm bạn của Huy, và chúc bạn 1 mùa giáng sinh an lành và mọi ước nguyện đều thành sự thật.'
  };

  const MESSAGES = [
    {
      id: 'star',
      token: '[★]',
      variant: 'is-star',
      badge: 'Star',
      title: 'Star',
      art: [
        '.     ✦     .',
        '\\   \\  |  /   /',
        '---  [ ★ ★ ★ ]  ---',
        '/   /  |  \\   \\',
        '\'     ✦     \''
      ].join('\n'),
      body: DEFAULT_CONFIG.starMessage
    },
    {
      id: 'orn1',
      token: '(❄)',
      variant: 'is-cyan',
      badge: 'snow',
      title: 'tuyến rơi r kìa',
      art: [
        '*   \\  |  /   *',
        '\\  \\ | /  /',
        '--- (  ❄  ) ---',
        '/  / | \\  \\',
        '*   /  |  \\   *'
      ].join('\n'),
      body: 'bạn là một phiên bản độc nhất và đáng quý trên thế giới này. Chúc bạn luôn tự tin tỏa sáng trên con đường của riêng mình.'
    },
    {
      id: 'orn2',
      token: '<✦>',
      variant: 'is-star',
      badge: 'star',
      title: 'Ngôi sao tỏa sáng',
      art: [
        '.-------.',
        '/  ✦   ✦  \\',
        '|   (   )   |',
        '\\   \\_/   /',
        '\'-------\''
      ].join('\n'),
      body: 'chúc cho con đường bạn chọn luôn sáng lạng và tuyệt vời, dẫn lối đến thành công'
    },
    {
      id: 'orn3',
      token: '{♫}',
      variant: 'is-violet',
      badge: 'song',
      title: 'nhạc mùa giáng sinh',
      art: [
        '  ♫       ♪   ♬  ',
        ' /|      /|  /|  ',
        '/ |     / | / |  ',
        '● |    ●  |●  |  ',
        '  ●       ●      '
      ].join('\n'),
      body: 'Hãy thử bật nút Âm Thanh ở góc trên nhá! Chúc cho những ngày christmassss của bạn luôn ngân vang những giai điệu vui tươi, nhẹ nhàng và không âu lo.'
    },
    {
      id: 'orn4',
      token: '[♥]',
      variant: 'is-rose',
      badge: 'iu iu',
      title: 'iu iu',
      art: [
        '.:::.   .:::.',
        ':::::::.:::::::',
        ':::::::::::::::',
        '\':::::::::::\'',
        '\':::::::\'',
        '\':::\''
      ].join('\n'),
      body: 'Gửi đến bạn thật nhiều yêu thương và sự CHÂN THÀNH từ YannyHuy. Cảm ơn vì sự hiện diện của bạn đã khiến Yanny trở nên vui hơn rất nhiều.'
    },
    {
      id: 'orn5',
      token: '(♦)',
      variant: 'is-cyan',
      badge: 'ngọc quý',
      title: 'Viên Ngọc QUÝ của Huy',
      art: [
        '.-----.',
        '.\'  / \\  \'.',
        '/___/___\\___\\',
        '\\   \\   /   /',
        '\'.  \\ /  .\'',
        '\'-----\''
      ].join('\n'),
      body: 'Mỗi kỷ niệm đẹp vừa đều giống như một viên pha lê nhỏ treo trên cành thông này. Đều rất đẹp và đáng nhớ đối với Huy, mong cho Bạn luôn vui tươi và hồn nhiên(đừng vô tư quá giống Huy)'
    },
    {
      id: 'orn6',
      token: '[❖]',
      variant: 'is-violet',
      badge: 'góc tự thưởng',
      title: 'Tự Thưởng',
      art: [
        '( (  )   ',
        ') )    ',
        '.________. ',
        '|  COCOA |]',
        '|________| ',
        '\\__________/'
      ].join('\n'),
      body: 'Giáng Sinh là dịp để sống chậm lại một chút. Tự thưởng cho bản thân một ly ca cao nóng, Hoặc đi chơi chung vs Huy sẽ làm cho không khí giáng sinh thêm vui.'
    },
    {
      id: 'orn7',
      token: '(☀)',
      variant: 'is-star',
      badge: 'sưởi ấm',
      title: 'Lò Sưởi Mùa Đông',
      art: [
        '\\   |   /',
        '.--(  ☀  )--.',
        '/   |   \\',
        '~ ~ ~ ~ ~ ~ ~ ~'
      ].join('\n'),
      body: 'Chúc bạn thật nhiều sức khỏe và năng lượng tích cực. Ngay cả giữa tháng 12 lạnh, nụ cười của bạn vẫn luôn ấm áp trong tim Huy.'
    },
    {
      id: 'orn8',
      token: '<✧>',
      variant: 'is-cyan',
      badge: 'Wish',
      title: 'Sao Băng',
      art: [
        '                 ★         ',
        '             . \'           ',
        '         . \'               ',
        '     . \'   Make a wish...  ',
        ' . \'                       '
      ].join('\n'),
      body: 'Nếu có một điều ước đêm Noel, đừng quên ước cho chính mình đẹp trai giống Yanny. Bạn xứng đáng với mọi điều tốt đẹp nhất:))).'
    },
    {
      id: 'orn9',
      token: '{♪}',
      variant: 'is-rose',
      badge: 'my phone is ringing',
      title: 'Tiếng Chuông Gõ Đầu',
      art: [
        '.---.',
        '/  o  \\',
        '|       |',
        '/_________\\',
        '( )'
      ].join('\n'),
      body: 'Leng keng! Tiếng chuông báo hiệu những muộn phiền của bạn đã đến lúc khép lại. Chúc bạn đón noel nhẹ nhõm, hạnh phúc và đầy ắp bất ngờ.'
    },
    {
      id: 'orn10',
      token: '[✿]',
      variant: 'is-rose',
      badge: 'flowers',
      title: 'Hoa đẹp chx kìa',
      art: [
        '_ _',
        '_( ✿ )_',
        '(_  |  _)',
        '|',
        '\\ | /'
      ].join('\n'),
      body: 'Bạn đã kiên cường vượt qua nhiều thử thách hơn bạn nghĩ đấy. Hãy tự hào về hành trình của mình và nhớ đừng khinh thường 1 bông hoa chx nở'
    },
    {
      id: 'orn11',
      token: '(❆)',
      variant: 'is-cyan',
      badge: 'null???',
      title: 'null... i dun know what i wanna say',
      art: [
        '_______',
        '/   ❆   \\',
        '|  *   *  |',
        '\\_______/',
        '|_____|'
      ].join('\n'),
      body: 'Có những phép màu không nằm trong hộp quà bọc giấy bóng, mà nằm ở việc có người nhớ đến bạn và dành thời gian gửi gắm những dòng chữ này, không ai khác ngoài YannyHuy.'
    },
    {
      id: 'gift1',
      token: '[♦]',
      variant: 'is-star',
      badge: 'gift',
      title: 'Hộp Quà to bự',
      art: [
        '.---\\_/---.',
        '|    |    |',
        '|----+----|',
        '|    |    |',
        '\'---------\''
      ].join('\n'),
      body: 'Mở hộp quà đầu tiên: Bên trong là những lá thư Huy tự tay viết(mặc dù có dùng ai tại low EQ). Chúc mỗi sáng thức dậy của bạn đều mỉm cười và nhớ đến tui!'
    },
    {
      id: 'gift2',
      token: '[♥]',
      variant: 'is-rose',
      badge: 'gift 2',
      title: 'Hộp Quà nho nhỏ',
      art: [
        '.---\\_/---.',
        '|  ♥   ♥  |',
        '|----+----|',
        '|_________|'
      ].join('\n'),
      body: 'Mở hộp quà thứ hai: Một lời cảm ơn CHÂN THÀNH vì đã luôn dành thời gian cho Huy, mặc dù Huy bt Huy rất phiền nhưng mà thật đáng quý vì có ng chịu đc:)))'
    },
    {
      id: 'gift3',
      token: '[✦]',
      variant: 'is-cyan',
      badge: 'secret gift',
      title: 'ĐẶT BIỆT',
      art: [
        '+-------------------+',
        '|  ★ secret gift ★  |',
        '|   rủ Huy đi chơi   |',
        '|không baoh bị từ chối|',
        '+-------------------+'
      ].join('\n'),
      body: 'Chúc mừng bạn mở được hộp quà bí mật! Đây là tấm vé để mời Huy đi chơi không bao h bị từ chối(tại vì ko ai rủ đi cả nên Huy ko từ chối)'
    }
  ];

  const TREE_BLUEPRINT = [
    '·',
    '\\  |  /',
    '-- {{star}} --',
    '/  |  \\',
    '^',
    '/^\\',
    '/*~*\\',
    '/ {{orn1}} \\',
    '/~ * ~ * ~\\',
    '/ {{orn2}} * {{orn3}} \\',
    '/~ * ~ ^ ~ * ~\\',
    '/_______________\\',
    '/ * ~ * ~ * \\',
    '/ {{orn4}} ~ ^ ~ {{orn5}} \\',
    '/ ~ * ^ ~ * ~ ^ * ~ \\',
    '/ * ~ {{orn6}} ~ ^ ~ {{orn7}} ~ * \\',
    '/ ~ ^ * ~ ^ * ~ ^ * ~ ^ * ~ \\',
    '/_____________________________\\',
    '/ ~ * ~ ^ * ~ * ~ ^ * ~ \\',
    '/ * ~ {{orn8}} ~ ^ * ^ ~ {{orn9}} ~ * \\',
    '/ ~ ^ * ~ * ^ ~ ^ * ~ * ^ ~ * ~ \\',
    '/ * ~ ^ {{orn10}} * ~ ^ * ^ ~ * {{orn11}} ^ ~ * \\',
    '/ ~ * ^ ~ * ^ ~ * ~ ^ ~ * ~ * ^ ~ * ^ ~ \\',
    '/___________________________________________\\',
    '|   |',
    '|___|',
    '.--\\_/--.   .--\\_/--.   .--\\_/--.',
    '|  {{gift1}}  |   |  {{gift2}}  |   |  {{gift3}}  |',
    '|_______|   |_______|   |_______|',
    '~*~._.~*~._.~*~._.~*~._.~*~._.~*~._.~*~._.~*~'
  ];


  const STORAGE_KEY_READ = 'winter_cypher_read_v1';
  const STORAGE_KEY_WISHES = 'winter_cypher_wishes_v1';

  let config = loadConfig();
  let digits = [0, 0, 0, 0];
  let activeDial = 0;
  let attempts = [];
  let isUnlocked = false;
  let readIds = new Set(loadJsonStorage(STORAGE_KEY_READ, []));
  let userWishes = loadJsonStorage(STORAGE_KEY_WISHES, []);
  let currentModalIndex = 0;
  let typewriterTimer = null;

  const THEMES = [
    { id: 'aurora', label: 'Bắc Cực' },
    { id: 'fireside', label: 'Lò Sưởi' },
    { id: 'dawn', label: 'Pha Lê' }
  ];
  let themeIndex = 0;


  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.enabled = false;
      this.musicTimer = null;
      this.noteStep = 0;
      
      this.melody = [
        392.0, 523.25, 523.25, 587.33, 523.25, 493.88, 440.0, 440.0,
        440.0, 587.33, 587.33, 659.25, 587.33, 523.25, 493.88, 392.0,
        392.0, 659.25, 659.25, 698.46, 659.25, 587.33, 523.25, 440.0,
        392.0, 392.0, 440.0, 587.33, 493.88, 523.25, 0, 0
      ];
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    }

    playTone(freq, duration = 0.25, type = 'sine', volume = 0.06, delay = 0) {
      if (!this.enabled || !freq) return;
      this.ensureContext();
      if (!this.ctx) return;

      const now = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    }

    playTick() {
      this.playTone(760, 0.045, 'triangle', 0.045);
    }

    playMiss(warmthRatio) {
      const base = 240 + warmthRatio * 180;
      this.playTone(base, 0.16, 'triangle', 0.05, 0);
      this.playTone(base * 0.85, 0.22, 'sine', 0.04, 0.09);
    }

    playUnlockFanfare() {
      const notes = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.51];
      notes.forEach((n, idx) => {
        this.playTone(n, 0.55, 'sine', 0.075, idx * 0.075);
      });
    }

    playChime(index = 0) {
      const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
      const f1 = scale[index % scale.length];
      const f2 = scale[(index + 2) % scale.length];
      this.playTone(f1, 0.45, 'sine', 0.06, 0);
      this.playTone(f2, 0.55, 'triangle', 0.045, 0.08);
    }

    toggle() {
      this.enabled = !this.enabled;
      if (this.enabled) {
        this.ensureContext();
        this.startMusicBox();
      } else {
        this.stopMusicBox();
      }
      return this.enabled;
    }

    startMusicBox() {
      this.stopMusicBox();
      if (!this.enabled) return;
      this.musicTimer = setInterval(() => {
        if (!this.enabled) return;
        const freq = this.melody[this.noteStep % this.melody.length];
        if (freq > 0) {
          this.playTone(freq, 0.55, 'sine', 0.032, 0);
        }
        this.noteStep++;
      }, 420);
    }

    stopMusicBox() {
      if (this.musicTimer) {
        clearInterval(this.musicTimer);
        this.musicTimer = null;
      }
    }
  }

  const audio = new SoundEngine();


  const dom = {
    body: document.body,
    lockScreen: document.getElementById('lock-screen'),
    cryptexCard: document.querySelector('.cryptex-card'),
    lockGreeting: document.getElementById('lock-greeting'),
    hudRecipient: document.getElementById('hud-recipient-label'),
    dialSlots: Array.from(document.querySelectorAll('.dial-slot')),
    warmthPercent: document.getElementById('warmth-percent'),
    warmthBar: document.getElementById('warmth-bar'),
    resonanceFeedback: document.getElementById('resonance-feedback'),
    guessHistory: document.getElementById('guess-history'),
    unlockBtn: document.getElementById('unlock-btn'),
    keyButtons: Array.from(document.querySelectorAll('.key-btn[data-key]')),
    keyClear: document.getElementById('key-clear'),
    keyHint: document.getElementById('key-hint'),
    hintDrawer: document.getElementById('hint-drawer'),
    hintText: document.getElementById('hint-text'),

    treeStage: document.getElementById('tree-stage'),
    treeViewport: document.getElementById('tree-viewport'),
    treeFrame: document.getElementById('ascii-tree-frame'),
    treeLantern: document.getElementById('tree-lantern-glow'),
    asciiTree: document.getElementById('ascii-tree'),
    stageKicker: document.getElementById('stage-kicker'),
    progressText: document.getElementById('progress-text'),

    openNextBtn: document.getElementById('open-next-unread'),
    igniteBtn: document.getElementById('ignite-tree-btn'),
    relockBtn: document.getElementById('relock-btn'),
    wishForm: document.getElementById('wish-form'),
    wishInput: document.getElementById('wish-input'),

    themeToggle: document.getElementById('theme-toggle'),
    themeLabel: document.getElementById('theme-label'),
    soundToggle: document.getElementById('sound-toggle'),
    soundLabel: document.getElementById('sound-label'),
    studioToggle: document.getElementById('studio-toggle'),

    messageModal: document.getElementById('message-modal'),
    modalClose: document.getElementById('modal-close'),
    modalBadge: document.getElementById('modal-badge'),
    modalGlyph: document.getElementById('modal-glyph'),
    modalAsciiArt: document.getElementById('modal-ascii-art'),
    modalTitle: document.getElementById('modal-title'),
    modalBody: document.getElementById('modal-body'),
    modalSignature: document.getElementById('modal-signature'),
    modalPrev: document.getElementById('modal-prev'),
    modalNext: document.getElementById('modal-next'),

    studioModal: document.getElementById('studio-modal'),
    studioClose: document.getElementById('studio-close'),
    studioForm: document.getElementById('studio-form'),
    cfgPasscode: document.getElementById('cfg-passcode'),
    cfgRecipient: document.getElementById('cfg-recipient'),
    cfgHint: document.getElementById('cfg-hint'),
    cfgStarMsg: document.getElementById('cfg-star-msg'),
    cfgSender: document.getElementById('cfg-sender'),
    studioReset: document.getElementById('studio-reset'),
    studioStatus: document.getElementById('studio-status')
  };

  function loadJsonStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJsonStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
    }
  }

  function encodeConfigHash(cfg) {
    const json = JSON.stringify(cfg);
    const bytes = new TextEncoder().encode(json);
    let bin = '';
    bytes.forEach((b) => {
      bin += String.fromCharCode(b);
    });
    return '#gift=' + encodeURIComponent(btoa(bin));
  }

  function decodeConfigHash(hash) {
    if (!hash || !hash.startsWith('#gift=')) return null;
    try {
      const b64 = decodeURIComponent(hash.slice(6));
      const bin = atob(b64);
      const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
      const parsed = JSON.parse(new TextDecoder().decode(bytes));
      if (parsed && /^\d{4}$/.test(parsed.passcode)) {
        return { ...DEFAULT_CONFIG, ...parsed };
      }
    } catch {
      return null;
    }
    return null;
  }

  function loadConfig() {
    const fromHash = decodeConfigHash(window.location.hash);
    return fromHash || { ...DEFAULT_CONFIG };
  }

  function applyConfigToUI() {
    MESSAGES[0].body = config.starMessage;
    dom.hintText.textContent = `“${config.hint}”`;
    dom.hudRecipient.textContent = `WINTER CYPHER // GỬI ${config.recipient.toUpperCase()}`;
    dom.stageKicker.textContent = `PHONG ẤN ĐÃ MỞ • DÀNH RIÊNG CHO ${config.recipient.toUpperCase()}`;
    dom.lockGreeting.textContent = `Một cây thông chứa đầy lời nhắn bí mật dành riêng cho ${config.recipient} đang ngủ yên sau lớp băng. Hãy đoán đúng mật mã 4 chữ số để thắp sáng nó.`;
  }


  function initDials() {
    dom.dialSlots.forEach((slot, idx) => {
      const drum = slot.querySelector('.dial-drum');
      drum.innerHTML = '';
      for (let n = 0; n <= 9; n++) {
        const d = document.createElement('div');
        d.className = 'dial-digit';
        d.textContent = String(n);
        drum.appendChild(d);
      }

      const upBtn = slot.querySelector('.dial-arrow.up');
      const downBtn = slot.querySelector('.dial-arrow.down');
      const win = slot.querySelector('.dial-window');

      upBtn.addEventListener('click', () => stepDial(idx, 1));
      downBtn.addEventListener('click', () => stepDial(idx, -1));

      win.addEventListener('click', () => setActiveDial(idx));
      win.addEventListener('focus', () => setActiveDial(idx));
      win.addEventListener('wheel', (e) => {
        e.preventDefault();
        stepDial(idx, e.deltaY < 0 ? 1 : -1);
      }, { passive: false });
    });

    setActiveDial(0);
    renderDials();
  }

  function setActiveDial(idx) {
    activeDial = (idx + 4) % 4;
    dom.dialSlots.forEach((slot, i) => {
      slot.classList.toggle('is-active', i === activeDial);
    });
  }

  function setDialValue(idx, val) {
    digits[idx] = ((val % 10) + 10) % 10;
    audio.playTick();
    renderDials();
  }

  function stepDial(idx, delta) {
    setActiveDial(idx);
    setDialValue(idx, digits[idx] + delta);
  }

  function renderDials() {
    const digitHeight = dom.dialSlots[0]?.querySelector('.dial-window')?.clientHeight || 76;
    dom.dialSlots.forEach((slot, idx) => {
      const drum = slot.querySelector('.dial-drum');
      const win = slot.querySelector('.dial-window');
      drum.style.transform = `translateY(${-digits[idx] * digitHeight}px)`;
      win.setAttribute('aria-valuenow', String(digits[idx]));
    });
  }

  function evaluateGuess(guessStr, targetStr) {
    const states = ['cold', 'cold', 'cold', 'cold'];
    const targetUsed = [false, false, false, false];
    let exactCount = 0;
    let nearCount = 0;

    // Pass 1: exact matches
    for (let i = 0; i < 4; i++) {
      if (guessStr[i] === targetStr[i]) {
        states[i] = 'exact';
        targetUsed[i] = true;
        exactCount++;
      }
    }

    for (let i = 0; i < 4; i++) {
      if (states[i] === 'exact') continue;
      for (let j = 0; j < 4; j++) {
        if (!targetUsed[j] && guessStr[i] === targetStr[j]) {
          states[i] = 'near';
          targetUsed[j] = true;
          nearCount++;
          break;
        }
      }
    }

    const warmth = Math.round(((exactCount * 2 + nearCount) / 8) * 100);
    return { states, exactCount, nearCount, warmth };
  }

  function submitPasscodeGuess() {
    if (isUnlocked) return;
    const guessStr = digits.join('');
    const targetStr = config.passcode;
    const result = evaluateGuess(guessStr, targetStr);

    dom.dialSlots.forEach((slot, i) => {
      slot.classList.remove('state-exact', 'state-near', 'state-cold');
      slot.classList.add(`state-${result.states[i]}`);
      const statusEl = slot.querySelector('.dial-status');
      statusEl.textContent =
        result.states[i] === 'exact' ? '★' : result.states[i] === 'near' ? '❄' : '·';
    });

    if (guessStr === targetStr) {
      dom.warmthPercent.textContent = '100% — KHỚP MẬT MÃ!';
      dom.warmthBar.style.width = '100%';
      dom.resonanceFeedback.innerHTML = '<strong>Tuyệt vời!</strong> Phong ấn đang tan chảy...';
      triggerUnlockSequence();
      return;
    }

    audio.playMiss(result.warmth / 100);
    dom.cryptexCard.classList.remove('is-shaking');
    void dom.cryptexCard.offsetWidth;
    dom.cryptexCard.classList.add('is-shaking');

    dom.warmthPercent.textContent = `${result.warmth}% Ấm áp`;
    dom.warmthBar.style.width = `${Math.max(8, result.warmth)}%`;

    if (result.exactCount === 0 && result.nearCount === 0) {
      dom.resonanceFeedback.textContent =
        'Lạnh buốt! Chưa có chữ số nào trùng khớp. Nhấn nút "?" để xem gợi ý nhé.';
    } else {
      dom.resonanceFeedback.innerHTML = `Có <strong>${result.exactCount}</strong> số đúng vị trí (★) và <strong>${result.nearCount}</strong> số đúng nhưng sai chỗ (❄).`;
    }

    attempts.unshift({ guessStr, states: result.states });
    if (attempts.length > 6) attempts.pop();
    renderGuessHistory();
  }

  function renderGuessHistory() {
    dom.guessHistory.innerHTML = '';
    attempts.forEach((item) => {
      const chip = document.createElement('span');
      chip.className = 'history-chip';
      item.guessStr.split('').forEach((ch, idx) => {
        const s = document.createElement('span');
        s.textContent = ch;
        s.className = `chip-${item.states[idx]}`;
        chip.appendChild(s);
      });
      dom.guessHistory.appendChild(chip);
    });
  }

  function triggerUnlockSequence() {
    isUnlocked = true;
    audio.playUnlockFanfare();

    const rect = dom.cryptexCard.getBoundingClientRect();
    fx.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 72);

    dom.lockScreen.classList.add('is-unlocking');
    setTimeout(() => {
      dom.lockScreen.hidden = true;
      dom.body.classList.remove('is-locked');
      dom.treeStage.hidden = false;
      window.scrollTo(0, 0);
      requestAnimationFrame(() => {
        dom.treeStage.classList.add('is-visible');
        buildAsciiTree();
        materializeTree();
      });
    }, 680);
  }

  function relockExperience() {
    isUnlocked = false;
    digits = [0, 0, 0, 0];
    attempts = [];
    renderDials();
    renderGuessHistory();
    dom.dialSlots.forEach((slot) => {
      slot.classList.remove('state-exact', 'state-near', 'state-cold');
      slot.querySelector('.dial-status').textContent = '·';
    });
    dom.warmthPercent.textContent = 'Chờ thử mã...';
    dom.warmthBar.style.width = '0%';
    dom.resonanceFeedback.innerHTML =
      'Nhập hoặc xoay 4 số rồi nhấn <strong>Mở Phong Ấn</strong>. Hệ thống sẽ báo độ ấm từng số để bạn đoán ra!';

    dom.treeStage.classList.remove('is-visible');
    setTimeout(() => {
      dom.treeStage.hidden = true;
      dom.body.classList.add('is-locked');
      dom.lockScreen.hidden = false;
      dom.lockScreen.classList.remove('is-unlocking');
      setActiveDial(0);
    }, 350);
  }

  function getAllMessages() {
    return [...MESSAGES, ...userWishes];
  }

  function updateProgressUI() {
    const all = getAllMessages();
    const openedCount = all.filter((m) => readIds.has(m.id)).length;
    dom.progressText.textContent = `${openedCount} / ${all.length} thông điệp`;
  }

  function classifyChar(ch, rowIndex) {
    if (rowIndex <= 3) return 'ch-star-ray';
    if (rowIndex === 24 || rowIndex === 25) return 'ch-trunk';
    if (rowIndex >= 26 && rowIndex <= 28) return 'ch-gift-art';
    if (rowIndex === 29) return 'ch-snow';
    if (ch === '/' || ch === '\\' || ch === '_') return 'ch-edge';
    if (ch === '*' || ch === '~') return 'ch-garland';
    return 'ch-pine';
  }

  function buildAsciiTree() {
    dom.asciiTree.innerHTML = '';
    const msgMap = new Map(MESSAGES.map((m) => [m.id, m]));

    TREE_BLUEPRINT.forEach((line, rowIndex) => {
      const rowEl = document.createElement('span');
      rowEl.className = 'ascii-row';
      rowEl.dataset.row = String(rowIndex);

      const parts = line.split(/(\{\{[a-z0-9]+\}\})/gi);
      parts.forEach((part) => {
        const match = part.match(/^\{\{([a-z0-9]+)\}\}$/i);
        if (match) {
          const msgId = match[1];
          const msg = msgMap.get(msgId);
          if (msg) {
            rowEl.appendChild(createOrnamentElement(msg, rowIndex));
            return;
          }
        }

        for (const ch of part) {
          const span = document.createElement('span');
          span.className = `ch ${classifyChar(ch, rowIndex)}`;
          span.dataset.target = ch;
          span.textContent = ch;
          rowEl.appendChild(span);
        }
      });

      dom.asciiTree.appendChild(rowEl);
    });


    if (userWishes.length > 0) {
      const wishesRow = document.createElement('div');
      wishesRow.className = 'ascii-row user-wishes-row is-materialized';
      userWishes.forEach((wish) => {
        wishesRow.appendChild(createOrnamentElement(wish, 30));
      });
      dom.asciiTree.appendChild(wishesRow);
    }

    updateProgressUI();
  }

  function createOrnamentElement(msg, seed) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `ornament-btn ${msg.variant || ''}`;
    if (readIds.has(msg.id)) btn.classList.add('is-read');
    btn.dataset.id = msg.id;
    btn.dataset.tooltip = `${msg.title} • Nhấp để đọc`;
    btn.style.setProperty('--orn-delay', `${((seed * 0.37) % 2.4).toFixed(2)}s`);
    btn.textContent = msg.token;

    btn.addEventListener('click', (e) => {
      openMessageById(msg.id, e.currentTarget);
    });
    return btn;
  }

  function materializeTree() {
    const rows = Array.from(dom.asciiTree.querySelectorAll('.ascii-row'));
    const cipherPool = '#@%*+~^&';
    const total = rows.length;


    rows.forEach((row, idx) => {
      const reverseDelay = (total - 1 - idx) * 32;
      const spans = Array.from(row.querySelectorAll('.ch'));

      setTimeout(() => {
        row.classList.add('is-materialized');
        spans.forEach((sp) => {
          const orig = sp.dataset.target;
          if (orig === ' ') return;
          let steps = 0;
          const maxSteps = 4 + Math.floor(Math.random() * 4);
          const timer = setInterval(() => {
            if (steps >= maxSteps) {
              sp.textContent = orig;
              clearInterval(timer);
            } else {
              sp.textContent = cipherPool[Math.floor(Math.random() * cipherPool.length)];
              steps++;
            }
          }, 38);
        });
      }, reverseDelay);
    });
  }

  function startTreeTwinkleLoop() {
    setInterval(() => {
      if (!isUnlocked) return;
      const candidates = dom.asciiTree.querySelectorAll('.ch-garland, .ch-star-ray');
      if (candidates.length === 0) return;
      for (let i = 0; i < 4; i++) {
        const el = candidates[Math.floor(Math.random() * candidates.length)];
        el.classList.add('is-twinkling');
        setTimeout(() => el.classList.remove('is-twinkling'), 550);
      }
    }, 320);
  }

  function initTreeLanternAndParallax() {
    dom.treeViewport.addEventListener('mousemove', (e) => {
      const rect = dom.treeViewport.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;

      dom.treeFrame.style.transform = `rotateY(${relX * 7}deg) rotateX(${-relY * 5}deg)`;
      dom.treeLantern.style.left = `${e.clientX - rect.left}px`;
      dom.treeLantern.style.top = `${e.clientY - rect.top}px`;

      // Subtle localized warmth glow on nearby pine chars
      const target = e.target;
      if (target && target.classList && target.classList.contains('ch')) {
        target.classList.add('is-warmed');
        setTimeout(() => target.classList.remove('is-warmed'), 480);
      }
    });

    dom.treeViewport.addEventListener('mouseleave', () => {
      dom.treeFrame.style.transform = 'rotateY(0deg) rotateX(0deg)';
    });
  }


  function openMessageById(id, sourceEl = null) {
    const all = getAllMessages();
    const idx = all.findIndex((m) => m.id === id);
    if (idx === -1) return;

    currentModalIndex = idx;
    const msg = all[idx];

    const wasNew = !readIds.has(msg.id);
    readIds.add(msg.id);
    saveJsonStorage(STORAGE_KEY_READ, Array.from(readIds));
    updateProgressUI();

    const ornBtn = dom.asciiTree.querySelector(`.ornament-btn[data-id="${msg.id}"]`);
    if (ornBtn) ornBtn.classList.add('is-read');

    audio.playChime(idx);

    if (sourceEl) {
      const r = sourceEl.getBoundingClientRect();
      fx.flight(
        r.left + r.width / 2,
        r.top + r.height / 2,
        window.innerWidth / 2,
        window.innerHeight / 2
      );
    }

    dom.modalBadge.textContent = msg.badge;
    dom.modalGlyph.textContent = msg.token;
    dom.modalAsciiArt.textContent = msg.art;
    dom.modalTitle.textContent = msg.title;
    dom.modalSignature.textContent = `— ${msg.author || config.sender}`;

    dom.messageModal.hidden = false;
    runTypewriter(msg.body);

    if (wasNew && all.every((m) => readIds.has(m.id))) {
      setTimeout(() => {
        fx.burst(window.innerWidth * 0.25, window.innerHeight * 0.3, 45);
        fx.burst(window.innerWidth * 0.75, window.innerHeight * 0.3, 45);
      }, 450);
    }
  }

  function runTypewriter(text) {
    if (typewriterTimer) clearInterval(typewriterTimer);
    dom.modalBody.textContent = '';
    let i = 0;
    const step = text.length > 220 ? 3 : 2;
    typewriterTimer = setInterval(() => {
      i += step;
      dom.modalBody.textContent = text.slice(0, i);
      if (i >= text.length) {
        clearInterval(typewriterTimer);
        typewriterTimer = null;
      }
    }, 16);
  }

  function closeMessageModal() {
    if (typewriterTimer) {
      clearInterval(typewriterTimer);
      typewriterTimer = null;
    }
    dom.messageModal.hidden = true;
  }

  function stepModal(delta) {
    const all = getAllMessages();
    currentModalIndex = (currentModalIndex + delta + all.length) % all.length;
    openMessageById(all[currentModalIndex].id);
  }

  function handleAddWish(e) {
    e.preventDefault();
    const text = dom.wishInput.value.trim();
    if (!text) return;

    const wishId = `wish-${Date.now()}`;
    const newWish = {
      id: wishId,
      token: '[★]',
      variant: 'is-user-wish',
      badge: 'ĐIỀU ƯỚC CỦA BẠN',
      title: `Ước Nguyện #${userWishes.length + 1}`,
      author: config.recipient,
      art: [
        '         .  ★  .',
        '       *  \\ | /  *',
        '      --- ( ✦ ) ---',
        '       *  / | \\  *'
      ].join('\n'),
      body: text
    };

    userWishes.push(newWish);
    saveJsonStorage(STORAGE_KEY_WISHES, userWishes);
    dom.wishInput.value = '';

    buildAsciiTree();

    dom.asciiTree.querySelectorAll('.ascii-row').forEach((r) => r.classList.add('is-materialized'));

    const rect = dom.wishForm.getBoundingClientRect();
    fx.flight(rect.left + rect.width / 2, rect.top, window.innerWidth / 2, window.innerHeight * 0.45);
    audio.playUnlockFanfare();
  }

  function igniteWholeTree() {
    audio.playUnlockFanfare();
    const chars = Array.from(dom.asciiTree.querySelectorAll('.ch'));
    chars.forEach((sp, i) => {
      if (sp.dataset.target === ' ') return;
      setTimeout(() => {
        sp.classList.add('is-twinkling');
        setTimeout(() => sp.classList.remove('is-twinkling'), 700);
      }, (i % 45) * 18);
    });

    const rect = dom.treeFrame.getBoundingClientRect();
    fx.burst(rect.left + rect.width * 0.5, rect.top + rect.height * 0.2, 55);
    fx.burst(rect.left + rect.width * 0.25, rect.top + rect.height * 0.55, 35);
    fx.burst(rect.left + rect.width * 0.75, rect.top + rect.height * 0.55, 35);
  }


  function openStudioModal() {
    dom.cfgPasscode.value = config.passcode;
    dom.cfgRecipient.value = config.recipient;
    dom.cfgHint.value = config.hint;
    dom.cfgStarMsg.value = config.starMessage;
    dom.cfgSender.value = config.sender;
    dom.studioStatus.textContent = '';
    dom.studioModal.hidden = false;
  }

  function closeStudioModal() {
    dom.studioModal.hidden = true;
  }

  function handleStudioSave(e) {
    e.preventDefault();
    const code = dom.cfgPasscode.value.trim();
    if (!/^\d{4}$/.test(code)) {
      dom.studioStatus.textContent = 'Mật mã phải gồm đúng 4 chữ số (0-9).';
      return;
    }

    config = {
      passcode: code,
      recipient: dom.cfgRecipient.value.trim() || DEFAULT_CONFIG.recipient,
      hint: dom.cfgHint.value.trim() || DEFAULT_CONFIG.hint,
      starMessage: dom.cfgStarMsg.value.trim() || DEFAULT_CONFIG.starMessage,
      sender: dom.cfgSender.value.trim() || DEFAULT_CONFIG.sender
    };

    applyConfigToUI();
    const hash = encodeConfigHash(config);
    window.history.replaceState(null, '', hash);

    const shareUrl = window.location.href;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(shareUrl)
        .then(() => {
          dom.studioStatus.textContent = '✓ Đã cập nhật và sao chép link tặng vào clipboard!';
        })
        .catch(() => {
          dom.studioStatus.textContent = '✓ Đã cập nhật trên thanh địa chỉ trình duyệt — bạn có thể copy URL để gửi!';
        });
    } else {
      dom.studioStatus.textContent = '✓ Đã cập nhật trên thanh địa chỉ trình duyệt — bạn có thể copy URL để gửi!';
    }
  }

  function handleStudioReset() {
    config = { ...DEFAULT_CONFIG };
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
    applyConfigToUI();
    openStudioModal();
    dom.studioStatus.textContent = 'Đã khôi phục cấu hình mặc định (Mật mã: 2512).';
  }


  class SnowEngine {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.flakes = [];
      this.wind = 0;
      this.targetWind = 0;
      this.resize();
      this.populate();
      window.addEventListener('resize', () => this.resize());
      window.addEventListener('mousemove', (e) => {
        this.targetWind = ((e.clientX / window.innerWidth) - 0.5) * 0.9;
      });
    }

    resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.w = window.innerWidth;
      this.h = window.innerHeight;
      this.canvas.width = this.w * dpr;
      this.canvas.height = this.h * dpr;
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    populate() {
      const count = Math.min(115, Math.floor((window.innerWidth * window.innerHeight) / 11000));
      this.flakes = Array.from({ length: count }, () => this.makeFlake(true));
    }

    makeFlake(randomY = false) {
      const depth = Math.random();
      return {
        x: Math.random() * this.w,
        y: randomY ? Math.random() * this.h : -12,
        r: 1.1 + depth * 2.6,
        speedY: 0.45 + depth * 1.15,
        swayAmp: 0.3 + Math.random() * 0.6,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.25 + depth * 0.6,
        glyph: depth > 0.88 ? '❄' : null
      };
    }

    tick() {
      this.wind += (this.targetWind - this.wind) * 0.03;
      this.ctx.clearRect(0, 0, this.w, this.h);

      for (const f of this.flakes) {
        f.phase += 0.015;
        f.y += f.speedY;
        f.x += Math.sin(f.phase) * f.swayAmp + this.wind;

        if (f.y > this.h + 15) {
          Object.assign(f, this.makeFlake(false));
        }
        if (f.x > this.w + 15) f.x = -10;
        if (f.x < -15) f.x = this.w + 10;

        this.ctx.globalAlpha = f.alpha;
        if (f.glyph) {
          this.ctx.font = '11px JetBrains Mono, monospace';
          this.ctx.fillStyle = '#d8f3ff';
          this.ctx.fillText(f.glyph, f.x, f.y);
        } else {
          this.ctx.beginPath();
          this.ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          this.ctx.fillStyle = '#eaf4ff';
          this.ctx.fill();
        }
      }
      this.ctx.globalAlpha = 1;
    }
  }

  class FxEngine {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.particles = [];
      this.resize();
      window.addEventListener('resize', () => this.resize());
    }

    resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.w = window.innerWidth;
      this.h = window.innerHeight;
      this.canvas.width = this.w * dpr;
      this.canvas.height = this.h * dpr;
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    burst(x, y, count = 40) {
      const palette = ['#ffd479', '#6ee7d8', '#ff8fb1', '#ffffff'];
      const glyphs = ['✦', '★', '*', '·', '❄'];
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1.6 + Math.random() * 5.2;
        this.particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.2,
          life: 1,
          decay: 0.014 + Math.random() * 0.014,
          color: palette[i % palette.length],
          glyph: Math.random() > 0.45 ? glyphs[i % glyphs.length] : null,
          size: 2 + Math.random() * 2.5
        });
      }
    }

    flight(x1, y1, x2, y2) {
      const steps = 14;
      for (let i = 0; i < steps; i++) {
        const t = i / steps;
        const px = x1 + (x2 - x1) * t + (Math.random() - 0.5) * 16;
        const py = y1 + (y2 - y1) * t - Math.sin(t * Math.PI) * 55;
        this.particles.push({
          x: px,
          y: py,
          vx: (Math.random() - 0.5) * 0.8,
          vy: (Math.random() - 0.5) * 0.8,
          life: 0.9 - t * 0.25,
          decay: 0.024,
          color: i % 2 === 0 ? '#ffd479' : '#6ee7d8',
          glyph: '✦',
          size: 3
        });
      }
    }

    tick() {
      this.ctx.clearRect(0, 0, this.w, this.h);
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.04;
        p.life -= p.decay;

        if (p.life <= 0) {
          this.particles.splice(i, 1);
          continue;
        }

        this.ctx.globalAlpha = Math.max(0, p.life);
        this.ctx.fillStyle = p.color;
        if (p.glyph) {
          this.ctx.font = '13px JetBrains Mono, monospace';
          this.ctx.fillText(p.glyph, p.x, p.y);
        } else {
          this.ctx.beginPath();
          this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          this.ctx.fill();
        }
      }
      this.ctx.globalAlpha = 1;
    }
  }

  const snow = new SnowEngine(document.getElementById('snow-canvas'));
  const fx = new FxEngine(document.getElementById('fx-canvas'));

  function animateLoop() {
    snow.tick();
    fx.tick();
    requestAnimationFrame(animateLoop);
  }

  function bindEvents() {
    // Keypad clicks
    dom.keyButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = Number(btn.dataset.key);
        setDialValue(activeDial, val);
        setActiveDial(activeDial + 1);
      });
    });

    dom.keyClear.addEventListener('click', () => {
      digits = [0, 0, 0, 0];
      audio.playTick();
      setActiveDial(0);
      renderDials();
    });

    dom.keyHint.addEventListener('click', () => {
      dom.hintDrawer.hidden = !dom.hintDrawer.hidden;
    });

    dom.unlockBtn.addEventListener('click', submitPasscodeGuess);

    document.addEventListener('keydown', (e) => {
      if (!dom.messageModal.hidden) {
        if (e.key === 'Escape') closeMessageModal();
        if (e.key === 'ArrowRight') stepModal(1);
        if (e.key === 'ArrowLeft') stepModal(-1);
        return;
      }

      if (!dom.studioModal.hidden) {
        if (e.key === 'Escape') closeStudioModal();
        return;
      }

      if (!isUnlocked) {
        if (/^[0-9]$/.test(e.key)) {
          setDialValue(activeDial, Number(e.key));
          setActiveDial(activeDial + 1);
        } else if (e.key === 'ArrowRight') {
          setActiveDial(activeDial + 1);
        } else if (e.key === 'ArrowLeft') {
          setActiveDial(activeDial - 1);
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          stepDial(activeDial, 1);
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          stepDial(activeDial, -1);
        } else if (e.key === 'Backspace') {
          setDialValue(activeDial, 0);
          setActiveDial(activeDial - 1);
        } else if (e.key === 'Enter') {
          submitPasscodeGuess();
        }
      }
    });

    dom.themeToggle.addEventListener('click', () => {
      themeIndex = (themeIndex + 1) % THEMES.length;
      const t = THEMES[themeIndex];
      dom.body.setAttribute('data-theme', t.id);
      dom.themeLabel.textContent = t.label;
      audio.playTick();
    });

    dom.soundToggle.addEventListener('click', () => {
      const on = audio.toggle();
      dom.soundLabel.textContent = on ? 'Âm thanh: Bật' : 'Âm thanh: Tắt';
    });

    dom.openNextBtn.addEventListener('click', () => {
      const all = getAllMessages();
      const nextUnread = all.find((m) => !readIds.has(m.id)) || all[0];
      const el = dom.asciiTree.querySelector(`.ornament-btn[data-id="${nextUnread.id}"]`);
      openMessageById(nextUnread.id, el);
    });

    dom.igniteBtn.addEventListener('click', igniteWholeTree);
    dom.relockBtn.addEventListener('click', relockExperience);
    dom.wishForm.addEventListener('submit', handleAddWish);

    dom.modalClose.addEventListener('click', closeMessageModal);
    dom.modalPrev.addEventListener('click', () => stepModal(-1));
    dom.modalNext.addEventListener('click', () => stepModal(1));
    dom.messageModal.addEventListener('click', (e) => {
      if (e.target === dom.messageModal) closeMessageModal();
    });

    dom.studioToggle.addEventListener('click', openStudioModal);
    dom.studioClose.addEventListener('click', closeStudioModal);
    dom.studioForm.addEventListener('submit', handleStudioSave);
    dom.studioReset.addEventListener('click', handleStudioReset);
    dom.studioModal.addEventListener('click', (e) => {
      if (e.target === dom.studioModal) closeStudioModal();
    });

    window.addEventListener('resize', renderDials);
  }


  applyConfigToUI();
  initDials();
  initTreeLanternAndParallax();
  bindEvents();
  startTreeTwinkleLoop();
  requestAnimationFrame(animateLoop);
})();

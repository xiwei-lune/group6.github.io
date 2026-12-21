document.addEventListener('DOMContentLoaded', () => {
  // 导航滚动
  const navbar = document.getElementById('navbar');
  if (navbar) {
    const handleScroll = () => {
      if (window.scrollY > 60) navbar.classList.add('scrolled');
      else navbar.classList.remove('scrolled');
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
  }

  // 返回顶部
  const backTop = document.getElementById('backTop');
  if (backTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) backTop.classList.add('show');
      else backTop.classList.remove('show');
    });
    backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // ===== 四季粒子 =====
  function renderParticles(container, season) {
    if (!container) return;
    container.innerHTML = '';
    if (season === 'spring') {
      for (let i = 0; i < 24; i++) {
        const el = document.createElement('div');
        el.className = 'petal';
        const size = Math.random() * 10 + 8;
        el.style.width = `${size}px`;
        el.style.height = `${size * 0.7}px`;
        el.style.left = `${Math.random() * 100}%`;
        el.style.animationDuration = `${Math.random() * 8 + 9}s`;
        el.style.animationDelay = `-${Math.random() * 12}s`;
        container.appendChild(el);
      }
    } else if (season === 'summer') {
      for (let i = 0; i < 28; i++) {
        const el = document.createElement('div');
        el.className = 'firefly';
        const size = Math.random() * 8 + 4;
        el.style.width = `${size}px`;
        el.style.height = `${size}px`;
        el.style.left = `${Math.random() * 100}%`;
        el.style.top = `${Math.random() * 100}%`;
        el.style.animationDuration = `${Math.random() * 6 + 6}s`;
        el.style.animationDelay = `-${Math.random() * 10}s`;
        container.appendChild(el);
      }
    } else if (season === 'autumn') {
      for (let i = 0; i < 24; i++) {
        const el = document.createElement('div');
        el.className = 'ginkgo-leaf';
        const size = Math.random() * 10 + 10;
        el.style.width = `${size}px`;
        el.style.height = `${size}px`;
        el.style.left = `${Math.random() * 100}%`;
        el.style.animationDuration = `${Math.random() * 9 + 9}s`;
        el.style.animationDelay = `-${Math.random() * 12}s`;
        container.appendChild(el);
      }
    } else if (season === 'winter') {
      // 密集落雪：远近三层景深，整体又细又小，柔和半透明
      const count = container.classList.contains('quote-particles') ? 70 : 110;
      for (let i = 0; i < count; i++) {
        const el = document.createElement('div');
        el.className = 'snowflake';
        const layer = Math.random();
        const size = layer < .6 ? Math.random() * 1.8 + 1      // 远景：1~2.8px
                   : layer < .9 ? Math.random() * 1.6 + 2.6   // 中景：2.6~4.2px
                   : Math.random() * 1.8 + 4.2;               // 近景：4.2~6px
        const dur  = layer < .6 ? Math.random() * 8 + 16
                   : layer < .9 ? Math.random() * 6 + 11
                   : Math.random() * 4 + 7;
        const op   = layer < .6 ? Math.random() * .3 + .25
                   : layer < .9 ? Math.random() * .3 + .45
                   : Math.random() * .25 + .65;
        el.style.width = `${size}px`;
        el.style.height = `${size}px`;
        el.style.left = `${Math.random() * 100}%`;
        el.style.setProperty('--op', op.toFixed(2));
        el.style.setProperty('--sway', `${(Math.random() * 2 - 1) * 55}px`);
        el.style.setProperty('--drift', `${(Math.random() * 2 - 1) * 80}px`);
        el.style.animationDuration = `${dur}s`;
        el.style.animationDelay = `-${Math.random() * 24}s`;
        container.appendChild(el);
      }
    }
  }

  // 首页轮播
  const heroSlides = document.getElementById('heroSlides');
  if (heroSlides) {
    const slides = heroSlides.querySelectorAll('.hero-slide');
    const subtitles = [
      '春有玉兰 · 夏有荷风 · 秋有银杏 · 冬有白雪',
      '浓荫荷风 · 泛舟听风 · 夏夜蝉鸣',
      '清朗金黄 · 银杏大道 · 香山红叶',
      '红墙白雪 · 铜锅热气 · 胡同烟火'
    ];
    const seasons = ['spring', 'summer', 'autumn', 'winter'];
    const subtitleEl = document.getElementById('heroSubtitle');
    const particlesEl = document.getElementById('particles');
    let current = 0;

    slides[current].classList.add('active');
    renderParticles(particlesEl, seasons[current]);

    setInterval(() => {
      slides[current].classList.remove('active');
      current = (current + 1) % slides.length;
      slides[current].classList.add('active');
      if (subtitleEl) subtitleEl.textContent = subtitles[current];
      renderParticles(particlesEl, seasons[current]);
    }, 6000);
  }

  // 季节页粒子
  const seasonContainer = document.getElementById('particles');
  const bodySeason = document.body.getAttribute('data-season');
  if (seasonContainer && bodySeason && bodySeason !== 'home') {
    renderParticles(seasonContainer, bodySeason);
  }
  // 季节页引言区粒子（飘落动效）
  const quoteParticles = document.getElementById('quoteParticles');
  if (quoteParticles && bodySeason && bodySeason !== 'home') {
    renderParticles(quoteParticles, bodySeason);
  }

  // 滚动渐显
  const revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    revealElements.forEach((el) => revealObserver.observe(el));
  }

  // 数字动画
  const counters = document.querySelectorAll('.counter');
  let countersAnimated = false;
  const animateCounters = () => {
    counters.forEach((counter) => {
      const target = +counter.getAttribute('data-target');
      const duration = 1400;
      const startTime = performance.now();
      const update = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);
        counter.textContent = Math.floor(easeOut * target);
        if (progress < 1) requestAnimationFrame(update);
        else counter.textContent = target;
      };
      requestAnimationFrame(update);
    });
  };
  const statsSection = document.querySelector('.stats-section');
  if (statsSection) {
    const statsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !countersAnimated) {
            countersAnimated = true;
            animateCounters();
            statsObserver.disconnect();
          }
        });
      },
      { threshold: 0.4 }
    );
    statsObserver.observe(statsSection);
  }

  // 搜索跳转 + 清空
  const searchInput = document.getElementById('searchInput');
  const searchBtn = document.getElementById('searchBtn');
  const searchClear = document.getElementById('searchClear');

  const seasonKeywords = {
    spring: ['春', 'spring', '玉兰', '樱花', '海棠', '柳', '纸鸢'],
    summer: ['夏', 'summer', '荷花', '荷风', '泛舟', '蝉鸣', '槐花'],
    autumn: ['秋', 'autumn', '银杏', '红叶', '香山', '钓鱼台'],
    winter: ['冬', 'winter', '雪', '白雪', '铜锅', '冰湖', '糖葫芦']
  };

  function doSearch() {
    const q = (searchInput.value || '').trim().toLowerCase();
    if (!q) { alert('请输入搜索关键词，例如：春、夏、秋、冬、玉兰、银杏'); return; }
    for (const [season, keywords] of Object.entries(seasonKeywords)) {
      if (keywords.some(k => q.includes(k.toLowerCase()))) {
        window.location.href = `${season}.html`;
        return;
      }
    }
    alert('未找到相关季节，请尝试输入「春」「夏」「秋」「冬」或对应风物词。');
  }

  if (searchBtn && searchInput) {
    searchBtn.addEventListener('click', doSearch);
    searchInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') doSearch(); });
    searchInput.addEventListener('input', () => {
      if (searchClear) searchClear.classList.toggle('show', searchInput.value.length > 0);
    });
  }
  if (searchClear && searchInput) {
    searchClear.addEventListener('click', () => {
      searchInput.value = '';
      searchClear.classList.remove('show');
      searchInput.focus();
    });
  }

  // 今日北京氛围
  const todayTitle = document.getElementById('todayTitle');
  const todayDesc = document.getElementById('todayDesc');
  const todayClock = document.getElementById('todayClock');
  const todaySeasonTag = document.getElementById('todaySeasonTag');
  if (todayTitle && todayDesc && todayClock) {
    const now = new Date();
    const hour = now.getHours();
    const month = now.getMonth() + 1;

    let season = 'spring';
    if (month >= 3 && month <= 5) season = 'spring';
    else if (month >= 6 && month <= 8) season = 'summer';
    else if (month >= 9 && month <= 11) season = 'autumn';
    else season = 'winter';

    const seasonNames = { spring: '春', summer: '夏', autumn: '秋', winter: '冬' };
    todaySeasonTag.textContent = `当季 · ${seasonNames[season]}`;

    const tips = {
      spring: {
        morning: { t: '晨光正好，去景山看春色', d: '清晨的景山万春亭，俯瞰紫禁城与初绿树梢，是北京春天最轻的问候。' },
        noon: { t: '午间暖阳，胡同里吃春饼', d: '找一家老四合院小馆，卷一张春饼，把新鲜的春天咬进嘴里。' },
        evening: { t: '傍晚微风，什刹海走一走', d: '银锭桥边柳丝轻拂，春水映着晚霞，是最舒服的散步时刻。' }
      },
      summer: {
        morning: { t: '清晨清凉，北海看荷', d: '趁暑气未起，去北海公园看荷花带露，风过水面自带凉意。' },
        noon: { t: '午后浓荫，故宫避暑', d: '宫墙与老槐树的浓荫，是北京夏日最安静的阴凉。' },
        evening: { t: '夏夜微凉，什刹海泛舟', d: '傍晚租一艘小船，听桨声灯影里的蝉鸣与晚风。' }
      },
      autumn: {
        morning: { t: '秋高气爽，香山看红叶', d: '清晨登香山，红叶漫山，天高云淡，是北京最舒服的季节。' },
        noon: { t: '午间秋阳，钓鱼台银杏', d: '金黄的银杏大道，阳光穿过叶片，整条街都在发光。' },
        evening: { t: '傍晚秋空，奥森散步', d: '秋日长空下，奥森的草色与晚霞，适合慢慢走。' }
      },
      winter: {
        morning: { t: '雪后清晨，故宫拍红墙', d: '若遇雪后初晴，红墙白雪与琉璃瓦，是北京冬天最经典画面。' },
        noon: { t: '午间暖阳，胡同铜锅', d: '铜锅涮肉热气腾腾，麻酱与羊肉，是冬日最踏实的暖意。' },
        evening: { t: '冬夜灯火，前门走走', d: '华灯初上，老城冬夜安静而温暖，适合慢慢逛。' }
      }
    };

    let period = 'morning';
    if (hour >= 11 && hour < 17) period = 'noon';
    else if (hour >= 17 || hour < 6) period = 'evening';

    const tip = tips[season][period];
    todayTitle.textContent = tip.t;
    todayDesc.textContent = tip.d;

    const updateClock = () => {
      const d = new Date();
      const hh = String(d.getHours()).padStart(2, '0');
      const mm = String(d.getMinutes()).padStart(2, '0');
      todayClock.textContent = `${hh}:${mm}`;
    };
    updateClock();
    setInterval(updateClock, 30000);
  }

  // 冷知识轮播：图文严格对应 + 预加载 + 双图淡入淡出 + 立即响应
  const factsCard = document.getElementById('factsCard');
  const factNum = document.getElementById('factNum');
  const factSeasonTag = document.getElementById('factSeasonTag');
  const factText = document.getElementById('factText');
  const factVisualBadge = document.getElementById('factVisualBadge');
  const factImgA = document.getElementById('factImgA');
  const factImgB = document.getElementById('factImgB');
  const factPrev = document.getElementById('factPrev');
  const factNext = document.getElementById('factNext');
  const factDots = document.getElementById('factDots');

  if (factsCard && factText && factPrev && factNext) {
    const facts = [
      {
        num: '01',
        tag: '春 · 樱花',
        badge: '北京 · 春 · 玉渊潭樱花',
        text: '玉渊潭的樱花三月下旬至四月盛开，湖畔如云似雪，是北京春天最盛大的花事之一。',
        img: 'images/cherry-blossom.jpg'
      },
      {
        num: '02',
        tag: '夏 · 荷花',
        badge: '北京 · 夏 · 北海荷风',
        text: '北海与圆明园的荷花六月最盛，荷风送香；傍晚去什刹海泛舟，是北京夏天最惬意的晚风。',
        img: 'images/lotus.jpg'
      },
      {
        num: '03',
        tag: '秋 · 银杏',
        badge: '北京 · 秋 · 钓鱼台银杏',
        text: '钓鱼台银杏大道在十月底铺成金色长廊，香山红叶同时漫山，是北京秋天最浓烈的色彩。',
        img: 'images/ginkgo.jpg'
      },
      {
        num: '04',
        tag: '冬 · 红墙雪',
        badge: '北京 · 冬 · 红墙白雪',
        text: '雪后的故宫，红墙、白雪与琉璃瓦相映，是北京冬天最经典的画面，常常一票难求。',
        img: 'images/redwall-snow.jpg'
      },
      {
        num: '05',
        tag: '春 · 咬春',
        badge: '北京 · 春 · 胡同春饼',
        text: '老北京立春讲究“咬春”，一张荷叶春饼卷上豆芽、韭黄与酱肉，把春天咬进嘴里。',
        img: 'images/spring-pancake.jpg'
      },
      {
        num: '06',
        tag: '冬 · 铜锅',
        badge: '北京 · 冬 · 铜锅涮肉',
        text: '老北京铜锅涮肉，清汤翻滚着鲜羊肉与时令春蔬，麻酱小料一口下去，把整天的寒意都化成暖意。',
        img: 'images/hotpot.jpg'
      }
    ];

    facts.forEach((f) => {
      const pre = new Image();
      pre.src = f.img;
    });

    let factIndex = 0;
    let activeLayer = factImgA;
    let inactiveLayer = factImgB;
    let factTimer = null;

    if (factDots) {
      factDots.innerHTML = '';
      facts.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'facts-dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('aria-label', `第 ${i + 1} 条`);
        dot.addEventListener('click', () => {
          factIndex = i;
          renderFact(true);
          resetFactTimer();
        });
        factDots.appendChild(dot);
      });
    }

    function updateDots() {
      if (!factDots) return;
      const dots = factDots.querySelectorAll('.facts-dot');
      dots.forEach((d, i) => d.classList.toggle('active', i === factIndex));
    }

    function renderFact(immediate = false) {
      const f = facts[factIndex];

      if (factNum) factNum.textContent = f.num;
      if (factSeasonTag) factSeasonTag.textContent = f.tag;
      if (factText) factText.textContent = f.text;
      if (factVisualBadge) factVisualBadge.textContent = f.badge;
      updateDots();

      if (immediate) {
        activeLayer.style.transition = 'none';
        inactiveLayer.style.transition = 'none';
      } else {
        activeLayer.style.transition = '';
        inactiveLayer.style.transition = '';
      }

      inactiveLayer.src = f.img;
      inactiveLayer.alt = f.badge;

      void inactiveLayer.offsetWidth;

      inactiveLayer.classList.add('active');
      activeLayer.classList.remove('active');

      const temp = activeLayer;
      activeLayer = inactiveLayer;
      inactiveLayer = temp;

      if (immediate) {
        requestAnimationFrame(() => {
          activeLayer.style.transition = '';
          inactiveLayer.style.transition = '';
        });
      }
    }

    function nextFact() {
      factIndex = (factIndex + 1) % facts.length;
      renderFact(false);
    }

    function prevFact() {
      factIndex = (factIndex - 1 + facts.length) % facts.length;
      renderFact(false);
    }

    function startFactTimer() {
      stopFactTimer();
      factTimer = setInterval(nextFact, 5500);
    }

    function stopFactTimer() {
      if (factTimer) {
        clearInterval(factTimer);
        factTimer = null;
      }
    }

    function resetFactTimer() {
      startFactTimer();
    }

    factPrev.addEventListener('click', () => {
      prevFact();
      resetFactTimer();
    });

    factNext.addEventListener('click', () => {
      nextFact();
      resetFactTimer();
    });

    factsCard.addEventListener('mouseenter', stopFactTimer);
    factsCard.addEventListener('mouseleave', startFactTimer);

    renderFact(true);
    startFactTimer();
  }

  // 打卡清单本地保存
  const checklist = document.querySelector('.checklist');
  if (checklist) {
    const keyPrefix = checklist.getAttribute('data-checklist') || 'season';
    const boxes = checklist.querySelectorAll('input[type="checkbox"]');
    boxes.forEach((box) => {
      const key = `${keyPrefix}-${box.getAttribute('data-key')}`;
      if (localStorage.getItem(key) === '1') box.checked = true;
      box.addEventListener('change', () => {
        localStorage.setItem(key, box.checked ? '1' : '0');
      });
    });
  }
});
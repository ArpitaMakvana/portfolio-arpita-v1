/* ==========================================================================
   ARPITA MAKVANA'S PORTFOLIO CORE LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initParticles();
  initNavigation();
  initTheme();
  initCommandPalette();
  initMusicPlayer();
  initContactForm();
  initScrollReveals();
  initHeroTypewriter();
  initLightbox();
  initCustomCursor();
  initBackToTop();
  init3DTilt();
  initMagneticButtons();
  initHeroParallax();
  initGSAPEntrance();
  initNavScrambler();
  initNavBlob();
  initScrollVelocity();
  initHeroMesh();
  initLenis();
  initTaglineGSAP();
  initQuoteBlocks();
});

/* ==========================================================================
   PRELOADER
   ========================================================================== */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;
  
  // Wait for resources to load, then fade out
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('fade-out');
    }, 800); // Gives a smooth feel
  });
}

/* ==========================================================================
   CANVAS PARTICLE ENGINE (Interactive background)
   ========================================================================== */
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  let animationFrameId;
  let particlesArray = [];
  
  // Mouse position tracker
  const mouse = {
    x: null,
    y: null,
    radius: 120
  };
  
  // Track parent section resize
  const section = canvas.parentElement;
  
  function resizeCanvas() {
    canvas.width = section.offsetWidth;
    canvas.height = section.offsetHeight;
  }
  
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
  
  // Track mouse
  section.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });
  
  section.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });
  
  // Particle Class
  class Particle {
    constructor(x, y, directionX, directionY, size, color) {
      this.x = x;
      this.y = y;
      this.directionX = directionX;
      this.directionY = directionY;
      this.size = size;
      this.color = color;
    }
    
    // Draw particle
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
      ctx.fillStyle = this.color;
      ctx.fill();
    }
    
    // Update particle behavior
    update() {
      // Bounce off walls
      if (this.x > canvas.width || this.x < 0) {
        this.directionX = -this.directionX;
      }
      if (this.y > canvas.height || this.y < 0) {
        this.directionY = -this.directionY;
      }
      
      // Mouse interaction
      if (mouse.x !== null && mouse.y !== null) {
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < mouse.radius + this.size) {
          if (mouse.x < this.x && this.x < canvas.width - this.size * 10) {
            this.x += 2;
          }
          if (mouse.x > this.x && this.x > this.size * 10) {
            this.x -= 2;
          }
          if (mouse.y < this.y && this.y < canvas.height - this.size * 10) {
            this.y += 2;
          }
          if (mouse.y > this.y && this.y > this.size * 10) {
            this.y -= 2;
          }
        }
      }
      
      // Move particle
      this.x += this.directionX * 0.4;
      this.y += this.directionY * 0.4;
      
      this.draw();
    }
  }
  
  // Initialize particles
  function init() {
    particlesArray = [];
    let numberOfParticles = Math.floor((canvas.width * canvas.height) / 14000);
    if (numberOfParticles > 60) numberOfParticles = 60; // Cap for performance
    
    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    const color = isDark ? 'rgba(208, 122, 95, 0.25)' : 'rgba(200, 100, 70, 0.2)';
    
    for (let i = 0; i < numberOfParticles; i++) {
      let size = (Math.random() * 2) + 1.5;
      let x = (Math.random() * ((canvas.width - size * 2) - (size * 2)) + size * 2);
      let y = (Math.random() * ((canvas.height - size * 2) - (size * 2)) + size * 2);
      let directionX = (Math.random() * 2) - 1;
      let directionY = (Math.random() * 2) - 1;
      
      particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
    }
  }
  
  // Connect particles with lines
  function connect() {
    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    const lineColor = isDark ? 'rgba(223, 213, 198, 0.04)' : 'rgba(13, 15, 14, 0.04)';
    const mouseLineColor = isDark ? 'rgba(208, 122, 95, 0.12)' : 'rgba(200, 100, 70, 0.15)';
    
    for (let a = 0; a < particlesArray.length; a++) {
      for (let b = a; b < particlesArray.length; b++) {
        let dx = particlesArray[a].x - particlesArray[b].x;
        let dy = particlesArray[a].y - particlesArray[b].y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 110) {
          ctx.strokeStyle = lineColor;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
          ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
          ctx.stroke();
        }
      }
      
      // Connect to mouse
      if (mouse.x !== null && mouse.y !== null) {
        let mdx = particlesArray[a].x - mouse.x;
        let mdy = particlesArray[a].y - mouse.y;
        let mDistance = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mDistance < mouse.radius) {
          ctx.strokeStyle = mouseLineColor;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
    }
  }
  
  // Animation Loop
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
      particlesArray[i].update();
    }
    connect();
    animationFrameId = requestAnimationFrame(animate);
  }
  
  // Re-init on theme toggle
  window.addEventListener('themeChanged', () => {
    init();
  });
  
  init();
  animate();
}

/* ==========================================================================
   NAVIGATION & ACTIVE SECTION TRACKING (SCROLLSPY)
   ========================================================================== */
function initNavigation() {
  const sections = document.querySelectorAll('section, footer');
  const navButtons = document.querySelectorAll('.nav-links button');
  const scrollProgressBar = document.getElementById('scroll-progress-bar');
  
  // Mobile Nav DOM Elements
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNavOverlay = document.getElementById('mobile-nav-overlay');
  const mobileNavButtons = document.querySelectorAll('.mobile-nav-links button');
  const header = document.querySelector('header');
  
  // Update scroll bar and scroll spy
  window.addEventListener('scroll', () => {
    // Top scroll indicator
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = winScroll / height * 100;
    if (scrollProgressBar) {
      scrollProgressBar.style.width = scrolled + '%';
    }
    
    // Header scrolled shadow adjust
    if (header) {
      if (window.scrollY > 20) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
    
    // Scroll Spy active sections
    let currentSectionId = '';
    sections.forEach(sec => {
      const sectionTop = sec.offsetTop;
      const sectionHeight = sec.clientHeight;
      // Triggers slightly before the section reaches the top half of viewport
      if (pageYOffset >= (sectionTop - 120)) {
        currentSectionId = sec.getAttribute('id');
      }
    });
    
    navButtons.forEach(btn => {
      btn.classList.remove('active');
      const target = btn.getAttribute('data-target');
      if (target === currentSectionId) {
        btn.classList.add('active');
      }
    });
  });
  
  // Click handling for Nav Links
  const handleNavScroll = (btn) => {
    const targetId = btn.getAttribute('data-target');
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      // Closes mobile menu if open
      if (mobileNavOverlay && mobileNavOverlay.classList.contains('open')) {
        mobileNavOverlay.classList.remove('open');
        if (mobileMenuBtn) mobileMenuBtn.classList.remove('open');
      }
      
      const headerOffset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };
  
  navButtons.forEach(btn => {
    btn.addEventListener('click', () => handleNavScroll(btn));
  });
  
  // Mobile Menu Click
  if (mobileMenuBtn && mobileNavOverlay) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileNavOverlay.classList.toggle('open');
      mobileMenuBtn.classList.toggle('open');
    });
    
    mobileNavButtons.forEach(btn => {
      btn.addEventListener('click', () => handleNavScroll(btn));
    });
  }

  // Profile Card Dropdown Click Toggle
  const profileWrapper = document.querySelector('.nav-profile-wrapper');
  const profileTrigger = document.getElementById('nav-profile-trigger');
  
  if (profileTrigger && profileWrapper) {
    profileTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      profileWrapper.classList.toggle('open');
    });
    
    document.addEventListener('click', (e) => {
      if (!profileWrapper.contains(e.target)) {
        profileWrapper.classList.remove('open');
      }
    });
  }
}

/* ==========================================================================
   THEME MANAGER (Dark / Light)
   ========================================================================== */
function initTheme() {
  const toggleBtn = document.getElementById('theme-toggle');
  
  // Check local storage or match system settings
  const cachedTheme = localStorage.getItem('theme');
  const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  
  if (cachedTheme === 'light' || (!cachedTheme && systemPrefersLight)) {
    setTheme('light');
  } else {
    setTheme('dark');
  }
  
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      if (currentTheme === 'light') {
        setTheme('dark');
      } else {
        setTheme('light');
      }
    });
  }
}

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  
  const toggleBtn = document.getElementById('theme-toggle');
  if (toggleBtn) {
    toggleBtn.innerHTML = theme === 'light' ? '🌙' : '☀️';
  }
  
  // Dispatch custom event for visual updates like particles
  const event = new Event('themeChanged');
  window.dispatchEvent(event);
}

/* ==========================================================================
   COMMAND PALETTE (⌘K MENU)
   ========================================================================== */
function initCommandPalette() {
  const overlay = document.getElementById('cmd-palette');
  const input = document.getElementById('cmd-search-input');
  const resultsList = document.getElementById('cmd-results-list');
  const triggerBtn = document.getElementById('cmd-palette-trigger');
  
  if (!overlay || !input || !resultsList) return;
  
  // Hardcoded actions list
  const actions = [
    { name: 'Go to Home', icon: '🏠', action: 'section', target: 'home' },
    { name: 'Go to Projects', icon: '💻', action: 'section', target: 'projects' },
    { name: 'Go to About Me', icon: '💫', action: 'section', target: 'about' },
    { name: 'Go to Gallery', icon: '🖼️', action: 'section', target: 'gallery' },
    { name: 'Go to Hobbies', icon: '🏸', action: 'section', target: 'hobbies' },
    { name: 'Go to Achievements', icon: '🏆', action: 'section', target: 'achievements' },
    { name: 'Go to Skills', icon: '🛠️', action: 'section', target: 'skills' },
    { name: 'Go to Contact', icon: '📨', action: 'section', target: 'contact' },
    { name: 'Copy Email Address', icon: '📧', action: 'copy', value: 'arpitamakvana2000@gmail.com', msg: 'Email address copied to clipboard!' },
    { name: 'Copy Phone Number', icon: '📞', action: 'copy', value: '+91 9106509855', msg: 'Phone number copied to clipboard!' },
    { name: 'Toggle Light/Dark Theme', icon: '🌗', action: 'theme' },
    { name: 'Download Resume', icon: '📄', action: 'download', target: 'assets/resume.html' }
  ];
  
  let activeIndex = 0;
  let filteredActions = [...actions];
  
  // Open / Close
  function openPalette() {
    overlay.classList.add('open');
    input.value = '';
    filterResults('');
    setTimeout(() => input.focus(), 50);
  }
  
  function closePalette() {
    overlay.classList.remove('open');
  }
  
  if (triggerBtn) {
    triggerBtn.addEventListener('click', openPalette);
  }
  
  // Close on backdrop click
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closePalette();
  });
  
  // Shortcuts listener (⌘K or Ctrl+K)
  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (overlay.classList.contains('open')) {
        closePalette();
      } else {
        openPalette();
      }
    }
    
    // Close on Escape
    if (e.key === 'Escape' && overlay.classList.contains('open')) {
      closePalette();
    }
  });
  
  // Filter search results
  input.addEventListener('input', (e) => {
    filterResults(e.target.value);
  });
  
  function filterResults(query) {
    const cleanQuery = query.toLowerCase().trim();
    filteredActions = actions.filter(act => 
      act.name.toLowerCase().includes(cleanQuery)
    );
    activeIndex = 0;
    renderResults();
  }
  
  function renderResults() {
    resultsList.innerHTML = '';
    
    if (filteredActions.length === 0) {
      resultsList.innerHTML = `<li class="cmd-item" style="color: var(--text-muted); cursor: default;">No options matching your search...</li>`;
      return;
    }
    
    filteredActions.forEach((act, idx) => {
      const li = document.createElement('li');
      li.className = `cmd-item ${idx === activeIndex ? 'active' : ''}`;
      
      let badgeText = 'Go';
      if (act.action === 'copy') badgeText = 'Copy';
      if (act.action === 'theme') badgeText = 'Toggle';
      if (act.action === 'download') badgeText = 'Get';
      
      li.innerHTML = `
        <div class="cmd-item-info">
          <span class="cmd-item-icon">${act.icon}</span>
          <span>${act.name}</span>
        </div>
        <span class="cmd-action-badge">${badgeText}</span>
      `;
      
      li.addEventListener('click', () => {
        executeAction(act);
      });
      
      // Auto-scroll inside list container
      if (idx === activeIndex) {
        li.scrollIntoView({ block: 'nearest' });
      }
      
      resultsList.appendChild(li);
    });
  }
  
  // Keyboard navigation inside list
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      activeIndex = (activeIndex + 1) % filteredActions.length;
      renderResults();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      activeIndex = (activeIndex - 1 + filteredActions.length) % filteredActions.length;
      renderResults();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredActions[activeIndex]) {
        executeAction(filteredActions[activeIndex]);
      }
    }
  });
  
  // Execute actions
  function executeAction(act) {
    closePalette();
    
    if (act.action === 'section') {
      const targetElement = document.getElementById(act.target);
      if (targetElement) {
        const headerOffset = 70;
        const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
        const offsetPosition = elementPosition - headerOffset;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    } else if (act.action === 'copy') {
      navigator.clipboard.writeText(act.value).then(() => {
        showToast(act.msg, 'success');
      });
    } else if (act.action === 'theme') {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      setTheme(currentTheme === 'light' ? 'dark' : 'light');
      showToast('Visual theme toggled!', 'success');
    } else if (act.action === 'download') {
      // Simulate file download opening
      showToast('Opening Resume file...', 'success');
      window.open(act.target, '_blank');
    }
  }
}

/* ==========================================================================
   BOLLYWOOD-INSPIRED ML PLAYLIST & AUDIO PLAYER (10/10 Content)
   ========================================================================== */
function initMusicPlayer() {
  const player = document.getElementById('music-player');
  const playPauseBtn = document.getElementById('play-pause-btn');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  const trackTitle = document.getElementById('track-title');
  const trackSubtitle = document.getElementById('track-subtitle');
  const lyricsText = document.getElementById('lyrics-text');
  
  const progressBar = document.getElementById('player-progress-bar');
  const progressTrack = document.getElementById('player-progress-track');
  const currTimeLabel = document.getElementById('curr-time');
  const totalTimeLabel = document.getElementById('total-time');
  
  if (!player || !playPauseBtn) return;
  
  // Custom Parody Song Database
  const playlist = [
    {
      title: "Train Har Neural Net",
      subtitle: "Parody of 'Kar Har Maidaan Fateh'",
      duration: 120, // 2 minutes
      lyrics: [
        { time: 0, text: "🎵 [Instrumental intro: Heavy keyboard typing beats] 🎵" },
        { time: 5, text: "Woh dataset chhota hai, to kya? Overfitting ka darr hai, to kya?" },
        { time: 12, text: "Clean kar data ko, feature badha, Dropout layers ka jaadu chala!" },
        { time: 19, text: "Epoch chalenge, error ghatega, Validation accuracy bhi badhega!" },
        { time: 26, text: "Loss curve tera niche jayega... loss curve tera niche jayega..." },
        { time: 33, text: "⚡ Train Har Neural Net! Train Har Neural Net! ⚡" },
        { time: 40, text: "⚡ Train Har Neural Net, O bandeya! Train Har Neural Net! ⚡" },
        { time: 48, text: "Multimodal predictions me rangeen nazaare honge," },
        { time: 55, text: "Confusion matrix ke saare confusion mitenge!" },
        { time: 62, text: "F1 score tera aasmaan chhuyega... aasmaan chhuyega..." },
        { time: 69, text: "BiLSTM layers jab ELECTRA ke saath milenge," },
        { time: 76, text: "Attention maps tab neural activations ko chunenge!" },
        { time: 83, text: "⚡ Scopus paper tera print hoga! Scopus paper tera print hoga! ⚡" },
        { time: 91, text: "Train Har Neural Net! Train Har Neural Net!" },
        { time: 98, text: "Train Har Neural Net, O bandeya! Train Har Neural Net!" },
        { time: 106, text: "🎵 [Outro: Gradient descent converging to local minima] 🎵" },
        { time: 120, text: "— Track Concluded —" }
      ]
    },
    {
      title: "Apna Model Train Hoga",
      subtitle: "Parody of 'Apna Time Aayega'",
      duration: 110,
      lyrics: [
        { time: 0, text: "🎵 [Heavy synth beat starts, representing CUDA cores loading] 🎵" },
        { time: 6, text: "Uth ja, tera machine so raha hai kya? GPU limit reach ho raha hai kya?" },
        { time: 12, text: "Tu mehnat kar, PyTorch pipelines chala. Batch size badha, CUDA errors bhaga!" },
        { time: 18, text: "Kismat badalna hai, parameters change kar!" },
        { time: 23, text: "Learning rate scheduler ko rearrange kar!" },
        { time: 28, text: "🔥 Apna Model Train Hoga! 🔥" },
        { time: 32, text: "🔥 Apna Model Train Hoga! 🔥" },
        { time: 36, text: "Han, tu data augment karta ja. Image transforms apply karta ja." },
        { time: 42, text: "CNN kernel weights update hone de, Convergence ka rasta clear hone de!" },
        { time: 48, text: "Apni predictions pe shaq mat karna," },
        { time: 53, text: "Tensorboard reports se tu kabhi mat darrna!" },
        { time: 58, text: "🔥 Apna Model Train Hoga! 🔥" },
        { time: 62, text: "🔥 Apna Model Train Hoga! 🔥" },
        { time: 66, text: "Movie recommendation system ho ya cognitive analytics," },
        { time: 72, text: "Code me likhenge hum hard-core mathematics!" },
        { time: 78, text: "Dwarka ki mitti me seekha hai ladna," },
        { time: 83, text: "Computer engineering me sabse aage badhna!" },
        { time: 88, text: "🔥 Apna Model Train Hoga! 🔥" },
        { time: 92, text: "🔥 Apna Model Train Hoga! 🔥" },
        { time: 98, text: "🎵 [CUDA memory cleared. Execution finished cleanly] 🎵" },
        { time: 110, text: "— Track Concluded —" }
      ]
    },
    {
      title: "Aashayein (ML Version)",
      subtitle: "Parody of 'Aashayein'",
      duration: 115,
      lyrics: [
        { time: 0, text: "🎵 [Melodious acoustic guitar chords fading in] 🎵" },
        { time: 5, text: "Kuchh datasets nayi si, kuchh coding pyari si..." },
        { time: 12, text: "Dilon me neural nets ki ho chalne ki taiyari..." },
        { time: 19, text: "🌟 Aashayein khilein dil ki, ummeedein jagein dil ki... 🌟" },
        { time: 26, text: "🌟 Har model fit ho jaye, accurate prediction ban jaye! 🌟" },
        { time: 33, text: "Tu neural nodes ko behne de. Weight matrices ko set rehne de." },
        { time: 40, text: "NLP semantic vectors ke piche chhupi sachhai ko behne de..." },
        { time: 47, text: "Har feature extraction ka aane de maza," },
        { time: 53, text: "Regression lines ko target data pe aane de zara..." },
        { time: 60, text: "🌟 Aashayein khilein dil ki, ummeedein jagein dil ki... 🌟" },
        { time: 67, text: "🌟 Har output prediction clean ho jaye, real-world systems deployment scene ho jaye! 🌟" },
        { time: 75, text: "Grocery apps me database scalability ho," },
        { time: 82, text: "Gender classification me deep learning purity ho!" },
        { time: 89, text: "Har user click pe recommendation relevant aaye," },
        { time: 96, text: "AI/ML ka yug humare portfolio se jhilmilaye..." },
        { time: 104, text: "🎵 [Soothing violin solo, model validation success] 🎵" },
        { time: 115, text: "— Track Concluded —" }
      ]
    }
  ];
  
  let currentTrackIdx = 0;
  let isPlaying = false;
  let currentTime = 0;
  let timerInterval = null;
  
  let audioCtx = null;
  let synthInterval = null;
  
  function playSynthTune() {
    try {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      
      let noteIndex = 0;
      let chordIndex = 0;
      const trackId = currentTrackIdx;
      
      let intervalSpeed = 250;
      if (trackId === 0) {
        intervalSpeed = 200;
      } else if (trackId === 1) {
        intervalSpeed = 180;
      } else {
        intervalSpeed = 350;
      }
      
      synthInterval = setInterval(() => {
        if (trackId === 0) {
          // Epic Pentatonic Sawtooth Lead
          const melody = [220.00, 261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 659.25];
          const freq = melody[noteIndex % melody.length];
          playOscillator(freq, 'sawtooth', 0.02, 0.2);
          
          if (noteIndex % 4 === 0) {
            const chords = [[110.00, 165.00, 220.00], [130.81, 196.00, 261.63], [196.00, 293.66, 392.00]];
            chords[chordIndex % chords.length].forEach(f => playOscillator(f, 'triangle', 0.03, 0.7));
            chordIndex++;
          }
        } 
        else if (trackId === 1) {
          // Apna Model Train Hoga: Deep square-wave bass & noise hats/snares
          if (noteIndex % 2 === 0) {
            const bass = [55.00, 65.41, 73.42, 82.41];
            const freq = bass[Math.floor(noteIndex / 4) % bass.length];
            playOscillator(freq, 'square', 0.05, 0.15);
          }
          
          if (noteIndex % 4 === 2) {
            playNoiseBurst(0.02, 0.06);
          } else if (noteIndex % 8 === 4) {
            playNoiseBurst(0.04, 0.12);
          }
        } 
        else {
          // Aashayein: Soft, arpeggiated sine-wave arpeggio
          const melody = [261.63, 329.63, 392.00, 523.25, 587.33, 659.25, 783.99];
          const freq = melody[noteIndex % melody.length];
          playOscillator(freq, 'sine', 0.04, 0.4);
          
          if (noteIndex % 8 === 0) {
            const chords = [[130.81, 261.63, 329.63, 392.00], [174.61, 261.63, 349.23, 440.00]];
            chords[chordIndex % chords.length].forEach(f => playOscillator(f, 'triangle', 0.03, 1.2));
            chordIndex++;
          }
        }
        
        noteIndex++;
      }, intervalSpeed);
    } catch (e) {
      console.warn("AudioContext initialization failed:", e);
    }
  }
  
  function playNoiseBurst(volume, duration) {
    if (!audioCtx || audioCtx.state === 'suspended') return;
    
    try {
      const bufferSize = audioCtx.sampleRate * duration;
      const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      
      const noiseNode = audioCtx.createBufferSource();
      noiseNode.buffer = buffer;
      
      const filter = audioCtx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.value = 1200;
      
      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(volume, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
      
      noiseNode.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);
      
      noiseNode.start();
    } catch (err) {
      console.warn("Noise burst playback failed:", err);
    }
  }
  
  function playOscillator(frequency, type, volume, duration) {
    if (!audioCtx || audioCtx.state === 'suspended') return;
    
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, audioCtx.currentTime);
    
    gain.gain.setValueAtTime(volume, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  }
  
  function stopSynthTune() {
    if (synthInterval) {
      clearInterval(synthInterval);
      synthInterval = null;
    }
  }
  
  function speakLyric(text) {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      
      const cleanText = text.replace(/🎵|⚡|🔥|🌟/g, '').replace(/\[.*?\]/g, '').trim();
      if (cleanText === "" || cleanText.startsWith("—")) return;
      
      setTimeout(() => {
        const utterance = new SpeechSynthesisUtterance(cleanText);
        utterance.rate = 1.0;
        utterance.pitch = 1.0;
        
        // Use browser's native default speaker voice to guarantee playback
        window.speechSynthesis.speak(utterance);
      }, 50);
    }
  }

  function loadTrack(idx) {
    const track = playlist[idx];
    trackTitle.textContent = track.title;
    trackSubtitle.textContent = track.subtitle;
    
    // Reset progress
    currentTime = 0;
    updateProgressUI();
    
    // Load initial lyric
    updateLyrics(0);
  }
  
  function updateProgressUI() {
    const track = playlist[currentTrackIdx];
    const progressPercent = (currentTime / track.duration) * 100;
    progressBar.style.width = `${progressPercent}%`;
    
    currTimeLabel.textContent = formatTime(currentTime);
    totalTimeLabel.textContent = formatTime(track.duration);
  }
  
  function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  }
  
  function updateLyrics(time) {
    const track = playlist[currentTrackIdx];
    let activeLyric = track.lyrics[0].text;
    let isExactBeat = false;
    
    for (let i = 0; i < track.lyrics.length; i++) {
      if (time >= track.lyrics[i].time) {
        activeLyric = track.lyrics[i].text;
      }
      if (time === track.lyrics[i].time) {
        isExactBeat = true;
      }
    }
    
    lyricsText.textContent = activeLyric;
    if (isExactBeat && isPlaying) {
      speakLyric(activeLyric);
    }
  }
  
  function playTrack() {
    isPlaying = true;
    player.classList.add('playing');
    playPauseBtn.innerHTML = '⏸️';
    playSynthTune();
    // Speak first lyric immediately on play
    const track = playlist[currentTrackIdx];
    speakLyric(track.lyrics[0].text);
    
    timerInterval = setInterval(() => {
      const track = playlist[currentTrackIdx];
      currentTime++;
      
      if (currentTime > track.duration) {
        nextTrack();
      } else {
        updateProgressUI();
        updateLyrics(currentTime);
      }
    }, 1000);
  }
  
  function pauseTrack() {
    isPlaying = false;
    player.classList.remove('playing');
    playPauseBtn.innerHTML = '▶️';
    clearInterval(timerInterval);
    stopSynthTune();
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }
  
  function nextTrack() {
    pauseTrack();
    currentTrackIdx = (currentTrackIdx + 1) % playlist.length;
    loadTrack(currentTrackIdx);
    playTrack();
  }
  
  function prevTrack() {
    pauseTrack();
    currentTrackIdx = (currentTrackIdx - 1 + playlist.length) % playlist.length;
    loadTrack(currentTrackIdx);
    playTrack();
  }
  
  // Play / Pause event
  playPauseBtn.addEventListener('click', () => {
    if (isPlaying) {
      pauseTrack();
    } else {
      playTrack();
    }
  });
  
  nextBtn.addEventListener('click', nextTrack);
  prevBtn.addEventListener('click', prevTrack);
  
  // Progress Bar click to seek
  progressTrack.addEventListener('click', (e) => {
    const track = playlist[currentTrackIdx];
    const rect = progressTrack.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const percentage = clickX / width;
    
    currentTime = Math.floor(percentage * track.duration);
    updateProgressUI();
    updateLyrics(currentTime);
    
    // If was playing, resume ticking
    if (isPlaying) {
      clearInterval(timerInterval);
      playTrack();
    }
  });
  
  // Initialize first track
  loadTrack(currentTrackIdx);
}

/* ==========================================================================
   CONTACT FORM ACTION & NOTIFICATIONS
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const msgInput = document.getElementById('contact-message');
    
    if (nameInput.value.trim() === '' || emailInput.value.trim() === '' || msgInput.value.trim() === '') {
      showToast('Please fill out all contact fields!', 'error');
      return;
    }
    
    // Simulate submission
    showToast('Transmitting neural package... (Sent!)', 'success');
    
    // Reset form fields
    form.reset();
  });
}

/* ==========================================================================
   TOAST HELPER SYSTEM
   ========================================================================== */
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span>${type === 'success' ? '⚡' : '⚠️'}</span>
    <span>${message}</span>
  `;
  
  container.appendChild(toast);
  
  // Slide in
  setTimeout(() => {
    toast.classList.add('show');
  }, 50);
  
  // Slide out and remove
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      toast.remove();
    }, 400);
  }, 3500);
}

/* ==========================================================================
   SCROLL REVEAL & INTERACTIVE OBSERVER
   ========================================================================== */
function initScrollReveals() {
  const revealElements = document.querySelectorAll('.reveal-scroll');
  if (revealElements.length === 0) return;
  
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.1
  };
  
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active-scroll');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  revealElements.forEach(el => observer.observe(el));

  // Animated Skill Progress Rings
  const ringsContainer = document.querySelector('.skills-rings-container');
  if (ringsContainer) {
    const ringsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const fills = entry.target.querySelectorAll('.ring-fill');
          const percents = entry.target.querySelectorAll('.ring-percent');
          
          fills.forEach((fill, idx) => {
            const percent = fill.getAttribute('data-percent');
            const circumference = 201;
            const offset = circumference - (percent / 100) * circumference;
            
            fill.style.strokeDashoffset = offset;
            
            let count = 0;
            const targetInt = parseInt(percent);
            const interval = setInterval(() => {
              if (count >= targetInt) {
                percents[idx].textContent = percent + '%';
                clearInterval(interval);
              } else {
                count++;
                percents[idx].textContent = count + '%';
              }
            }, 12);
          });
          ringsObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    
    ringsObserver.observe(ringsContainer);
  }
}

/* ==========================================================================
   HERO DYNAMIC TYPEWRITER
   ========================================================================== */
function initHeroTypewriter() {
  const target = document.getElementById('typewriter-text');
  if (!target) return;
  
  const words = [
    "Multimodal AI Systems.",
    "Deep Learning Models.",
    "Contextual NLP Pipelines.",
    "Scalable Web Architectures."
  ];
  
  let wordIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let delay = 120;
  
  function type() {
    const currentWord = words[wordIdx];
    
    if (isDeleting) {
      target.textContent = currentWord.substring(0, charIdx - 1);
      charIdx--;
      delay = 60;
    } else {
      target.textContent = currentWord.substring(0, charIdx + 1);
      charIdx++;
      delay = 120;
    }
    
    if (!isDeleting && charIdx === currentWord.length) {
      isDeleting = true;
      delay = 2000;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      wordIdx = (wordIdx + 1) % words.length;
      delay = 500;
    }
    
    setTimeout(type, delay);
  }
  
  type();
}

/* ==========================================================================
   PHOTO GALLERY LIGHTBOX MODAL
   ========================================================================== */
function initLightbox() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  const modal = document.getElementById('lightbox-modal');
  const modalImg = document.getElementById('lightbox-img');
  const modalCat = document.getElementById('lightbox-cat');
  const modalTitle = document.getElementById('lightbox-title');
  
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');
  
  if (!modal || !modalImg || galleryItems.length === 0) return;
  
  const images = Array.from(galleryItems).map(item => {
    const imgEl = item.querySelector('.gallery-img');
    const catEl = item.querySelector('.gallery-category');
    const titleEl = item.querySelector('.gallery-item-title');
    return {
      src: imgEl ? imgEl.getAttribute('src') : '',
      cat: catEl ? catEl.textContent : '',
      title: titleEl ? titleEl.textContent : ''
    };
  });
  
  let currentActiveIdx = 0;
  
  function openLightbox(idx) {
    currentActiveIdx = idx;
    updateLightboxContent();
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  
  function closeLightbox() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  
  function updateLightboxContent() {
    const imgData = images[currentActiveIdx];
    modalImg.setAttribute('src', imgData.src);
    modalImg.setAttribute('alt', imgData.title);
    modalCat.textContent = imgData.cat;
    modalTitle.textContent = imgData.title;
  }
  
  function nextImage() {
    currentActiveIdx = (currentActiveIdx + 1) % images.length;
    updateLightboxContent();
  }
  
  function prevImage() {
    currentActiveIdx = (currentActiveIdx - 1 + images.length) % images.length;
    updateLightboxContent();
  }
  
  galleryItems.forEach((item, idx) => {
    item.addEventListener('click', () => {
      openLightbox(idx);
    });
  });
  
  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (nextBtn) nextBtn.addEventListener('click', nextImage);
  if (prevBtn) prevBtn.addEventListener('click', prevImage);
  
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeLightbox();
  });
  
  window.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('open')) return;
    
    if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === 'ArrowRight') {
      nextImage();
    } else if (e.key === 'ArrowLeft') {
      prevImage();
    }
  });
}

/* ==========================================================================
   CUSTOM CURSOR & FOLLOWER
   ========================================================================== */
function initCustomCursor() {
  const cursor = document.getElementById('custom-cursor');
  const follower = document.getElementById('cursor-follower');
  
  if (!cursor || !follower) return;
  
  let mouseX = 0;
  let mouseY = 0;
  let followerX = 0;
  let followerY = 0;
  
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });
  
  function animateFollower() {
    const ease = 0.15;
    followerX += (mouseX - followerX) * ease;
    followerY += (mouseY - followerY) * ease;
    
    follower.style.left = followerX + 'px';
    follower.style.top = followerY + 'px';
    
    requestAnimationFrame(animateFollower);
  }
  animateFollower();
  
  const hoverables = document.querySelectorAll('a, button, [role="button"], .gallery-item, .project-card, .nav-profile-trigger');
  
  hoverables.forEach(el => {
    el.addEventListener('mouseenter', () => {
      document.body.classList.add('cursor-active');
    });
    el.addEventListener('mouseleave', () => {
      document.body.classList.remove('cursor-active');
    });
  });
}

/* ==========================================================================
   BACK TO TOP BUTTON
   ========================================================================== */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });
  
  btn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* ==========================================================================
   3D CARD TILT EFFECT
   ========================================================================== */
function init3DTilt() {
  const tiltElements = document.querySelectorAll('.project-card, .hero-image-frame');
  if (tiltElements.length === 0 || typeof VanillaTilt === 'undefined') return;
  
  VanillaTilt.init(tiltElements, {
    max: 12,
    speed: 400,
    glare: true,
    "max-glare": 0.15,
    scale: 1.02,
    perspective: 1000
  });
}

/* ==========================================================================
   MAGNETIC BUTTON EFFECT
   ========================================================================== */
function initMagneticButtons() {
  const magneticBtns = document.querySelectorAll('.brutal-btn, .social-btn');
  
  magneticBtns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - (rect.left + rect.width / 2);
      const y = e.clientY - (rect.top + rect.height / 2);
      
      btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });
    
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

/* ==========================================================================
   HERO PARALLAX EFFECT
   ========================================================================== */
function initHeroParallax() {
  const heroImageWrapper = document.querySelector('.hero-image-wrapper');
  const canvas = document.getElementById('particles-canvas');
  
  if (!heroImageWrapper) return;
  
  window.addEventListener('mousemove', (e) => {
    const x = (e.clientX - window.innerWidth / 2) / window.innerWidth;
    const y = (e.clientY - window.innerHeight / 2) / window.innerHeight;
    
    heroImageWrapper.style.transform = `translate3d(${x * 20}px, ${y * 20}px, 0)`;
    if (canvas) {
      canvas.style.transform = `translate3d(${x * -10}px, ${y * -10}px, 0)`;
    }
  });
}

/* ==========================================================================
   GSAP HERO LETTER ENTRANCE
   ========================================================================== */
function initGSAPEntrance() {
  const heroGrid = document.querySelector('.hero-grid');
  const imageFrame = document.querySelector('.hero-image-frame');
  const title = document.querySelector('.hero-title');
  const sub = document.querySelector('.hero-sub');
  const desc = document.querySelector('.hero-desc');
  const btns = document.querySelector('.hero-buttons');
  const socials = document.querySelector('.social-links');
  
  if (!heroGrid || typeof gsap === 'undefined') return;
  
  const tl = gsap.timeline();
  
  // 1. Fade in the grid
  tl.fromTo(heroGrid, { opacity: 0 }, { opacity: 1, duration: 0.6 });
  
  // 2. Simultaneously scale up the profile image from 80% with soft glow
  if (imageFrame) {
    tl.fromTo(imageFrame, 
      { scale: 0.8, opacity: 0, boxShadow: "0 0 0px rgba(208, 122, 95, 0)" },
      { scale: 1, opacity: 1, boxShadow: "0 0 25px rgba(208, 122, 95, 0.35)", duration: 1.2, ease: "back.out(1.5)" },
      "-=0.4"
    );
  }
  
  // 3. Slide up text components together (preserving typewriter node!)
  const textElements = [];
  if (sub) textElements.push(sub);
  if (title) textElements.push(title);
  if (desc) textElements.push(desc);
  if (btns) textElements.push(btns);
  if (socials) textElements.push(socials);
  
  if (textElements.length > 0) {
    tl.fromTo(textElements,
      { opacity: 0, y: 35 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "back.out(1.2)" },
      "-=0.8"
    );
  }
}

/* ==========================================================================
   NAVIGATION HOVER SCRAMBLER EFFECT
   ========================================================================== */
function initNavScrambler() {
  const navLinks = document.querySelectorAll('.nav-links button');
  const chars = "XYZ01#$&%?*@";
  
  navLinks.forEach(link => {
    const originalText = link.textContent.trim();
    let isScrambling = false;
    
    link.addEventListener('mouseenter', () => {
      if (isScrambling) return;
      isScrambling = true;
      
      let iterations = 0;
      const interval = setInterval(() => {
        link.textContent = originalText
          .split("")
          .map((char, index) => {
            if (index < iterations) {
              return originalText[index];
            }
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("");
          
        if (iterations >= originalText.length) {
          clearInterval(interval);
          link.textContent = originalText;
          isScrambling = false;
        }
        iterations += 1/3;
      }, 25);
    });
  });
}

/* ==========================================================================
   MORPHING NAVBAR BLOB
   ========================================================================== */
function initNavBlob() {
  const blob = document.getElementById('nav-blob');
  const activeBtn = document.querySelector('.nav-links button.active');
  const navContainer = document.querySelector('.nav-container');
  
  if (!blob || !navContainer || typeof gsap === 'undefined') return;
  
  function updateBlobPosition(targetBtn) {
    if (!targetBtn) return;
    const targetRect = targetBtn.getBoundingClientRect();
    const containerRect = navContainer.getBoundingClientRect();
    
    gsap.to(blob, {
      x: targetRect.left - containerRect.left,
      y: targetRect.top - containerRect.top,
      width: targetRect.width,
      height: targetRect.height,
      duration: 0.4,
      ease: "power3.out"
    });
  }
  
  if (activeBtn) {
    blob.style.opacity = '0.15';
    setTimeout(() => updateBlobPosition(activeBtn), 200);
  }
  
  const navButtons = document.querySelectorAll('.nav-links button');
  navButtons.forEach(btn => {
    btn.addEventListener('mouseenter', () => {
      blob.style.opacity = '0.15';
      updateBlobPosition(btn);
    });
  });
  
  const navLinksContainer = document.querySelector('.nav-links');
  if (navLinksContainer) {
    navLinksContainer.addEventListener('mouseleave', () => {
      const currentActive = document.querySelector('.nav-links button.active');
      if (currentActive) {
        updateBlobPosition(currentActive);
      } else {
        blob.style.opacity = '0';
      }
    });
  }
}

/* ==========================================================================
   SCROLL VELOCITY DETECTOR
   ========================================================================== */
function initScrollVelocity() {
  let lastScrollTop = 0;
  let lastTime = Date.now();
  
  window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const time = Date.now();
    
    const distance = Math.abs(scrollTop - lastScrollTop);
    const duration = time - lastTime;
    
    if (duration > 0) {
      const velocity = Math.min(distance / duration, 5);
      document.documentElement.style.setProperty('--scroll-velocity', velocity);
    }
    
    lastScrollTop = scrollTop;
    lastTime = time;
  });
}

/* ==========================================================================
   HERO GRADIENT MOUSE MESH BLOOM
   ========================================================================== */
function initHeroMesh() {
  const hero = document.getElementById('home');
  if (!hero) return;
  
  window.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    hero.style.setProperty('--mouse-x', `${(x / rect.width) * 100}%`);
    hero.style.setProperty('--mouse-y', `${(y / rect.height) * 100}%`);
  });
}

/* ==========================================================================
   LENIS SMOOTH SCROLL INITIALIZATION
   ========================================================================== */
function initLenis() {
  if (typeof Lenis === 'undefined') return;
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    infinite: false
  });
  
  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  
  requestAnimationFrame(raf);
}

/* ==========================================================================
   HERO TAGLINE CHARACTER STAGGER
   ========================================================================== */
function initTaglineGSAP() {
  const tagline = document.getElementById('hero-tagline');
  if (!tagline || typeof gsap === 'undefined') return;
  
  const text = tagline.textContent.trim();
  tagline.innerHTML = '';
  
  [...text].forEach(char => {
    const span = document.createElement('span');
    span.textContent = char === ' ' ? '\u00A0' : char;
    span.classList.add('tagline-char');
    tagline.appendChild(span);
  });
  
  const chars = tagline.querySelectorAll('.tagline-char');
  gsap.fromTo(chars, 
    { opacity: 0, y: 15, rotate: 10 },
    { opacity: 1, y: 0, rotate: 0, duration: 0.6, stagger: 0.02, ease: "back.out(2)", delay: 0.8 }
  );
}

/* ==========================================================================
   QUOTE BLOCK SCROLL ROTATIONS
   ========================================================================== */
function initQuoteBlocks() {
  const quotes = document.querySelectorAll('.quote-block');
  if (quotes.length === 0) return;
  
  const quoteObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active-quote');
        quoteObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  
  quotes.forEach(quote => quoteObserver.observe(quote));
}

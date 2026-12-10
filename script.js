// Nav scroll effect + mobile hamburger menu
const nav = document.getElementById('nav');
const navBurger = nav ? nav.querySelector('.nav-burger') : null;
const syncNavScroll = () => {
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 40);
};
const closeNavDropdowns = () => {
  if (!nav) return;
  nav.querySelectorAll('.nav-dropdown.is-open').forEach((dd) => {
    dd.classList.remove('is-open');
    const trigger = dd.querySelector('.nav-dropdown-trigger');
    if (trigger) trigger.setAttribute('aria-expanded', 'false');
  });
};
const closeMobileMenu = () => {
  if (!nav) return;
  nav.classList.remove('menu-open');
  if (navBurger) navBurger.setAttribute('aria-expanded', 'false');
  closeNavDropdowns();
};
if (nav) {
  nav.querySelectorAll('.nav-dropdown').forEach((dd) => {
    const trigger = dd.querySelector('.nav-dropdown-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const nextOpen = !dd.classList.contains('is-open');
      closeNavDropdowns();
      dd.classList.toggle('is-open', nextOpen);
      trigger.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
    });
  });
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target)) closeNavDropdowns();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeNavDropdowns();
  });
}
if (nav && navBurger) {
  navBurger.addEventListener('click', (e) => {
    e.stopPropagation();
    const nextOpen = !nav.classList.contains('menu-open');
    nav.classList.toggle('menu-open', nextOpen);
    navBurger.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
  });
  nav.querySelectorAll('.nav-links a').forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });
  document.addEventListener('click', (e) => {
    if (nav.classList.contains('menu-open') && !nav.contains(e.target)) {
      closeMobileMenu();
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMobileMenu();
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 860) closeMobileMenu();
  });
}
window.addEventListener('scroll', syncNavScroll);
syncNavScroll();

// Jump instantly on cross-page #hash arrival; enable smooth scrolling only after initial load
if (window.location.hash && !window.location.hash.startsWith('#waitlist')) {
  const hashTarget = document.querySelector(window.location.hash);
  if (hashTarget) {
    hashTarget.scrollIntoView({ behavior: 'auto', block: 'start' });
    syncNavScroll();
  }
}
requestAnimationFrame(() => {
  requestAnimationFrame(() => {
    document.documentElement.classList.add('smooth-scroll');
  });
});

// Reveal on scroll
const ro = new IntersectionObserver(
  es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
  { threshold: 0.12 }
);
document.querySelectorAll('.reveal').forEach(el => ro.observe(el));

// Hero preview staggered reveal + viewport-aware insight typewriter
const heroPreview = document.querySelector('.preview');
if (heroPreview) {
  const insightBar = heroPreview.querySelector('.preview-insight');
  const insightTextEl = heroPreview.querySelector('.preview-insight-text');
  const reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const insights = [
    {
      bold: 'Heavy week ahead:',
      rest: ' Spotify Family and Netflix Household renew within 7 days (₦2,900 your share).',
    },
    {
      bold: 'Access update needed:',
      rest: ' Lara opted out of Spotify Family. Update your access notes when ready.',
    },
    {
      bold: '1 response pending:',
      rest: ' Tunde hasn’t confirmed for Netflix Household yet. Nudge them on WhatsApp.',
    },
  ];

  let idx = 0;
  let activeTimeout = null;
  let activeInterval = null;
  let isRunning = false;
  let hasStartedOnce = false;

  function clearInsightTimers() {
    if (activeTimeout) {
      clearTimeout(activeTimeout);
      activeTimeout = null;
    }
    if (activeInterval) {
      clearInterval(activeInterval);
      activeInterval = null;
    }
  }

  function renderSlice(item, count, showCursor) {
    const full = item.bold + item.rest;
    const typedBold = full.slice(0, Math.min(count, item.bold.length));
    const typedRest = count > item.bold.length ? full.slice(item.bold.length, count) : '';
    const cursor = showCursor ? '<span class="insight-cursor"></span>' : '';
    insightTextEl.innerHTML =
      (typedBold ? `<strong>${typedBold}</strong>` : '') + typedRest + cursor;
  }

  function triggerShimmer() {
    insightBar.classList.remove('is-shimmering');
    void insightBar.offsetWidth;
    insightBar.classList.add('is-shimmering');
  }

  function typeCurrent() {
    if (!isRunning) return;
    const item = insights[idx];
    const fullLen = item.bold.length + item.rest.length;
    let count = 0;
    renderSlice(item, 0, true);

    activeInterval = setInterval(() => {
      if (!isRunning) {
        clearInsightTimers();
        return;
      }
      count += 1;
      if (count < fullLen) {
        renderSlice(item, count, true);
      } else {
        clearInterval(activeInterval);
        activeInterval = null;
        renderSlice(item, fullLen, false);
        triggerShimmer();
        activeTimeout = setTimeout(() => eraseCurrent(item, fullLen), 3200);
      }
    }, 18);
  }

  function eraseCurrent(item, startCount) {
    if (!isRunning) return;
    let count = startCount;
    renderSlice(item, count, true);

    activeInterval = setInterval(() => {
      if (!isRunning) {
        clearInsightTimers();
        return;
      }
      count = Math.max(0, count - 2);
      renderSlice(item, count, true);
      if (count === 0) {
        clearInterval(activeInterval);
        activeInterval = null;
        idx = (idx + 1) % insights.length;
        activeTimeout = setTimeout(typeCurrent, 260);
      }
    }, 14);
  }

  function startInsightLoop() {
    if (!insightBar || !insightTextEl || reduceMotion || isRunning) return;
    isRunning = true;
    const initialDelay = hasStartedOnce ? 200 : 360;
    hasStartedOnce = true;
    insightTextEl.innerHTML = '<span class="insight-cursor"></span>';
    activeTimeout = setTimeout(typeCurrent, initialDelay);
  }

  function stopInsightLoop() {
    if (!isRunning) return;
    isRunning = false;
    clearInsightTimers();
    if (insightTextEl) {
      const item = insights[idx];
      renderSlice(item, item.bold.length + item.rest.length, false);
    }
  }

  const previewObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          heroPreview.classList.add('is-visible', 'is-in-view');
          startInsightLoop();
        } else {
          heroPreview.classList.remove('is-in-view');
          stopInsightLoop();
        }
      });
    },
    { threshold: 0.15 }
  );
  previewObserver.observe(heroPreview);
}

// Problem section chat conversation animation (play once on scroll)
const chatMock = document.querySelector('#problem .chat-mock');
if (chatMock) {
  const reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const bubbles = Array.from(chatMock.querySelectorAll('.bubble'));
  const chatLabel = chatMock.querySelector('.chat-label');

  if (!reduceMotion && bubbles.length > 0) {
    const labelText = chatLabel ? chatLabel.textContent.trim() : '';
    if (chatLabel && labelText) {
      chatLabel.style.minHeight = `${chatLabel.offsetHeight}px`;
      chatLabel.setAttribute('aria-label', labelText);
      chatLabel.textContent = '';
    }

    chatMock.classList.add('is-armed');

    const typingEl = document.createElement('div');
    typingEl.className = 'chat-typing';
    typingEl.setAttribute('aria-hidden', 'true');
    typingEl.innerHTML = '<span></span><span></span><span></span>';
    chatMock.appendChild(typingEl);

    const pacing = [
      { pause: 220, typing: 0 },    // 10:41 AM — you: Netflix renews in 3 days
      { pause: 420, typing: 450 },  // 10:43 AM — Mike: Yeah, I'm in
      { pause: 260, typing: 520 },  // 10:44 AM — Tunde: Me too. Can someone remind Kemi?
      { pause: 750, typing: 0 },    // 10:48 AM — you: Kemi? You still want in?
      { pause: 1850, typing: 0 },   // 11:15 AM — you: @Kemi?? 👀 (awkward silence)
      { pause: 1450, typing: 750 }, // 1:30 PM  — Mike: World Cup final derailment
      { pause: 450, typing: 420 },  // 1:42 PM  — Tunde: 2 in a row 💀
    ];

    let hasPlayed = false;

    function typeChatLabel() {
      if (!chatLabel || !labelText) {
        typingEl.remove();
        return;
      }
      chatLabel.classList.add('is-shown');
      let count = 0;
      const cursor = '<span class="chat-cursor"></span>';
      chatLabel.innerHTML = cursor;

      setTimeout(() => {
        const timer = setInterval(() => {
          count += 1;
          if (count < labelText.length) {
            chatLabel.innerHTML = labelText.slice(0, count) + cursor;
          } else {
            clearInterval(timer);
            chatLabel.innerHTML = labelText + cursor;
            setTimeout(() => {
              chatLabel.textContent = labelText;
              typingEl.remove();
            }, 700);
          }
        }, 62);
      }, 220);
    }

    function playBubble(i) {
      if (i >= bubbles.length) {
        setTimeout(typeChatLabel, 500);
        return;
      }

      const bubble = bubbles[i];
      const step = pacing[i] || { pause: 350, typing: bubble.classList.contains('me') ? 400 : 0 };

      setTimeout(() => {
        if (step.typing > 0) {
          typingEl.style.top = `${bubble.offsetTop}px`;
          typingEl.style.left = `${bubble.offsetLeft}px`;
          typingEl.classList.add('is-active');

          setTimeout(() => {
            typingEl.classList.remove('is-active');
            bubble.classList.add('is-shown');
            playBubble(i + 1);
          }, step.typing);
        } else {
          bubble.classList.add('is-shown');
          playBubble(i + 1);
        }
      }, step.pause);
    }

    const chatObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !hasPlayed) {
            hasPlayed = true;
            chatObserver.disconnect();
            playBubble(0);
          }
        });
      },
      { threshold: 0.28 }
    );

    chatObserver.observe(chatMock);
  }
}

// Tab logic for features section
const tabs = document.querySelectorAll('.feature-tab');
const panels = document.querySelectorAll('.asset-card');
let currentTab = 0;
let tabInterval;

function setActive(idx) {
  currentTab = idx;

  // Remove active from all to reset state
  tabs.forEach(t => t.classList.remove('active'));
  panels.forEach(p => p.classList.remove('active'));

  // Force a reflow to restart the CSS progress bar animation
  void tabs[idx].offsetWidth;

  // Add active state to target
  tabs[idx].classList.add('active');
  panels[idx].classList.add('active');
}

function startTabInterval() {
  clearInterval(tabInterval);
  tabInterval = setInterval(() => {
    if (tabs.length > 0) {
      let nextTab = (currentTab + 1) % tabs.length;
      setActive(nextTab);
    }
  }, 5000);
}

// Click tab → switch active panel
tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => {
    setActive(i);
    startTabInterval(); // Reset timer when user interacts
  });
});

// Initialize first tab and auto-play
if (tabs.length > 0) {
  setActive(0);

  // Only auto-play when the features section is in view to prevent layout jumps
  const featuresSection = document.querySelector('.features-body');
  if (featuresSection) {
    const playObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActive(currentTab); // Restart the CSS animation to sync with the JS timer
          startTabInterval();
        } else {
          clearInterval(tabInterval);
        }
      });
    }, { threshold: 0.1 });
    playObserver.observe(featuresSection);
  } else {
    startTabInterval();
  }
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

// Waitlist form
const waitlistBtn = document.getElementById('waitlistBtn');
const footerWaitlistInput = document.querySelector('.waitlist-form input');
if (waitlistBtn && footerWaitlistInput) {
  footerWaitlistInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      waitlistBtn.click();
    }
  });

  waitlistBtn.addEventListener('click', async function () {
    const input = footerWaitlistInput;
    const email = input.value.trim();
    const btn = this;

    if (isValidEmail(email)) {
      btn.textContent = 'Joining...';
      btn.disabled = true;
      input.disabled = true;

      try {
        // Send data to Google Sheets via Apps Script Web App
        // Using text/plain prevents CORS preflight issues with Google Script redirects
        await fetch('https://script.google.com/macros/s/AKfycbwW5UIrmGFChtxzxS_CxaDi5KxKG-NUapJb0Zq4XWyWNXpO9kLw8dqgt8zQ5yu6p-n_-Q/exec', {
          method: 'POST',
          body: JSON.stringify({ email }),
          headers: {
            'Content-Type': 'text/plain;charset=utf-8',
          }
        });

        document.getElementById('successModal').classList.add('active');

        btn.textContent = "You're on the list ✓";
        btn.style.background = '#2D6A4F';
        input.value = '';
      } catch (error) {
        console.error('Waitlist submission failed:', error);
        btn.textContent = 'Error. Try again';
        btn.disabled = false;
        input.disabled = false;
      }
    } else {
      input.style.borderColor = '#C0392B';
      setTimeout(() => input.style.borderColor = '', 1500);
    }
  });
}

// Early access modal logic
const earlyAccessModal = document.getElementById('earlyAccessModal');
const closeEarlyAccessIcon = document.getElementById('closeEarlyAccessIcon');
const earlyAccessEmailInput = document.getElementById('earlyAccessEmailInput');
const earlyAccessSubmitBtn = document.getElementById('earlyAccessSubmitBtn');

if (earlyAccessModal) {
  document.querySelectorAll('[data-open-waitlist]').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      earlyAccessModal.classList.add('active');
      if (earlyAccessEmailInput) {
        setTimeout(() => earlyAccessEmailInput.focus(), 80);
      }
    });
  });

  if (closeEarlyAccessIcon) {
    closeEarlyAccessIcon.addEventListener('click', () => {
      earlyAccessModal.classList.remove('active');
    });
  }

  earlyAccessModal.addEventListener('click', (e) => {
    if (e.target === earlyAccessModal) {
      earlyAccessModal.classList.remove('active');
    }
  });
}

if (earlyAccessSubmitBtn && earlyAccessEmailInput) {
  earlyAccessEmailInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      earlyAccessSubmitBtn.click();
    }
  });

  earlyAccessSubmitBtn.addEventListener('click', async function () {
    const input = earlyAccessEmailInput;
    const email = input.value.trim();
    const btn = this;

    if (isValidEmail(email)) {
      btn.textContent = 'Joining...';
      btn.disabled = true;
      input.disabled = true;

      try {
        await fetch('https://script.google.com/macros/s/AKfycbwW5UIrmGFChtxzxS_CxaDi5KxKG-NUapJb0Zq4XWyWNXpO9kLw8dqgt8zQ5yu6p-n_-Q/exec', {
          method: 'POST',
          body: JSON.stringify({ email }),
          headers: {
            'Content-Type': 'text/plain;charset=utf-8',
          }
        });

        earlyAccessModal.classList.remove('active');
        document.getElementById('successModal').classList.add('active');

        btn.textContent = 'Get early access';
        btn.disabled = false;
        input.disabled = false;
        input.value = '';

        // Sync footer waitlist form state
        const mainWaitlistBtn = document.getElementById('waitlistBtn');
        const mainWaitlistInput = document.querySelector('.waitlist-form input');
        if (mainWaitlistBtn && mainWaitlistInput) {
          mainWaitlistBtn.textContent = "You're on the list ✓";
          mainWaitlistBtn.style.background = '#2D6A4F';
          mainWaitlistBtn.disabled = true;
          mainWaitlistInput.disabled = true;
          mainWaitlistInput.value = '';
        }
      } catch (error) {
        console.error('Waitlist submission failed:', error);
        btn.textContent = 'Error. Try again';
        btn.disabled = false;
        input.disabled = false;
      }
    } else {
      input.style.borderColor = '#C0392B';
      setTimeout(() => input.style.borderColor = '', 1500);
    }
  });
}

// Smooth scroll without updating URL hash
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    if (this.hasAttribute('data-open-waitlist')) return;
    e.preventDefault();
    const targetId = this.getAttribute('href').substring(1);
    if (!targetId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// FAQ Accordion
document.querySelectorAll('.faq-item.active').forEach(item => {
  const answer = item.querySelector('.faq-a');
  if (answer) answer.style.maxHeight = answer.scrollHeight + "px";
});

document.querySelectorAll('.faq-q').forEach(button => {
  button.addEventListener('click', () => {
    const item = button.parentElement;
    const isActive = item.classList.contains('active');

    // Close all
    document.querySelectorAll('.faq-item').forEach(i => {
      i.classList.remove('active');
      i.querySelector('.faq-a').style.maxHeight = null;
    });

    // If it wasn't active, open it
    if (!isActive) {
      item.classList.add('active');
      const answer = item.querySelector('.faq-a');
      answer.style.maxHeight = answer.scrollHeight + "px";
    }
  });
});

// Modal close logic
const successModal = document.getElementById('successModal');
const closeModalBtn = document.getElementById('closeModalBtn');
if (closeModalBtn && successModal) {
  closeModalBtn.addEventListener('click', () => {
    successModal.classList.remove('active');
  });

  successModal.addEventListener('click', (e) => {
    if (e.target === successModal) {
      successModal.classList.remove('active');
    }
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (earlyAccessModal) earlyAccessModal.classList.remove('active');
    if (successModal) successModal.classList.remove('active');
  }
});

// Split & Fee Calculator
const calcMembersInput = document.getElementById('calcMembers');
if (calcMembersInput) {
  const calcKnobVal = document.getElementById('calcKnobVal');
  const calcScaleMin = document.getElementById('calcScaleMin');
  const calcScaleMax = document.getElementById('calcScaleMax');
  const calcPills = document.getElementById('calcPills');
  const calcTotal = document.getElementById('calcTotal');
  const calcSummary = document.getElementById('calcSummary');
  const calcSubSummary = document.getElementById('calcSubSummary');
  const calcFootnote = document.getElementById('calcFootnote');
  const calcCustomRow = document.getElementById('calcCustomRow');
  const calcCustomPrefix = document.getElementById('calcCustomPrefix');
  const calcCustomInput = document.getElementById('calcCustomInput');
  const calcCurrBtns = document.querySelectorAll('.calc-curr-btn');

  // Matches Duepad's ngn-contribution-v1 quote & default USD/NGN FX settings
  // Paystack local fee (1.5%, + ₦100 from ₦2,500+, capped at ₦2,000) + Duepad fee (1.5%, capped at ₦150)
  const FLAT_FEE_THRESHOLD_KOBO = 250000; // ₦2,500
  const FLAT_FEE_KOBO = 10000;            // ₦100
  const PAYSTACK_BPS = 150;               // 1.5%
  const PAYSTACK_CAP_KOBO = 200000;       // ₦2,000
  const DUEPAD_BPS = 150;                 // 1.5%
  const DUEPAD_CAP_KOBO = 15000;          // ₦150 cap on Duepad's fee
  const USD_NGN_BASE = 1400;
  const USD_NGN_MARKUP = 1.15;            // 15% card FX buffer
  const EFFECTIVE_USD_RATE = USD_NGN_BASE * USD_NGN_MARKUP;

  const PRESETS = {
    NGN: [1600, 3500, 7000, 12000, 24000],
    USD: [10, 20, 30, 50, 100, 200],
  };

  let currency = 'NGN';
  let members = 4;
  let planCost = 3500;
  let isCustom = false;
  let displayedMinor = null;
  let displayedCurrency = 'NGN';
  let totalAnimFrame = null;
  let pulseTimer = null;

  function formatUsdCents(cents) {
    const dollars = cents / 100;
    const hasCents = Math.round(cents) % 100 !== 0;
    return '$' + dollars.toLocaleString('en-US', {
      minimumFractionDigits: hasCents ? 2 : 0,
      maximumFractionDigits: hasCents ? 2 : 0,
    });
  }

  function formatMinor(minor, curr) {
    return curr === 'USD' ? formatUsdCents(minor) : formatNgnKobo(minor);
  }

  function animateTotalMinor(targetMinor, curr) {
    if (totalAnimFrame) {
      cancelAnimationFrame(totalAnimFrame);
      totalAnimFrame = null;
    }

    const reduceMotion = window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (
      displayedMinor === null ||
      displayedCurrency !== curr ||
      reduceMotion ||
      displayedMinor === targetMinor
    ) {
      displayedMinor = targetMinor;
      displayedCurrency = curr;
      calcTotal.textContent = formatMinor(targetMinor, curr);
      return;
    }

    const startMinor = displayedMinor;
    const diff = targetMinor - startMinor;
    const duration = 260;
    const startTime = performance.now();

    calcTotal.classList.add('is-updating');
    clearTimeout(pulseTimer);
    pulseTimer = setTimeout(() => calcTotal.classList.remove('is-updating'), 160);

    function step(now) {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
      const current = Math.round(startMinor + diff * eased);
      displayedMinor = current;
      calcTotal.textContent = formatMinor(current, curr);

      if (t < 1) {
        totalAnimFrame = requestAnimationFrame(step);
      } else {
        displayedMinor = targetMinor;
        calcTotal.textContent = formatMinor(targetMinor, curr);
        totalAnimFrame = null;
      }
    }

    totalAnimFrame = requestAnimationFrame(step);
  }

  function formatNgnKobo(kobo) {
    const naira = Math.round(kobo / 100);
    return '₦' + naira.toLocaleString('en-NG');
  }

  function formatShortNgn(naira) {
    if (naira >= 1_000_000) {
      return '₦' + (naira / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
    }
    return '₦' + Math.round(naira).toLocaleString('en-NG');
  }

  function quoteShareKobo(shareKobo) {
    const micro = shareKobo < FLAT_FEE_THRESHOLD_KOBO;
    const paystackPct = Math.floor((shareKobo * PAYSTACK_BPS + 5000) / 10000);
    const paystackFee = Math.min(
      PAYSTACK_CAP_KOBO,
      paystackPct + (micro ? 0 : FLAT_FEE_KOBO)
    );
    const duepadFee = Math.min(
      DUEPAD_CAP_KOBO,
      Math.floor((shareKobo * DUEPAD_BPS + 5000) / 10000)
    );
    const feeKobo = paystackFee + duepadFee;
    return {
      shareKobo,
      feeKobo,
      totalKobo: shareKobo + feeKobo,
    };
  }

  function updateSliderTrack() {
    const min = Number(calcMembersInput.min);
    const max = Number(calcMembersInput.max);
    const pct = ((members - min) / (max - min)) * 100;
    calcMembersInput.style.background =
      `linear-gradient(to right, var(--accent) 0%, var(--accent) ${pct}%, var(--border) ${pct}%, var(--border) 100%)`;

    if (calcKnobVal) {
      const thumbHalf = 11;
      const offsetPx = thumbHalf - (pct / 100) * (thumbHalf * 2);
      calcKnobVal.textContent = String(members);
      calcKnobVal.style.left = `calc(${pct}% + ${offsetPx}px)`;
    }
    if (calcScaleMin) calcScaleMin.style.opacity = members === min ? '0' : '1';
    if (calcScaleMax) calcScaleMax.style.opacity = members === max ? '0' : '1';
  }

  function renderPills() {
    const list = PRESETS[currency];
    const prefix = currency === 'NGN' ? '₦' : '$';
    calcPills.innerHTML = '';

    list.forEach((val) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'calc-pill' + (!isCustom && planCost === val ? ' active' : '');
      btn.textContent = prefix + val.toLocaleString();
      btn.addEventListener('click', () => {
        isCustom = false;
        planCost = val;
        calcCustomRow.hidden = true;
        renderPills();
        renderResult();
      });
      calcPills.appendChild(btn);
    });

    const customBtn = document.createElement('button');
    customBtn.type = 'button';
    customBtn.className = 'calc-pill is-custom' + (isCustom ? ' active' : '');
    customBtn.textContent = 'Custom';
    customBtn.addEventListener('click', () => {
      isCustom = true;
      calcCustomPrefix.textContent = prefix;
      calcCustomInput.value = planCost > 0 ? String(planCost) : '';
      calcCustomRow.hidden = false;
      renderPills();
      calcCustomInput.focus();
      calcCustomInput.select();
    });
    calcPills.appendChild(customBtn);
  }

  function renderResult() {
    const contributors = members - 1;
    updateSliderTrack();

    const safeCost = Number.isFinite(planCost) && planCost > 0 ? planCost : 0;

    if (safeCost <= 0) {
      animateTotalMinor(0, currency);
      calcSummary.innerHTML = 'Enter a plan amount to calculate.';
      calcSubSummary.innerHTML = '';
      return;
    }

    if (currency === 'USD') {
      const totalNgnKobo = Math.round(safeCost * EFFECTIVE_USD_RATE * 100);
      const shareKobo = Math.round(totalNgnKobo / members);
      const quote = quoteShareKobo(shareKobo);
      const totalUsdCents = Math.round((quote.totalKobo / 100 / EFFECTIVE_USD_RATE) * 100);
      const shareUsdCents = Math.round((safeCost / members) * 100);
      const collectedUsdCents = shareUsdCents * contributors;
      const yearlyUsdCents = collectedUsdCents * 12;

      animateTotalMinor(totalUsdCents, 'USD');
      calcSummary.innerHTML =
        `Admin receives <strong>${formatUsdCents(collectedUsdCents)}</strong> (100% of contributions).`;
      calcSubSummary.innerHTML =
        `That’s <strong>${formatUsdCents(yearlyUsdCents)}</strong> saved per year vs paying alone.`;
      calcFootnote.innerHTML =
        'Collected in NGN at FX rate. <strong>No extra charges.</strong>';
      return;
    }

    const totalNgnKobo = Math.round(safeCost * 100);
    const shareKobo = Math.round(totalNgnKobo / members);
    const quote = quoteShareKobo(shareKobo);
    const collectedKobo = shareKobo * contributors;
    const yearlyCollectedNaira = (collectedKobo / 100) * 12;

    animateTotalMinor(quote.totalKobo, 'NGN');
    calcSummary.innerHTML =
      `Admin receives <strong>${formatNgnKobo(collectedKobo)}</strong> (100% of contributions).`;
    calcSubSummary.innerHTML =
      `That’s <strong>${formatShortNgn(yearlyCollectedNaira)}</strong> saved per year vs paying alone.`;
    calcFootnote.innerHTML =
      'Includes Paystack fee + Duepad fee capped at ₦150';
  }

  calcMembersInput.addEventListener('input', () => {
    members = Number(calcMembersInput.value);
    renderResult();
  });

  calcCustomInput.addEventListener('input', () => {
    const parsed = parseFloat(calcCustomInput.value);
    planCost = Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
    renderResult();
  });

  calcCurrBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextCurr = btn.dataset.curr;
      if (nextCurr === currency) return;
      currency = nextCurr;
      isCustom = false;
      calcCustomRow.hidden = true;
      planCost = currency === 'NGN' ? 3500 : 10;

      calcCurrBtns.forEach((b) => {
        const active = b.dataset.curr === currency;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      renderPills();
      renderResult();
    });
  });

  renderPills();
  renderResult();
}


// Pricing plans Monthly / Yearly toggle
(function initPricingPlansToggle() {
  const buttons = document.querySelectorAll('[data-plan-interval]');
  const priceEl = document.getElementById('proPlanPrice');
  const cadenceEl = document.getElementById('proPlanCadence');
  const ctaEl = document.getElementById('proPlanCta');
  if (!buttons.length || !priceEl || !cadenceEl) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const interval = btn.getAttribute('data-plan-interval');
      const isYearly = interval === 'yearly';
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      priceEl.textContent = isYearly ? '₦25,000' : '₦2,500';
      cadenceEl.textContent = isYearly ? '/ year' : '/ month';
    });
  });
})();

// First-touch traffic source capture & forwarding to app.duepad.com
(function initTrafficAttribution() {
  try {
    const STORAGE_KEY = 'duepad_acq_v1';
    const COOKIE_NAME = 'duepad_acq';
    const params = new URLSearchParams(window.location.search);
    const utmSource = (params.get('utm_source') || '').trim().toLowerCase().slice(0, 80);
    const utmMedium = (params.get('utm_medium') || '').trim().toLowerCase().slice(0, 80);
    const utmCampaign = (params.get('utm_campaign') || '').trim().toLowerCase().slice(0, 120);
    const refCode = (params.get('ref') || '').trim().toLowerCase().slice(0, 40);

    let referrerHost = '';
    let referrerPath = '';
    if (document.referrer) {
      try {
        const refUrl = new URL(document.referrer);
        const curHost = window.location.hostname.toLowerCase();
        const incHost = refUrl.hostname.toLowerCase();
        if (incHost && incHost !== curHost && !incHost.endsWith('.' + curHost)) {
          referrerHost = incHost.slice(0, 120);
          referrerPath = refUrl.pathname.slice(0, 160);
        }
      } catch (_) { }
    }

    let existing = null;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) existing = JSON.parse(saved);
    } catch (_) { }

    const hasSignal = (d) =>
      Boolean(d && (d.utm_source || d.utm_medium || d.utm_campaign || d.ref || d.referrer_host));

    const landingPath = window.location.pathname.slice(0, 160);
    const candidate = {
      ...(utmSource ? { utm_source: utmSource } : {}),
      ...(utmMedium ? { utm_medium: utmMedium } : {}),
      ...(utmCampaign ? { utm_campaign: utmCampaign } : {}),
      ...(referrerHost ? { referrer_host: referrerHost } : {}),
      ...(referrerPath ? { referrer_path: referrerPath } : {}),
      ...(refCode ? { ref: refCode } : {}),
      landing_path: landingPath,
      captured_at: new Date().toISOString(),
    };

    const acq =
      !existing || (!hasSignal(existing) && hasSignal(candidate))
        ? candidate
        : existing;

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(acq));
    } catch (_) { }

    // Share first-touch cookie across *.duepad.com subdomains in production
    const host = window.location.hostname.toLowerCase();
    if (host === 'duepad.com' || host.endsWith('.duepad.com')) {
      document.cookie = `${COOKIE_NAME}=${encodeURIComponent(
        JSON.stringify(acq),
      )}; domain=.duepad.com; path=/; max-age=${60 * 60 * 24 * 30}; SameSite=Lax; Secure`;
    }

    // Forward attribution params onto auth CTA links (/login, /signup, or app.duepad.com)
    const pathParts = landingPath.split('/').filter(Boolean);
    const fallbackSource =
      pathParts[0] === 'blog'
        ? 'blog'
        : pathParts[0] === 'compare'
          ? 'compare'
          : 'website';
    const fallbackCampaign =
      (pathParts[0] === 'blog' || pathParts[0] === 'compare') && pathParts[1]
        ? pathParts[1]
        : '';

    document.querySelectorAll('a[href*="/login"], a[href*="/signup"], a[href*="app.duepad.com"]').forEach((anchor) => {
      try {
        const url = new URL(anchor.href, window.location.origin);
        if (!url.searchParams.has('utm_source')) {
          url.searchParams.set('utm_source', acq.utm_source || fallbackSource);
        }
        if (acq.utm_medium && !url.searchParams.has('utm_medium')) {
          url.searchParams.set('utm_medium', acq.utm_medium);
        }
        const campaignVal = acq.utm_campaign || fallbackCampaign;
        if (campaignVal && !url.searchParams.has('utm_campaign')) {
          url.searchParams.set('utm_campaign', campaignVal);
        }
        if (acq.ref && !url.searchParams.has('ref')) {
          url.searchParams.set('ref', acq.ref);
        }
        anchor.href = url.origin === window.location.origin
          ? `${url.pathname}${url.search}${url.hash}`
          : url.toString();
      } catch (_) { }
    });
  } catch (_) { }
})();

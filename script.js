const state = {
  dateType: null,
  foodChoice: null,
  selectedDate: null,
  currentMonth: new Date().getMonth(),
  currentYear: new Date().getFullYear(),
};

const steps = {
  question: document.getElementById('step-question'),
  options: document.getElementById('step-options'),
  food: document.getElementById('step-food'),
  calendar: document.getElementById('step-calendar'),
  congrats: document.getElementById('step-congrats'),
};

const btnYes = document.getElementById('btn-yes');
const btnNo = document.getElementById('btn-no');
const noHint = document.getElementById('no-hint');
const confirmDateBtn = document.getElementById('confirm-date');
const confirmFoodBtn = document.getElementById('confirm-food');
const foodOtherWrap = document.getElementById('food-other-wrap');
const foodOtherInput = document.getElementById('food-other-input');

function showStep(stepName) {
  Object.values(steps).forEach((el) => el.classList.remove('active'));
  steps[stepName].classList.add('active');
}

// Runaway No button — starts beside Yes, flees smoothly when cursor nears
let noEscaped = false;
let pointer = { x: -9999, y: -9999 };
let noPos = { x: 0, y: 0 };
let noSize = { w: 0, h: 0 };

const NO_FLEE_RADIUS = window.matchMedia('(hover: none)').matches ? 120 : 100;
const NO_PADDING = 12;

function getViewportMetrics() {
  const vv = window.visualViewport;
  if (!vv) {
    return {
      left: 0,
      top: 0,
      width: window.innerWidth,
      height: window.innerHeight,
    };
  }
  return {
    left: vv.offsetLeft,
    top: vv.offsetTop,
    width: vv.width,
    height: vv.height,
  };
}

function getSafePadding() {
  const styles = getComputedStyle(document.documentElement);
  const top = parseFloat(styles.getPropertyValue('--safe-top')) || 0;
  const right = parseFloat(styles.getPropertyValue('--safe-right')) || 0;
  const bottom = parseFloat(styles.getPropertyValue('--safe-bottom')) || 0;
  const left = parseFloat(styles.getPropertyValue('--safe-left')) || 0;

  return {
    top: NO_PADDING + top,
    right: NO_PADDING + right,
    bottom: NO_PADDING + bottom,
    left: NO_PADDING + left,
  };
}

function getNoCenter() {
  if (!noEscaped) {
    const rect = measureNoButton();
    return {
      x: rect.left + noSize.w / 2,
      y: rect.top + noSize.h / 2,
    };
  }
  return {
    x: noPos.x + noSize.w / 2,
    y: noPos.y + noSize.h / 2,
  };
}

function nudgeAwayFrom(pointerX, pointerY, amount) {
  const center = getNoCenter();
  let dx = center.x - pointerX;
  let dy = center.y - pointerY;
  let distance = Math.hypot(dx, dy);

  if (distance < 1) {
    const angle = Math.random() * Math.PI * 2;
    dx = Math.cos(angle);
    dy = Math.sin(angle);
    distance = 1;
  }

  const nx = dx / distance;
  const ny = dy / distance;
  const prevX = noPos.x;
  const prevY = noPos.y;

  if (!noEscaped) {
    const rect = measureNoButton();
    noPos.x = rect.left;
    noPos.y = rect.top;
    noEscaped = true;
    noHint.classList.remove('hidden');
  }

  noPos.x += nx * amount;
  noPos.y += ny * amount;
  applyEscapedPosition();

  // If pinned to a screen edge, slide sideways so it can keep escaping
  if (noPos.x === prevX && noPos.y === prevY) {
    noPos.x += -ny * amount;
    noPos.y += nx * amount;
    applyEscapedPosition();
  }
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function measureNoButton() {
  const rect = btnNo.getBoundingClientRect();
  noSize.w = rect.width;
  noSize.h = rect.height;
  return rect;
}

function viewportLimits() {
  const view = getViewportMetrics();
  const safe = getSafePadding();

  return {
    minX: view.left + safe.left,
    minY: view.top + safe.top,
    maxX: Math.max(view.left + safe.left, view.left + view.width - noSize.w - safe.right),
    maxY: Math.max(view.top + safe.top, view.top + view.height - noSize.h - safe.bottom),
  };
}

function applyEscapedPosition() {
  const limits = viewportLimits();
  noPos.x = clamp(noPos.x, limits.minX, limits.maxX);
  noPos.y = clamp(noPos.y, limits.minY, limits.maxY);

  btnNo.classList.add('escaped');
  btnNo.style.left = `${noPos.x}px`;
  btnNo.style.top = `${noPos.y}px`;
}

function fleeFromCursor() {
  if (!steps.question.classList.contains('active')) return;

  const center = getNoCenter();
  const dx = center.x - pointer.x;
  const dy = center.y - pointer.y;
  const distance = Math.hypot(dx, dy);

  if (distance >= NO_FLEE_RADIUS) return;

  const urgency = 1 - distance / NO_FLEE_RADIUS;
  const amount = 1.8 + urgency * 3.5;

  nudgeAwayFrom(pointer.x, pointer.y, amount);
}

function setPointer(x, y) {
  pointer.x = x;
  pointer.y = y;
}

function onPointerMove(e) {
  setPointer(e.clientX, e.clientY);
}

function getEventCoords(e) {
  if (e.touches && e.touches.length > 0) {
    return { x: e.touches[0].clientX, y: e.touches[0].clientY };
  }
  if (e.changedTouches && e.changedTouches.length > 0) {
    return { x: e.changedTouches[0].clientX, y: e.changedTouches[0].clientY };
  }
  return { x: e.clientX, y: e.clientY };
}

function blockNoInteraction(e) {
  e.preventDefault();
  e.stopPropagation();
  const { x, y } = getEventCoords(e);
  setPointer(x, y);
  nudgeAwayFrom(x, y, window.matchMedia('(hover: none)').matches ? 28 : 24);
}

function animateNoButton() {
  fleeFromCursor();
  requestAnimationFrame(animateNoButton);
}

document.addEventListener('mousemove', onPointerMove);
document.addEventListener('touchstart', (e) => {
  if (e.touches[0]) onPointerMove(e.touches[0]);
}, { passive: true });
document.addEventListener('touchmove', (e) => {
  if (e.touches[0]) onPointerMove(e.touches[0]);
}, { passive: true });

['mousedown', 'mouseup', 'click', 'touchstart', 'touchend'].forEach((eventName) => {
  btnNo.addEventListener(eventName, blockNoInteraction, true);
});

function handleViewportChange() {
  measureNoButton();
  if (noEscaped) applyEscapedPosition();
}

window.addEventListener('resize', handleViewportChange);
window.addEventListener('orientationchange', handleViewportChange);
if (window.visualViewport) {
  window.visualViewport.addEventListener('resize', handleViewportChange);
  window.visualViewport.addEventListener('scroll', handleViewportChange);
}

measureNoButton();
requestAnimationFrame(animateNoButton);

btnYes.addEventListener('click', () => {
  showStep('options');
});

function resetFoodStep() {
  state.foodChoice = null;
  document.querySelectorAll('.food-option').forEach((o) => o.classList.remove('selected'));
  foodOtherWrap.classList.add('hidden');
  confirmFoodBtn.classList.add('hidden');
  confirmFoodBtn.disabled = true;
  foodOtherInput.value = '';
}

function getDateTypeLabel() {
  if (state.dateType === 'Food Date' && state.foodChoice) {
    return `Food Date — ${state.foodChoice}`;
  }
  return state.dateType;
}

function goToCalendar() {
  document.getElementById('selected-date-type').textContent = `💝 ${getDateTypeLabel()}`;
  showStep('calendar');
  renderCalendar();
}

// Date options
document.querySelectorAll('.date-option').forEach((option) => {
  option.addEventListener('click', () => {
    document.querySelectorAll('.date-option').forEach((o) => o.classList.remove('selected'));
    option.classList.add('selected');
    state.dateType = option.dataset.date;
    state.foodChoice = null;

    setTimeout(() => {
      if (state.dateType === 'Food Date') {
        resetFoodStep();
        showStep('food');
        return;
      }
      goToCalendar();
    }, 400);
  });
});

// Food options
document.querySelectorAll('.food-option').forEach((option) => {
  option.addEventListener('click', () => {
    document.querySelectorAll('.food-option').forEach((o) => o.classList.remove('selected'));
    option.classList.add('selected');

    if (option.dataset.food === 'others') {
      foodOtherWrap.classList.remove('hidden');
      confirmFoodBtn.classList.remove('hidden');
      confirmFoodBtn.disabled = foodOtherInput.value.trim().length === 0;
      foodOtherInput.focus();
      return;
    }

    state.foodChoice = option.dataset.food;
    foodOtherWrap.classList.add('hidden');
    confirmFoodBtn.classList.add('hidden');
    foodOtherInput.value = '';

    setTimeout(goToCalendar, 400);
  });
});

foodOtherInput.addEventListener('input', () => {
  const hasText = foodOtherInput.value.trim().length > 0;
  confirmFoodBtn.disabled = !hasText;
});

foodOtherInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !confirmFoodBtn.disabled) {
    confirmFoodBtn.click();
  }
});

confirmFoodBtn.addEventListener('click', () => {
  const customFood = foodOtherInput.value.trim();
  if (!customFood) return;

  state.foodChoice = customFood;
  goToCalendar();
});

// Calendar
const monthNames = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function renderCalendar() {
  const daysContainer = document.getElementById('calendar-days');
  const monthYearEl = document.getElementById('month-year');
  monthYearEl.textContent = `${monthNames[state.currentMonth]} ${state.currentYear}`;

  daysContainer.innerHTML = '';

  const firstDay = new Date(state.currentYear, state.currentMonth, 1).getDay();
  const daysInMonth = new Date(state.currentYear, state.currentMonth + 1, 0).getDate();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = 0; i < firstDay; i++) {
    const empty = document.createElement('span');
    empty.className = 'cal-day empty';
    daysContainer.appendChild(empty);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const btn = document.createElement('button');
    btn.className = 'cal-day';
    btn.textContent = day;

    const dateObj = new Date(state.currentYear, state.currentMonth, day);
    dateObj.setHours(0, 0, 0, 0);

    if (dateObj < today) {
      btn.classList.add('past');
    }

    if (
      dateObj.getTime() === today.getTime()
    ) {
      btn.classList.add('today');
    }

    if (
      state.selectedDate &&
      dateObj.getTime() === state.selectedDate.getTime()
    ) {
      btn.classList.add('selected');
    }

    btn.addEventListener('click', () => {
      if (dateObj < today) return;
      state.selectedDate = dateObj;
      confirmDateBtn.disabled = false;
      renderCalendar();
    });

    daysContainer.appendChild(btn);
  }
}

document.getElementById('prev-month').addEventListener('click', () => {
  state.currentMonth--;
  if (state.currentMonth < 0) {
    state.currentMonth = 11;
    state.currentYear--;
  }
  renderCalendar();
});

document.getElementById('next-month').addEventListener('click', () => {
  state.currentMonth++;
  if (state.currentMonth > 11) {
    state.currentMonth = 0;
    state.currentYear++;
  }
  renderCalendar();
});

confirmDateBtn.addEventListener('click', async () => {
  if (!state.selectedDate || !state.dateType) return;

  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  const formattedDate = state.selectedDate.toLocaleDateString('en-US', options);

  document.getElementById('final-date-type').textContent = state.dateType;
  document.getElementById('final-date').textContent = formattedDate;

  const foodRow = document.getElementById('final-food-row');
  const foodEl = document.getElementById('final-food');
  if (state.dateType === 'Food Date' && state.foodChoice) {
    foodEl.textContent = state.foodChoice;
    foodRow.classList.remove('hidden');
  } else {
    foodRow.classList.add('hidden');
  }

  showStep('congrats');
  startFlowerShower();

  sendDateEmail({
    dateType: state.dateType,
    foodChoice: state.foodChoice || null,
    selectedDate: formattedDate,
  });
});

async function sendDateEmail(payload) {
  const accessKey = window.APP_CONFIG?.WEB3FORMS_ACCESS_KEY;
  if (!accessKey || accessKey === 'your_access_key_here') {
    console.warn('Web3Forms access key not configured in config.js');
    return;
  }

  const foodLine = payload.foodChoice ? `\nCraving: ${payload.foodChoice}` : '';
  const message = [
    'She said YES to a date!',
    '',
    `Date type: ${payload.dateType}`,
    foodLine,
    `When: ${payload.selectedDate}`,
  ]
    .filter(Boolean)
    .join('\n');

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: 'Date Confirmed - She Said Yes!',
        name: 'Date Invitation',
        email: 'ashikul005@gmail.com',
        date_type: payload.dateType,
        food_choice: payload.foodChoice || 'N/A',
        selected_date: payload.selectedDate,
        message,
      }),
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      console.error('Web3Forms error:', data);
    }
  } catch (error) {
    console.error('Could not send date notification:', error);
  }
}

function startFlowerShower() {
  const container = document.querySelector('.flower-shower');
  const emojis = ['🌸', '🌹', '💐', '🌺', '💖', '💕', '✨', '🌷'];

  for (let i = 0; i < 40; i++) {
    setTimeout(() => {
      const particle = document.createElement('span');
      particle.className = 'flower-particle';
      particle.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.animationDuration = `${3 + Math.random() * 4}s`;
      particle.style.animationDelay = `${Math.random() * 0.5}s`;
      container.appendChild(particle);

      setTimeout(() => particle.remove(), 7000);
    }, i * 120);
  }

  setInterval(() => {
    if (!steps.congrats.classList.contains('active')) return;
    const particle = document.createElement('span');
    particle.className = 'flower-particle';
    particle.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.animationDuration = `${3 + Math.random() * 3}s`;
    container.appendChild(particle);
    setTimeout(() => particle.remove(), 6000);
  }, 800);
}

// Background floating hearts
function createFloatingHearts() {
  const container = document.querySelector('.floating-hearts');
  const hearts = ['💕', '💖', '💗', '💝', '❤️'];

  for (let i = 0; i < 12; i++) {
    const heart = document.createElement('span');
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.cssText = `
      position: absolute;
      font-size: ${0.8 + Math.random() * 1.2}rem;
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      opacity: ${0.08 + Math.random() * 0.12};
      animation: float ${6 + Math.random() * 6}s ease-in-out infinite;
      animation-delay: ${Math.random() * 5}s;
    `;
    container.appendChild(heart);
  }
}

createFloatingHearts();

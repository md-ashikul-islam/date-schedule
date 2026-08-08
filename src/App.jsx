import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useRef, useState } from 'react';
import { WEB3FORMS_ACCESS_KEY } from './config';
import NoButton from './NoButton';
import CelebratingStickmen from './CelebratingStickmen';
import RippleHeart from './RippleHeart';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const DATES = [
  {
    id: 'Movie Date',
    kicker: 'Cinema',
    title: 'Movie Date',
    desc: 'Lights dim, popcorn ready, just us',
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'Home Movie Date',
    kicker: 'Home',
    title: 'Home Movie Date',
    desc: 'Blankets, your favorite film, cuddles',
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'Food Date',
    kicker: 'Dinner',
    title: 'Food Date',
    desc: 'A table for two, and all the time we want',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'Custom Date',
    kicker: 'Your idea',
    title: 'Custom',
    desc: 'Tell me exactly what you want us to do',
    image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=900&q=80',
  },
];

const FOODS = [
  { id: 'Thai food', title: 'Thai food', image: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&w=600&q=80' },
  { id: 'Pizza', title: 'Pizza', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80' },
  { id: 'Steak', title: 'Steak', image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=600&q=80' },
  { id: 'Burger', title: 'Burger', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80' },
  { id: 'Sushi', title: 'Sushi', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80' },
  { id: 'others', title: 'Surprise me', image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=600&q=80' },
];

const page = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.4 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

function Card({ children, wide }) {
  return (
    <motion.article
      variants={page}
      initial="initial"
      animate="animate"
      exit="exit"
      className={`relative w-full ${wide ? 'max-w-[440px]' : 'max-w-[540px]'} rounded-[24px] bg-white px-4 py-6 shadow-[0_24px_80px_rgba(90,40,50,0.12)] ring-1 ring-black/5 sm:rounded-[32px] sm:px-8 sm:py-9`}
    >
      {children}
    </motion.article>
  );
}

function BackButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="mb-3 inline-flex min-h-11 items-center gap-1 text-sm font-medium text-ink-soft"
    >
      ← Back
    </button>
  );
}

function previousStep(current, dateType) {
  if (current === 'options') return 'question';
  if (current === 'food' || current === 'custom') return 'options';
  if (current === 'calendar') {
    if (dateType === 'Food Date') return 'food';
    if (dateType === 'Custom Date') return 'custom';
    return 'options';
  }
  if (current === 'congrats') return 'calendar';
  return 'question';
}

function PrimaryButton({ children, disabled, onClick, className = '' }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex h-[52px] items-center justify-center rounded-full bg-rose px-7 text-[15px] font-medium text-ivory transition hover:bg-rose-deep disabled:cursor-not-allowed disabled:opacity-40 ${className}`}
    >
      {children}
    </button>
  );
}

async function sendDateEmail({ dateType, foodChoice, selectedDate }) {
  if (!WEB3FORMS_ACCESS_KEY) return;

  const message = [
    'Bristy said YES to a date!',
    '',
    `Date type: ${dateType}`,
    foodChoice ? `Craving: ${foodChoice}` : '',
    `When: ${selectedDate}`,
  ]
    .filter(Boolean)
    .join('\n');

  const form = new FormData();
  form.append('access_key', WEB3FORMS_ACCESS_KEY);
  form.append('subject', 'Bristy said yes to a date!');
  form.append('from_name', 'Date Invitation App');
  form.append('name', 'Bristy said Yes');
  form.append('email', 'ashikul005@gmail.com');
  form.append('message', message);

  try {
    await fetch('https://api.web3forms.com/submit', { method: 'POST', body: form });
  } catch (error) {
    console.error('Could not send date notification:', error);
  }
}

export default function App() {
  const [step, setStep] = useState('question');
  const [showNoHint, setShowNoHint] = useState(false);
  const [dateType, setDateType] = useState(null);
  const [customIdea, setCustomIdea] = useState('');
  const [foodChoice, setFoodChoice] = useState(null);
  const [otherFood, setOtherFood] = useState('');
  const [selectedDate, setSelectedDate] = useState(null);
  const [cursor, setCursor] = useState(() => {
    const now = new Date();
    return { month: now.getMonth(), year: now.getFullYear() };
  });
  const ignoreNextHistory = useRef(false);
  const emailedRef = useRef(false);

  const calendarDays = useMemo(() => {
    const firstDay = new Date(cursor.year, cursor.month, 1).getDay();
    const daysInMonth = new Date(cursor.year, cursor.month + 1, 0).getDate();
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const cells = [];

    for (let i = 0; i < firstDay; i += 1) cells.push({ empty: true, key: `e-${i}` });

    for (let day = 1; day <= daysInMonth; day += 1) {
      const date = new Date(cursor.year, cursor.month, day);
      date.setHours(0, 0, 0, 0);
      cells.push({
        key: date.toISOString(),
        day,
        date,
        past: date < today,
        today: date.getTime() === today.getTime(),
        selected: selectedDate && date.getTime() === selectedDate.getTime(),
      });
    }
    return cells;
  }, [cursor, selectedDate]);

  function chooseDateType(type) {
    setDateType(type);
    setFoodChoice(null);
    setOtherFood('');
    setCustomIdea('');
    setTimeout(() => {
      if (type === 'Food Date') setStep('food');
      else if (type === 'Custom Date') setStep('custom');
      else setStep('calendar');
    }, 280);
  }

  function confirmCustomDate() {
    const value = customIdea.trim();
    if (!value) return;
    setStep('calendar');
  }

  function chooseFood(id) {
    if (id === 'others') {
      setFoodChoice('others');
      return;
    }
    setFoodChoice(id);
    setTimeout(() => setStep('calendar'), 280);
  }

  function confirmCustomFood() {
    const value = otherFood.trim();
    if (!value) return;
    setFoodChoice(value);
    setStep('calendar');
  }

  function confirmDate() {
    if (!selectedDate || !dateType) return;
    const formatted = selectedDate.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    setStep('congrats');
    if (!emailedRef.current) {
      emailedRef.current = true;
      sendDateEmail({
        dateType: dateType === 'Custom Date' && customIdea.trim()
          ? `Custom Date — ${customIdea.trim()}`
          : dateType,
        foodChoice: dateType === 'Food Date' ? foodChoice : null,
        selectedDate: formatted,
      });
    }
  }

  function goBack() {
    ignoreNextHistory.current = true;
    setStep((current) => previousStep(current, dateType));
  }

  useEffect(() => {
    if (ignoreNextHistory.current) {
      ignoreNextHistory.current = false;
      return;
    }
    if (step === 'question') return;
    window.history.pushState({ step }, '');
  }, [step]);

  useEffect(() => {
    function onPopState() {
      ignoreNextHistory.current = true;
      setStep((current) => {
        if (current === 'question') return current;
        return previousStep(current, dateType);
      });
    }
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [dateType]);

  const dateLabel =
    dateType === 'Custom Date' && customIdea.trim()
      ? `Custom — ${customIdea.trim()}`
      : dateType === 'Food Date' && foodChoice && foodChoice !== 'others'
        ? `${dateType} — ${foodChoice}`
        : dateType;

  return (
    <div className="relative min-h-dvh overflow-x-hidden px-3 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-4 sm:pb-10">
      <div className="pointer-events-none fixed inset-0 z-0 bg-[#faf3ee]">
        <div className="absolute -left-24 -top-16 h-[28rem] w-[28rem] rounded-full bg-[#f0c8c4]/80 blur-[100px]" />
        <div className="absolute -right-20 top-24 h-[24rem] w-[24rem] rounded-full bg-[#e8d0ea]/70 blur-[100px]" />
        <div className="absolute -bottom-24 left-[20%] h-[26rem] w-[26rem] rounded-full bg-[#f4dcc0]/80 blur-[100px]" />
      </div>

      {step === 'question' && showNoHint && (
        <img src="/no.gif" alt="" className="no-float-gif" />
      )}

      <main className="relative z-10 mx-auto flex min-h-[calc(100dvh-1.5rem)] w-full max-w-xl items-start justify-center sm:items-center">
        <AnimatePresence mode="wait">
          {step === 'question' && (
            <Card key="question">
              <div className="mb-1 flex justify-center">
                <RippleHeart />
              </div>
              <p className="text-center font-serif text-base italic text-gold sm:text-lg">For my Bou</p>
              <h1 className="mt-1 text-center font-serif text-5xl font-medium italic leading-none text-ink sm:text-7xl">
                Bristy
              </h1>
              <p className="mx-auto mt-5 max-w-sm text-center font-serif text-xl leading-snug text-ink sm:mt-6 sm:text-[1.35rem]">
                Will you go on a date with me?
              </p>
              <p className="mx-auto mt-3 max-w-md text-center text-sm font-light leading-relaxed text-ink-soft sm:mt-4 sm:text-[15px]">
                I keep thinking about a slow peaceful day with you - no rush, no noise,
                just us. Let me take you somewhere that feels like ours.
              </p>
              <p className="mx-auto mt-3 max-w-md text-center text-[13px] italic text-ink-soft/80">
                And yes, I&apos;ll bet you 5000 taka you can&apos;t press no.
              </p>
              <div className="mt-6 flex flex-col items-stretch gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center">
                <PrimaryButton className="w-full sm:w-auto" onClick={() => setStep('options')}>
                  Yes, my love
                </PrimaryButton>
                <NoButton onHint={() => setShowNoHint(true)} />
              </div>
              {showNoHint && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-5 text-center font-serif italic text-rose"
                >
                  That one was never meant for you, Bristy.
                </motion.p>
              )}
            </Card>
          )}

          {step === 'options' && (
            <Card key="options">
              <BackButton onClick={goBack} />
              <p className="text-center text-[11px] font-semibold uppercase tracking-[0.28em] text-rose">Pick one</p>
              <h2 className="mt-2 text-center font-serif text-2xl text-ink sm:text-3xl">Your kind of date, Bristy</h2>
              <p className="mt-2 text-center text-sm text-ink-soft">Tell me what your heart wants</p>
              <div className="mt-5 space-y-3 sm:mt-6 sm:space-y-4">
                {DATES.map((item, index) => (
                  <motion.button
                    key={item.id}
                    type="button"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0, transition: { delay: index * 0.08 } }}
                    onClick={() => chooseDateType(item.id)}
                    className={`group w-full overflow-hidden rounded-[22px] text-left shadow-sm ring-2 transition hover:-translate-y-0.5 hover:shadow-lg ${
                      dateType === item.id ? 'ring-rose' : 'ring-transparent'
                    }`}
                  >
                    <span className="relative block h-32 overflow-hidden sm:h-44">
                      <img
                        src={item.image}
                        alt=""
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                      <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                      <span className="absolute bottom-3 left-4 right-4 text-white">
                        <span className="block font-serif text-[13px] italic text-white/80">{item.kicker}</span>
                        <span className="block font-serif text-xl leading-tight sm:text-2xl">{item.title}</span>
                      </span>
                    </span>
                    <span className="block bg-white px-4 py-3 text-sm text-ink-soft">{item.desc}</span>
                  </motion.button>
                ))}
              </div>
            </Card>
          )}

          {step === 'custom' && (
            <Card key="custom">
              <BackButton onClick={goBack} />
              <p className="text-center text-[11px] font-semibold uppercase tracking-[0.28em] text-rose">Your idea</p>
              <h2 className="mt-2 text-center font-serif text-2xl text-ink sm:text-3xl">What do you want to do, Bristy?</h2>
              <p className="mt-2 text-center text-sm text-ink-soft">A walk, a drive, a picnic — anything you&apos;re dreaming of.</p>
              <label htmlFor="custom-idea" className="mt-6 mb-2 block text-left text-xs font-semibold uppercase tracking-[0.16em] text-rose">
                Tell me your date
              </label>
              <textarea
                id="custom-idea"
                value={customIdea}
                onChange={(e) => setCustomIdea(e.target.value)}
                placeholder="e.g. sunset walk by the lake, bookstore and coffee..."
                maxLength={160}
                rows={4}
                className="w-full resize-none rounded-2xl border border-ink/20 bg-white px-4 py-3 text-[15px] leading-relaxed text-ink outline-none ring-rose/30 focus:ring-4"
              />
              <PrimaryButton
                className="mt-4 w-full"
                disabled={!customIdea.trim()}
                onClick={confirmCustomDate}
              >
                Continue
              </PrimaryButton>
            </Card>
          )}

          {step === 'food' && (
            <Card key="food">
              <BackButton onClick={goBack} />
              <p className="text-center text-[11px] font-semibold uppercase tracking-[0.28em] text-rose">Menu for two</p>
              <h2 className="mt-2 text-center font-serif text-2xl text-ink sm:text-3xl">What are you craving, Bristy?</h2>
              <p className="mt-2 text-center text-sm text-ink-soft">Whatever you want — I&apos;ll make it happen</p>
              <div className="mt-6 grid grid-cols-2 gap-3">
                {FOODS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => chooseFood(item.id)}
                    className={`group overflow-hidden rounded-2xl text-left ring-2 transition hover:-translate-y-0.5 ${
                      foodChoice === item.id ? 'ring-rose' : 'ring-transparent'
                    }`}
                  >
                    <span className="relative block h-24 overflow-hidden sm:h-28">
                      <img
                        src={item.image}
                        alt=""
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                      <span className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />
                      <span className="absolute bottom-2 left-2.5 font-serif text-base text-white sm:bottom-2.5 sm:left-3 sm:text-lg">{item.title}</span>
                    </span>
                  </button>
                ))}
              </div>
              {foodChoice === 'others' && (
                <div className="mt-4 text-left">
                  <label htmlFor="food-other" className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-rose">
                    Tell me what you&apos;re craving
                  </label>
                  <input
                    id="food-other"
                    value={otherFood}
                    onChange={(e) => setOtherFood(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && confirmCustomFood()}
                    placeholder="tacos, pasta, biryani..."
                    maxLength={80}
                    className="w-full rounded-2xl border border-ink bg-white px-4 py-3 outline-none ring-rose/30 focus:ring-4"
                  />
                  <PrimaryButton
                    className="mt-4 w-full"
                    disabled={!otherFood.trim()}
                    onClick={confirmCustomFood}
                  >
                    Continue
                  </PrimaryButton>
                </div>
              )}
            </Card>
          )}

          {step === 'calendar' && (
            <Card key="calendar" wide>
              <BackButton onClick={goBack} />
              <p className="text-center text-[11px] font-semibold uppercase tracking-[0.28em] text-rose">Save the day</p>
              <h2 className="mt-2 text-center font-serif text-2xl text-ink sm:text-3xl">When works for you, Bristy?</h2>
              <p className="mt-2 text-center text-sm text-ink-soft">Pick a day. I&apos;ll be counting down to it.</p>
              <p className="mt-4 text-center text-sm font-semibold text-rose">{dateLabel}</p>
              <div className="mt-4 rounded-2xl border border-stone-line bg-white/70 p-2 sm:p-3">
                <div className="mb-3 flex items-center justify-between">
                  <button
                    type="button"
                    className="grid h-10 w-10 place-items-center rounded-full bg-stone-page text-xl"
                    onClick={() =>
                      setCursor((c) =>
                        c.month === 0 ? { month: 11, year: c.year - 1 } : { month: c.month - 1, year: c.year }
                      )
                    }
                    aria-label="Previous month"
                  >
                    ‹
                  </button>
                  <h3 className="px-1 text-center font-serif text-base sm:text-lg">
                    {MONTHS[cursor.month]} {cursor.year}
                  </h3>
                  <button
                    type="button"
                    className="grid h-10 w-10 place-items-center rounded-full bg-stone-page text-xl"
                    onClick={() =>
                      setCursor((c) =>
                        c.month === 11 ? { month: 0, year: c.year + 1 } : { month: c.month + 1, year: c.year }
                      )
                    }
                    aria-label="Next month"
                  >
                    ›
                  </button>
                </div>
                <div className="mb-1 grid grid-cols-7 gap-0.5 text-center text-[10px] font-semibold uppercase tracking-wide text-ink-faint sm:gap-1">
                  {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
                    <span key={`${d}-${i}`}>{d}</span>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-0.5 sm:gap-1">
                  {calendarDays.map((cell) =>
                    cell.empty ? (
                      <span key={cell.key} className="min-h-10 sm:aspect-square" />
                    ) : (
                      <button
                        key={cell.key}
                        type="button"
                        disabled={cell.past}
                        onClick={() => setSelectedDate(cell.date)}
                        className={`min-h-10 rounded-lg text-sm font-semibold sm:aspect-square sm:rounded-xl ${
                          cell.selected
                            ? 'bg-rose text-white'
                            : cell.today
                              ? 'text-rose ring-1 ring-rose'
                              : cell.past
                                ? 'cursor-not-allowed text-ink-faint'
                                : 'text-ink hover:bg-stone-page'
                        }`}
                      >
                        {cell.day}
                      </button>
                    )
                  )}
                </div>
              </div>
              <PrimaryButton className="mt-5 w-full" disabled={!selectedDate} onClick={confirmDate}>
                Lock it in
              </PrimaryButton>
            </Card>
          )}

          {step === 'congrats' && (
            <Card key="congrats">
              <BackButton onClick={goBack} />
              <Petals />
              <div className="relative z-10">
                <CelebratingStickmen />
                <h1 className="text-center font-serif text-3xl italic text-ink sm:text-4xl">It&apos;s a date, Bristy!</h1>
                <p className="mt-3 text-center text-ink-soft">
                  I can&apos;t wait to spend this with you. Thank you for saying yes.
                </p>
                <div className="mt-5 space-y-3 rounded-2xl border border-stone-line bg-white/70 px-4 py-4 text-left">
                  <Detail label="Our date" value={dateType === 'Custom Date' ? 'Custom' : dateType} />
                  {dateType === 'Custom Date' && customIdea.trim() && (
                    <Detail label="Your idea" value={customIdea.trim()} />
                  )}
                  {dateType === 'Food Date' && foodChoice && foodChoice !== 'others' && (
                    <Detail label="Craving" value={foodChoice} />
                  )}
                  <Detail
                    label="When"
                    value={selectedDate?.toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  />
                </div>
                <p className="mt-5 text-center font-serif text-lg italic text-ink">
                  Bristy, you make every ordinary day feel like something worth dressing up for.
                </p>
              </div>
            </Card>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

function Detail({ label, value }) {
  return (
    <p>
      <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-rose">{label}</span>
      <span className="text-ink">{value}</span>
    </p>
  );
}

function Petals() {
  const bits = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        delay: Math.random() * 1.4,
        duration: 3.2 + Math.random() * 2.4,
        color: i % 2 === 0 ? '#8b3a4a' : '#c9a36a',
      })),
    []
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[28px]">
      {bits.map((bit) => (
        <motion.span
          key={bit.id}
          className="absolute top-0 h-3 w-2.5 rounded-full"
          style={{ left: bit.left, background: bit.color }}
          initial={{ y: -12, opacity: 0.9, rotate: 0 }}
          animate={{ y: 420, opacity: 0.2, rotate: 200 }}
          transition={{ duration: bit.duration, delay: bit.delay, repeat: Infinity, ease: 'linear' }}
        />
      ))}
    </div>
  );
}

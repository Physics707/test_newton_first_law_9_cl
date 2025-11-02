// Вопросы — по 10 на каждый вариант
const questions = {
  1: [
    { text: "Свойство тела сохранять состояние покоя или равномерного прямолинейного движения называется:", options: ["Инертностью", "Инерцией", "Силой тяжести", "Импульсом"], correct: 1 },
    { text: "Система отсчёта, связанная с Землёй, считается:", options: ["Неинерциальной", "Инерциальной", "Ускоренной", "Неподвижной"], correct: 1 },
    { text: "Какая из систем отсчёта является неинерциальной?", options: ["Поезд, движущийся равномерно", "Автомобиль, тормозящий у светофора", "Спутник на орбите (приближённо)", "Лаборатория на Земле"], correct: 1 },
    { text: "Если равнодействующая всех сил, действующих на тело, равна нулю, то тело:", options: ["Обязательно покоится", "Движется с ускорением", "Движется равномерно или покоится", "Падает"], correct: 2 },
    { text: "Первый закон Ньютона гласит:", options: ["F = ma", "Действие равно противодействию", "Тело сохраняет состояние покоя или равномерного прямолинейного движения, если на него не действуют другие тела", "Импульс сохраняется при замкнутой системе"], correct: 2 },
    { text: "В инерциальной системе отсчёта тело движется равномерно. Что можно сказать о силах, действующих на него?", options: ["Сумма всех сил равна нулю", "На тело не действуют никакие силы", "Сила тяжести компенсируется трением", "Тело находится в состоянии невесомости"], correct: 0 },
    { text: "Тело массой 2 кг движется равномерно по горизонтальной поверхности. Чему равна равнодействующая всех сил, действующих на тело?", options: ["0 Н", "2 Н", "20 Н", "40 Н"], correct: 0 },
    { text: "Автомобиль движется по прямой со скоростью 60 км/ч без ускорения. Какова сумма всех горизонтальных сил, действующих на него?", options: ["Равна силе тяги", "Равна силе трения", "Равна нулю", "Равна весу автомобиля"], correct: 2 },
    { text: "На тело действуют две силы: 10 Н вправо и 10 Н влево. Как движется тело, если оно изначально покоилось?", options: ["Останется в покое", "Движется вправо", "Движется влево", "Движется с ускорением"], correct: 0 },
    { text: "Космический корабль в межзвёздном пространстве выключил двигатели. Что будет происходить с кораблём?", options: ["Остановится через несколько минут", "Будет двигаться равномерно и прямолинейно", "Начнёт вращаться", "Будет падать на ближайшую звезду"], correct: 1 }
  ],
  2: [
    { text: "Явление сохранения скорости тела при отсутствии действия других тел называется:", options: ["Инертностью", "Инерцией", "Импульсом", "Ускорением"], correct: 1 },
    { text: "В каком случае закон инерции НЕ выполняется?", options: ["В самолёте, летящем равномерно", "В лифте, ускоряющемся вверх", "На Земле при обычных условиях", "В космосе"], correct: 1 },
    { text: "Сила трения компенсируется силой тяги. Как движется тело?", options: ["С ускорением", "Замедленно", "Равномерно", "Остановится"], correct: 2 },
    { text: "Если тело движется с постоянной скоростью, то сумма проекций всех сил на ось X равна:", options: ["F", "mg", "0", "μN"], correct: 2 },
    { text: "Какое утверждение верно?", options: ["Инертность — это явление", "Инерция — это свойство", "Инертность — это свойство, инерция — явление", "Эти понятия идентичны"], correct: 2 },
    { text: "Первый закон Ньютона справедлив только в:", options: ["Любых системах отсчёта", "Неинерциальных системах", "Инерциальных системах", "Вращающихся системах"], correct: 2 },
    { text: "Тело массой 5 кг движется равномерно по горизонтали. Чему равна сила тяжести, действующая на тело? (g = 10 м/с²)", options: ["0 Н", "5 Н", "50 Н", "500 Н"], correct: 2 },
    { text: "На тело действуют три силы: 30 Н вправо, 20 Н влево и 10 Н влево. Как движется тело?", options: ["Равномерно", "С ускорением вправо", "С ускорением влево", "Покоится"], correct: 0 },
    { text: "Пассажир в автобусе резко наклонился вперёд. Какое физическое явление это демонстрирует?", options: ["Трение", "Инерцию", "Вес", "Ускорение"], correct: 1 },
    { text: "Тело в космосе движется со скоростью 10 000 м/с. На него не действуют силы. Через час его скорость будет:", options: ["0 м/с", "5 000 м/с", "10 000 м/с", "20 000 м/с"], correct: 2 }
  ]
};

let state = {
  studentName: '',
  class: '',
  variant: null,
  currentQuestionIndex: 0,
  answers: [],
  score: 0,
  timer: null,
  timePerQuestion: 90,
  timeLeft: 90,
  testActive: false
};

// DOM
const startScreen = document.getElementById('start-screen');
const testContainer = document.getElementById('test-container');
const resultScreen = document.getElementById('result-screen');
const studentForm = document.getElementById('student-form');
const timerEl = document.getElementById('timer');
const progressBar = document.getElementById('progress-bar');
const progressText = document.getElementById('progress');
const questionEl = document.getElementById('question');
const answersEl = document.getElementById('answers');
const nextBtn = document.getElementById('next-btn');
const resultInfo = document.getElementById('result-info');
const submitBtn = document.getElementById('submit-results');

// Звуки
const audioSelect = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-select-click-1109.mp3');
const audioSubmit = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-game-win-201.mp3');

// ЗАМЕНИТЕ НА СВОЙ URL!
const GAS_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbxOcbRt0AYBhsFtsolJEhcgalggr9Ae7lNsNfiOQn6mXh0mqdmULEnELzLpLOdBcgQK/exec';

// Античит
let visibilityChangeDetected = false;
document.addEventListener('visibilitychange', () => {
  if (document.hidden && state.testActive) {
    visibilityChangeDetected = true;
    alert('Тест завершён из-за переключения вкладки.');
    endTest();
  }
});

function endTest() {
  state.testActive = false;
  if (state.timer) clearInterval(state.timer);
  calculateScore();
  showResults();
}

// Обработка формы
studentForm.addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('studentName').value.trim();
  const klass = document.getElementById('classSelect').value;
  const variant = parseInt(document.getElementById('variantSelect').value);
  if (!name || !klass || !variant) return alert('Заполните все поля.');

  state.studentName = name;
  state.class = klass;
  state.variant = variant;

  startScreen.classList.add('hidden');
  testContainer.classList.remove('hidden');
  state.testActive = true;
  loadQuestion();
});

// Загрузка вопроса
function loadQuestion() {
  if (state.currentQuestionIndex >= questions[state.variant].length) {
    calculateScore();
    showResults();
    return;
  }

  const q = questions[state.variant][state.currentQuestionIndex];
  questionEl.textContent = `${state.currentQuestionIndex + 1}. ${q.text}`;
  progressText.textContent = `Вопрос ${state.currentQuestionIndex + 1} из ${questions[state.variant].length}`;
  const progressPercent = (state.currentQuestionIndex / questions[state.variant].length) * 100;
  progressBar.style.width = `${progressPercent}%`;

  answersEl.innerHTML = '';
  q.options.forEach((opt, idx) => {
    const div = document.createElement('div');
    div.className = 'answer-option';
    div.textContent = opt;
    div.onclick = () => selectAnswer(idx);
    answersEl.appendChild(div);
  });

  state.timeLeft = state.timePerQuestion;
  updateTimer();
  if (state.timer) clearInterval(state.timer);
  state.timer = setInterval(() => {
    state.timeLeft--;
    updateTimer();
    if (state.timeLeft <= 0) nextQuestion();
  }, 1000);
}

function updateTimer() {
  const m = Math.floor(state.timeLeft / 60);
  const s = state.timeLeft % 60;
  timerEl.textContent = `${m}:${s < 10 ? '0' : ''}${s}`;
}

let selectedAnswer = null;
function selectAnswer(idx) {
  audioSelect.play().catch(() => {});
  selectedAnswer = idx;
  document.querySelectorAll('.answer-option').forEach((el, i) => {
    el.classList.toggle('selected', i === idx);
  });
  nextBtn.disabled = false;
}

// Следующий вопрос
nextBtn.addEventListener('click', nextQuestion);
function nextQuestion() {
  state.answers.push(selectedAnswer !== null ? selectedAnswer : -1);
  state.currentQuestionIndex++;
  selectedAnswer = null;
  nextBtn.disabled = true;
  loadQuestion();
}

// Подсчёт баллов
function calculateScore() {
  state.score = 0;
  const qList = questions[state.variant];
  for (let i = 0; i < qList.length; i++) {
    if (state.answers[i] === qList[i].correct) state.score++;
  }
}

// Показ результатов
function showResults() {
  testContainer.classList.add('hidden');
  resultScreen.classList.remove('hidden');
  state.testActive = false;
  if (state.timer) clearInterval(state.timer);

  resultInfo.innerHTML = `
    <p><strong>ФИ:</strong> ${state.studentName}</p>
    <p><strong>Класс:</strong> ${state.class}</p>
    <p><strong>Вариант:</strong> ${state.variant}</p>
    <p><strong>Баллы:</strong> ${state.score} из ${questions[state.variant].length}</p>
    <p><strong>Статус:</strong> ${visibilityChangeDetected ? 'Попытка прервана (античитинг)' : 'Завершено'}</p>
  `;
}

// Отправка
submitBtn.addEventListener('click', async () => {
  if (submitBtn.disabled) return;
  submitBtn.disabled = true;
  submitBtn.textContent = 'Отправка...';
  audioSubmit.play().catch(() => {});

  const data = {
    timestamp: new Date().toISOString(),
    name: state.studentName,
    class: state.class,
    variant: state.variant,
    score: state.score,
    total: questions[state.variant].length,
    status: visibilityChangeDetected ? 'aborted' : 'completed'
  };

  try {
    const res = await fetch(GAS_WEB_APP_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (res.ok) {
      alert('✅ Результаты успешно отправлены!');
      submitBtn.textContent = 'Отправлено';
    } else throw new Error('HTTP ' + res.status);
  } catch (err) {
    console.error(err);
    alert('❌ Ошибка отправки. Проверьте URL и интернет.');
    submitBtn.disabled = false;
    submitBtn.textContent = 'Повторить';
  }
});
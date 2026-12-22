const questions = [
  { q: "Какая планета Солнечной системы самая большая?", a: ["Сатурн", "Юпитер", "Нептун"], c: 1, e: "Юпитер: его диаметр почти 140 000 км." },
  { q: "Сколько примерно летит свет от Солнца до Земли?", a: ["8 минут", "8 секунд", "8 часов"], c: 0, e: "Около 8 минут 20 секунд." },
  { q: "Как называется наша галактика?", a: ["Андромеда", "Млечный Путь", "Треугольник"], c: 1, e: "Мы живём внутри Млечного Пути." },
  { q: "Какая планета самая горячая?", a: ["Меркурий", "Венера", "Марс"], c: 1, e: "Венера: из-за плотной атмосферы там около +465 °C, даже жарче, чем на Меркурии." },
  { q: "Что такое горизонт событий?", a: ["Край Солнечной системы", "Граница чёрной дыры, откуда нет возврата", "Линия, где небо касается земли"], c: 1, e: "Пересёкшее её не может вернуться, даже свет." },
  { q: "Какая крупная галактика ближе всего к Млечному Пути?", a: ["Андромеда", "Вихрь", "Сомбреро"], c: 0, e: "Андромеда находится в 2,5 млн световых лет от нас." },
  { q: "Какая планета вращается «лёжа на боку»?", a: ["Уран", "Земля", "Юпитер"], c: 0, e: "Ось Урана наклонена почти на 98°." },
  { q: "В каком году показали первое изображение чёрной дыры?", a: ["1999", "2019", "2005"], c: 1, e: "В 2019 году: это была чёрная дыра в галактике M87." }
];
const box = document.getElementById("quiz");
let i = 0, score = 0, answered = false;

function show() {
  if (i >= questions.length) return finish();
  const q = questions[i];
  answered = false;
  box.innerHTML =
    '<div class="progress mb-4" role="progressbar" aria-label="Прогресс" aria-valuenow="' + i + '" aria-valuemin="0" aria-valuemax="' + questions.length + '">' +
    '<div class="progress-bar" style="width:' + (i / questions.length * 100) + '%"></div></div>' +
    '<p class="mb-1">Вопрос ' + (i + 1) + ' из ' + questions.length + '</p>' +
    '<h2 class="h4 mb-4">' + q.q + '</h2>' +
    '<div class="d-grid gap-2">' + q.a.map(function (t, n) {
      return '<button type="button" class="btn opt" data-n="' + n + '">' + t + '</button>';
    }).join("") + '</div>' +
    '<p id="fb" class="mt-4 mb-0" aria-live="polite"></p>' +
    '<button type="button" id="next" class="btn btn-amber mt-3 d-none">Дальше</button>';
}

function finish() {
  const text = score >= 7 ? "Ты настоящий астроном!" : score >= 4 ? "Хороший результат, но есть что почитать." : "Загляни в разделы сайта и попробуй ещё раз.";
  box.innerHTML = '<h2 class="h3">Твой результат: ' + score + ' из ' + questions.length + '</h2>' +
    '<p class="my-3">' + text + '</p><button type="button" id="again" class="btn btn-amber">Пройти ещё раз</button>';
}

box.addEventListener("click", function (e) {
  const opt = e.target.closest(".opt");
  if (opt && !answered) {
    answered = true;
    const q = questions[i], n = Number(opt.dataset.n), ok = n === q.c;
    if (ok) score++;
    opt.classList.add(ok ? "correct" : "wrong");
    box.querySelectorAll(".opt")[q.c].classList.add("correct");
    box.querySelectorAll(".opt").forEach(function (b) { b.disabled = true; });
    document.getElementById("fb").textContent = (ok ? "Верно! " : "Не совсем. ") + q.e;
    document.getElementById("next").classList.remove("d-none");
  } else if (e.target.id === "next") {
    i++; show();
  } else if (e.target.id === "again") {
    i = 0; score = 0; show();
  }
});
show();

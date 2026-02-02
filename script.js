var message = document.getElementById('message');
var redBtn = document.getElementById('redBtn');
var yellowBtn = document.getElementById('yellowBtn');
var greenBtn = document.getElementById('greenBtn');

redBtn.addEventListener('click', function () {
  message.textContent = 'Пж остановитесь';
});

yellowBtn.addEventListener('click', function () {
  message.textContent = 'Ожидайте';
});

greenBtn.addEventListener('click', function () {
  message.textContent = 'Можите идти';
});

// Лабораторная работа № 7. Валидация данных на стороне клиента.
'use strict';

const feedbackForm = document.querySelector('#feedback-form');
const feedbackResult = document.querySelector('#feedback-result');

if (feedbackForm && feedbackResult) {
  const fields = {
    name: feedbackForm.elements.namedItem('name'),
    email: feedbackForm.elements.namedItem('email'),
    rating: feedbackForm.elements.namedItem('rating'),
    message: feedbackForm.elements.namedItem('message')
  };
  const rules = {
    name(value) {
      return /^[\p{L}][\p{L}\s-]{1,39}$/u.test(value)
        ? '' : 'Введите имя (2–40 букв, допустимы пробелы и дефис).';
    },
    email(value) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
        ? '' : 'Введите корректный адрес электронной почты.';
    },
    rating(value) {
      const n = Number(value);
      return value !== '' && Number.isInteger(n) && n >= 1 && n <= 5
        ? '' : 'Введите целое число от 1 до 5.';
    },
    message(value) {
      return value.length >= 10 && value.length <= 500
        ? '' : 'Введите сообщение длиной от 10 до 500 символов.';
    }
  };

  function validateField(key) {
    const field = fields[key];
    const error = rules[key](field.value.trim());
    field.classList.toggle('is-invalid', Boolean(error));
    field.setAttribute('aria-invalid', String(Boolean(error)));
    document.querySelector(`#feedback-error-${key}`).textContent = error;
    return !error;
  }

  feedbackForm.addEventListener('submit', event => {
    event.preventDefault();
    const valid = Object.keys(fields).map(validateField).every(Boolean);
    feedbackResult.hidden = !valid;
    if (!valid) {
      Object.values(fields).find(field => field.classList.contains('is-invalid'))?.focus();
      return;
    }
    feedbackResult.textContent = `Имя: ${fields.name.value.trim()}\nЭлектронная почта: ${fields.email.value.trim()}\nОценка: ${fields.rating.value.trim()}\nСообщение: ${fields.message.value.trim()}`;
  });

  Object.keys(fields).forEach(key => {
    fields[key].addEventListener('input', () => {
      feedbackResult.hidden = true;
      if (fields[key].classList.contains('is-invalid')) validateField(key);
    });
  });
}

// Первая форма: проверку полей выполняет сам браузер с помощью HTML5.
const callbackForm = document.querySelector('#callback-form');
const callbackResult = document.querySelector('#callback-result');

callbackForm.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(callbackForm);
  callbackResult.textContent =
    'Имя: ' + data.get('name') + '\nТелефон: ' + data.get('phone') +
    '\nВремя звонка: ' + data.get('time');
  callbackResult.hidden = false;
});

callbackForm.addEventListener('input', () => {
  callbackResult.hidden = true;
});

// Пункт 5: изменение CSS-свойства color заголовка по нажатию кнопки.
const gameTitle = document.querySelector('#game-title');
const changeTitle = document.querySelector('#change-title');
changeTitle.addEventListener('click', () => {
  const active = changeTitle.getAttribute('aria-pressed') === 'true';
  gameTitle.style.color = active ? '' : '#b83280';
  changeTitle.setAttribute('aria-pressed', String(!active));
});

// Пункт 5: изменение CSS-свойства background-color элемента body.
const changeBackground = document.querySelector('#change-background');
changeBackground.addEventListener('click', () => {
  const active = changeBackground.getAttribute('aria-pressed') === 'true';
  document.body.style.backgroundColor = active ? '' : '#dcefe1';
  changeBackground.setAttribute('aria-pressed', String(!active));
});

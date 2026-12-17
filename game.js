"use strict";

const min = 1;
const max = 10;
const maxAttempts = 5;

function playRound() {
  const secret = Math.floor(Math.random() * (max - min + 1)) + min;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const input = prompt(`Попытка ${attempt} из ${maxAttempts}. Введи целое число от ${min} до ${max}.`);

    if (input === null) {
      alert("Игра прервана.");
      return;
    }

    const guess = Number(input);
    if (!Number.isInteger(guess) || guess < min || guess > max) {
      alert(`Ошибка ввода. Нужно ввести целое число от ${min} до ${max}.`);
      return;
    }

    if (guess === secret) {
      alert(`Победа! Ты угадала число ${secret}.`);
      return;
    }

    const hint = guess < secret
      ? "Введённое число меньше загаданного."
      : "Введённое число больше загаданного.";

    if (attempt === maxAttempts) {
      alert(`${hint} Попытки закончились. Загаданное число — ${secret}.`);
      return;
    }

    alert(hint);
  }
}

document.getElementById("start").addEventListener("click", () => {
  do {
    playRound();
  } while (confirm("Сыграть ещё раз?"));
});

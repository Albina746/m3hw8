


const words = [
    'computer',
    'javascript',
    'internet',
    'frontend',
    'developer'
];

const word = document.querySelector('#word');
const input = document.querySelector('#input');
const check = document.querySelector('#check');
const start = document.querySelector('#start');
const restart = document.querySelector('#restart');
const message = document.querySelector('#message');
const correct = document.querySelector('#correct');
const errors = document.querySelector('#errors');
const timer = document.querySelector('#timer');

let currentIndex = 0;
let correctCount = 0;
let errorCount = 0;
let seconds = 0;
let interval;

start.addEventListener('click', function() {
    currentIndex = 0;
    correctCount = 0;
    errorCount = 0;
    seconds = 0;
    correct.textContent = correctCount;
    errors.textContent = errorCount;
    timer.textContent = seconds;
    word.textContent = words[currentIndex];
    input.disabled = false;
    check.disabled = false;
    start.disabled = true;
    message.textContent = '';
    interval = setInterval(function() {
        seconds++;
        timer.textContent = seconds;
    }, 1000);
    input.focus();
});

check.addEventListener('click', function() {
    if (input.value === words[currentIndex]) {
        correctCount++;
        correct.textContent = correctCount;
        input.value = '';
        message.textContent = 'Правильно!';
        currentIndex++;
        if (currentIndex === words.length) {
            clearInterval(interval);
            word.textContent = 'Игра окончена!';
            message.textContent = 'Ты справился!';
            input.disabled = true;
            check.disabled = true;
            start.disabled = false;
        } else {
            word.textContent = words[currentIndex];
        }
    } else {
        errorCount++;
        errors.textContent = errorCount;
        message.textContent = 'Попробуй ещё раз!';
    }
    input.focus();
});

restart.addEventListener('click', function() {
    clearInterval(interval);
    currentIndex = 0;
    correctCount = 0;
    errorCount = 0;
    seconds = 0;
    word.textContent = 'Нажми «Начать»';
    correct.textContent = 0;
    errors.textContent = 0;
    timer.textContent = 0;
    input.value = '';
    input.disabled = true;
    check.disabled = true;
    start.disabled = false;
    message.textContent = '';
});







// 1
let dark = false;
const theme = document.querySelector('#theme');
theme.addEventListener('click', () => {
  dark = !dark;
  document.body.classList.toggle('dark', dark);
  theme.textContent = dark ? 'Тёмная тема' : 'Светлая тема';
});

// 2
const message = document.querySelector('#message');
const count = document.querySelector('#count');
message.addEventListener('input', () => {
  const length = message.value.length;
  count.textContent = 'Введено: ' + length + ' / 100';
  count.classList.toggle('limit', length > 100);
});

// 3
const form = document.querySelector('#todo-form');
const todo = document.querySelector('#todo-input');
const tasks = document.querySelector('#tasks');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const value = todo.value.trim();
  if (!value) return;
  const li = document.createElement('li');
  const text = document.createElement('span');
  const remove = document.createElement('button');
  text.textContent = value;
  remove.textContent = 'Удалить';
  remove.addEventListener('click', () => li.remove());
  li.append(text, remove);
  tasks.append(li);
  todo.value = '';
  todo.focus();
});

// 4
const fruitSearch = document.querySelector('#fruit-search');
const fruits = document.querySelectorAll('#fruits div');
fruitSearch.addEventListener('input', () => {
  const query = fruitSearch.value.trim().toLowerCase();
  let visible = 0;
  fruits.forEach((card) => {
    card.hidden = !card.textContent.toLowerCase().includes(query);
    if (!card.hidden) visible++;
  });
  document.querySelector('#empty').hidden = visible !== 0;
});

// 7
const questions = document.querySelectorAll('#faq button');
questions.forEach((button) => {
  button.addEventListener('click', () => {
    const wasOpen = button.getAttribute('aria-expanded') === 'true';
    questions.forEach((item) => {
      item.setAttribute('aria-expanded', 'false');
      item.nextElementSibling.hidden = true;
      item.querySelector('span').textContent = '+';
    });
    if (!wasOpen) {
      button.setAttribute('aria-expanded', 'true');
      button.nextElementSibling.hidden = false;
      button.querySelector('span').textContent = '−';
    }
  });
});

// 9
const options = document.querySelectorAll('#options button');
options.forEach((button) => {
  button.addEventListener('click', () => {
    options.forEach((item) => item.classList.remove('selected'));
    button.classList.add('selected');
    document.querySelector('#chosen').textContent = 'Выбрано: ' + button.textContent;
  });
});
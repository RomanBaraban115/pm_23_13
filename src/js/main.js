// 1. Функція підстановки повного імені користувача (лише текст, без HTML)
function setPersonName(fullName) {
  const nameElement = document.getElementById('personName');
  if (nameElement) {
    nameElement.textContent = fullName;
  }
}

// 2. Функція прив'язки кліків до піктограм-стрілок для згортання/розгортання блоків
function initAccordionArrows() {
  const arrows = document.querySelectorAll('.toggle-arrow');

  arrows.forEach((arrow) => {
    arrow.addEventListener('click', () => {
      // Знаходимо батьківську секцію <section> та блок контенту всередині неї
      const section = arrow.closest('section');
      const content = section ? section.querySelector('.section-content') : null;

      if (content) {
        // Перемикаємо видимість контенту (додавання/видалення службового класу)
        content.classList.toggle('is-hidden');
        // Змінюємо орієнтацію стрілки (перемикання класу з обертанням)
        arrow.classList.toggle('rotated');
      }
    });
  });
}

// 3. Оголошення масиву даних та функція рендерингу розмітки у контейнер
const skillsData = [
  'Photoshop',
  'Illustrator',
  'InDesign',
  'After Effects',
  'Sketch',
  'Figma'
];

function renderSkillsList(skillsArray) {
  const container = document.getElementById('skillsList');
  if (!container) return;

  // Очищаємо вміст контейнера перед вставленням
  container.innerHTML = '';

  // Генеруємо розмітку на основі масиву та вставляємо у контейнер
  skillsArray.forEach((skill) => {
    const li = document.createElement('li');
    li.className = 'list-group-item bg-transparent border-0 px-0 py-1 small';
    li.textContent = skill;
    container.appendChild(li);
  });
}

// Виклик усіх функцій після повного завантаження DOM-дерева документа
document.addEventListener('DOMContentLoaded', () => {
  setPersonName('Laura Parker');
  initAccordionArrows();
  renderSkillsList(skillsData);
});
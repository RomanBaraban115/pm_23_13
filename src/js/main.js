// 1. Підстановка повного імені з об'єкта person (firstName + lastName)
function setPersonName(personObj) {
  const nameElement = document.getElementById('personName');
  if (nameElement && personObj) {
    nameElement.textContent = `${personObj.firstName} ${personObj.lastName}`;
  }
}

// 2. Побудова списку в зазначений контейнер на основі масиву з JSON
function renderList(itemsArray, containerId) {
  const container = document.getElementById(containerId);
  if (!container || !Array.isArray(itemsArray)) return;

  container.innerHTML = '';

  itemsArray.forEach((item) => {
    const li = document.createElement('li');
    li.className = 'list-group-item bg-transparent border-0 px-0 py-1 small';
    li.textContent = item;
    container.appendChild(li);
  });
}

// 3. Відображення короткого службового повідомлення у разі помилки AJAX
function showErrorMessage(message) {
  const errorBox = document.getElementById('errorAlert');
  if (errorBox) {
    errorBox.textContent = message;
    errorBox.classList.remove('d-none');
  }
}

// 4. Асинхронне завантаження даних із data.json засобами Fetch API
async function loadResumeData() {
  try {
    const response = await fetch('data.json');

    if (!response.ok) {
      throw new Error(`HTTP помилка! Статус: ${response.status}`);
    }

    const data = await response.json();

    // Заповнюємо сторінку отриманими даними
    setPersonName(data.person);
    renderList(data.skills, 'skillsList');
    renderList(data.languages, 'languagesList');

  } catch (error) {
    console.error('Помилка завантаження JSON:', error);
    showErrorMessage('Помилка завантаження даних профілю. Перевірте файл data.json або запуск локального сервера.');
  }
}

// 5. Логіка згортання блоків зі стрілками (із ЛР №4)
function initAccordionArrows() {
  const arrows = document.querySelectorAll('.toggle-arrow');

  arrows.forEach((arrow) => {
    arrow.addEventListener('click', () => {
      const section = arrow.closest('section');
      const content = section ? section.querySelector('.section-content') : null;

      if (content) {
        content.classList.toggle('is-hidden');
        arrow.classList.toggle('rotated');
      }
    });
  });
}

// Ініціалізація після завантаження DOM
document.addEventListener('DOMContentLoaded', () => {
  initAccordionArrows();
  loadResumeData();
});
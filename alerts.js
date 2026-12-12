const taskInput = document.getElementById("taskInput");
const addTaskButton = document.getElementById("addTaskButton");
const taskList = document.getElementById("taskList");

addTaskButton.addEventListener("click", function () {
  const title = taskInput.value.trim();

  // Проверка на пустое поле
  if (title === "") {
    const errorEvent = new CustomEvent("task-error", {
      detail: {
        reason: "Поле задачи не может быть пустым."
      }
    });
    window.dispatchEvent(errorEvent);
    return;
  }

  // Добавляем задачу в визуальный список на странице
  const listItem = document.createElement("li");
  listItem.textContent = title;
  taskList.appendChild(listItem);

  // Очищаем поле ввода
  taskInput.value = "";

  // Отправляем событие успешного добавления
  const successEvent = new CustomEvent("task-added", {
    detail: {
      taskTitle: title
    }
  });
  window.dispatchEvent(successEvent);
});

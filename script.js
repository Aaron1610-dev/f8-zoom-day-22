$ = document.querySelector.bind(document);
$$ = document.querySelectorAll.bind(document);

const btnAdd = $(".add-btn");
const btnClose = $(".modal-close");
const modal = $("#addTaskModal");
const formModal = $(".todo-app-form");
const inputFirst = $(".todo-app-form .form-group:first-child .form-input");
const taskGird = $(".task-grid");
const todoTasks = [];
const btnSubmit = $("#btn-submit");
const newTask = {
  title: "",
  description: "",
  category: "",
  priority: "",
  startTime: "",
  endTime: "",
  DueDate: "",
  cardColor: "",
  isCompleted: false,
};

/*--------------FUNCTION-----------------*/

function handleClickAddButton(e) {
  modal.className = "modal-overlay show";
  inputFirst.focus();
}

function handleClickCloseButton(e) {
  modal.className = "modal-overlay";
}

function renderTasks() {
  taskGird.innerHTML = todoTasks
    .map((task) => {
      return `<div class="task-card ${task.cardColor} ${task.isCompleted}">
          <div class="task-header">
            <h3 class="task-title">${task.title}</h3>
            <button class="task-menu">
              <i class="fa-solid fa-ellipsis fa-icon"></i>
              <div class="dropdown-menu">
                <div class="dropdown-item">
                  <i class="fa-solid fa-pen-to-square fa-icon"></i>
                  Edit
                </div>
                <div class="dropdown-item complete">
                  <i class="fa-solid fa-check fa-icon"></i>
                  Mark as Active
                </div>
                <div class="dropdown-item delete">
                  <i class="fa-solid fa-trash fa-icon"></i>
                  Delete
                </div>
              </div>
            </button>
          </div>
          <p class="task-description">
            ${task.description}
          </p>
          <div class="task-time">  ${
            task.startTime
              ? task.startTime.slice(0, 2) < "12"
                ? task.startTime + " AM"
                : task.startTime + " PM"
              : ""
          } - ${
            task.endTime
              ? task.endTime.slice(0, 2) < "12"
                ? task.endTime + " AM"
                : task.endTime + " PM"
              : ""
          }</div>
        </div>`;
    })
    .join("");
}

// function clearValueInput() {
//   $("#taskTitle").value = "";
//   $("#taskDescription").value = "";
//   $("#taskCategory").value = $("#taskCategory option:first-child").value;
//   $("#taskPriority").value = $("#taskPriority option:first-child").value;
//   $("#startTime").value = "";
//   $("#endTime").value = "";
//   $("#taskDate").value = "";
//   $("#taskColor").value = $("#taskColor option:first-child").value;
// }

function handleSubmitForm(e) {
  e.preventDefault();
}

function handlSubmitButton() {
  todoTasks.unshift({
    ...newTask,
    title: $("#taskTitle").value,
    description: $("#taskDescription").value,
    category: $("#taskCategory").value,
    priority: $("#taskPriority").value,
    startTime: $("#startTime").value,
    endTime: $("#endTime").value,
    DueDate: $("#taskDate").value,
    cardColor: $("#taskColor").value,
  });
  formModal.reset();
  modal.className = "modal-overlay";
  renderTasks();
  //   clearValueInput();
}

/* -----------------EVENT----------------- */
btnAdd.onclick = handleClickAddButton;
btnClose.onclick = handleClickCloseButton;
btnSubmit.onclick = handlSubmitButton;
formModal.onsubmit = handleSubmitForm;

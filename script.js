$ = document.querySelector.bind(document);
$$ = document.querySelectorAll.bind(document);

const btnAdd = $(".add-btn");
const btnCancel = $(".btn-close");
const btnClose = $(".modal-close");
const modal = $("#addTaskModal");
const formModal = $(".todo-app-form");
const inputFirst = $(".todo-app-form .form-group:first-child .form-input");
const taskGird = $(".task-grid");
const todoTasks = JSON.parse(localStorage.getItem("todoTasks")) || [];
const btnSubmit = $("#btn-submit");

/*--------------FUNCTION-----------------*/

// Đóng modal & reset modal
function closeModal() {
  modal.className = "modal-overlay";
  formModal.reset();
}

// Mở modal
function openModal() {
  modal.className = "modal-overlay show";
}

function handleClickAddButton(e) {
  openModal();
  setTimeout(() => {
    inputFirst.focus();
  }, 100);
}

function renderTasks() {
  if (!todoTasks.length) {
    taskGird.innerHTML = `<!-- Team Meeting Card -->
        <div class="task-card blue completed">
          <div class="task-header">
            <h3 class="task-title">Team Meeting</h3>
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
            Lorem ipsum dolor sit amet, consectetur elit tddv niorem ldfsfrfj.
          </p>
          <div class="task-time">10:30 AM - 12:00 PM</div>
        </div>

        <!-- Work on Branding Card -->
        <div class="task-card purple">
          <div class="task-header">
            <h3 class="task-title">Work on Branding</h3>
            <button class="task-menu">
              <i class="fa-solid fa-ellipsis fa-icon"></i>
              <div class="dropdown-menu">
                <div class="dropdown-item">
                  <i class="fa-solid fa-pen-to-square fa-icon"></i>
                  Edit
                </div>
                <div class="dropdown-item complete">
                  <i class="fa-solid fa-check fa-icon"></i>
                  Mark as Complete
                </div>
                <div class="dropdown-item delete">
                  <i class="fa-solid fa-trash fa-icon"></i>
                  Delete
                </div>
              </div>
            </button>
          </div>
          <p class="task-description">
            Lorem ipsum dolor sit amet, consectetur elit tddv niorem ldfsfrfj.
          </p>
          <div class="task-time">10:30 AM - 12:00 PM</div>
        </div>

        <!-- Make a Report Card -->
        <div class="task-card yellow">
          <div class="task-header">
            <h3 class="task-title">Make a Report for client</h3>
            <button class="task-menu">
              <i class="fa-solid fa-ellipsis fa-icon"></i>
              <div class="dropdown-menu">
                <div class="dropdown-item">
                  <i class="fa-solid fa-pen-to-square fa-icon"></i>
                  Edit
                </div>
                <div class="dropdown-item complete">
                  <i class="fa-solid fa-check fa-icon"></i>
                  Mark as Complete
                </div>
                <div class="dropdown-item delete">
                  <i class="fa-solid fa-trash fa-icon"></i>
                  Delete
                </div>
              </div>
            </button>
          </div>
          <p class="task-description">
            Lorem ipsum dolor sit amet, consectetur elit tddv niorem ldfsfrfj.
          </p>
          <div class="task-time">10:30 AM - 12:00 PM</div>
        </div>

        <!-- Create a planer Card -->
        <div class="task-card pink">
          <div class="task-header">
            <h3 class="task-title">Create a planer</h3>
            <button class="task-menu">
              <i class="fa-solid fa-ellipsis fa-icon"></i>
              <div class="dropdown-menu">
                <div class="dropdown-item">
                  <i class="fa-solid fa-pen-to-square fa-icon"></i>
                  Edit
                </div>
                <div class="dropdown-item complete">
                  <i class="fa-solid fa-check fa-icon"></i>
                  Mark as Complete
                </div>
                <div class="dropdown-item delete">
                  <i class="fa-solid fa-trash fa-icon"></i>
                  Delete
                </div>
              </div>
            </button>
          </div>
          <p class="task-description">
            Lorem ipsum dolor sit amet, consectetur elit tddv niorem ldfsfrfj.
          </p>
          <div class="task-time">10:30 AM - 12:00 PM</div>
        </div>

        <!-- Create Treatment Plan Card -->
        <div class="task-card green">
          <div class="task-header">
            <h3 class="task-title">Create Treatment Plan</h3>
            <button class="task-menu">
              <i class="fa-solid fa-ellipsis fa-icon"></i>
              <div class="dropdown-menu">
                <div class="dropdown-item">
                  <i class="fa-solid fa-pen-to-square fa-icon"></i>
                  Edit
                </div>
                <div class="dropdown-item complete">
                  <i class="fa-solid fa-check fa-icon"></i>
                  Mark as Complete
                </div>
                <div class="dropdown-item delete">
                  <i class="fa-solid fa-trash fa-icon"></i>
                  Delete
                </div>
              </div>
            </button>
          </div>
          <p class="task-description">
            Lorem ipsum dolor sit amet, consectetur elit tddv niorem ldfsfrfj.
          </p>
          <div class="task-time">10:30 AM - 12:00 PM</div>
        </div>`;
    return;
  }

  taskGird.innerHTML = todoTasks
    .map((task) => {
      return `<div class="task-card ${task.cardColor} ${task.isCompleted ? "completed" : ""}">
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

function handleSubmitForm(e) {
  e.preventDefault();
  const newTask = Object.fromEntries(new FormData(formModal));
  newTask.isCompleted = false;
  todoTasks.unshift(newTask);
  localStorage.setItem("todoTasks", JSON.stringify(todoTasks));
  closeModal();
  renderTasks();
}

/* -----------------EVENT----------------- */
btnAdd.onclick = handleClickAddButton;
btnClose.onclick = closeModal;
btnCancel.onclick = closeModal;
formModal.onsubmit = handleSubmitForm;

renderTasks();

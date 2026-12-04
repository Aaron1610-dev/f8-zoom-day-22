$ = document.querySelector.bind(document);
$$ = document.querySelectorAll.bind(document);

const btnAdd = $(".add-btn");
const btnCancel = $(".btn-close");
const btnClose = $(".modal-close");
const modal = $("#addTaskModal");
const formModal = $(".todo-app-form");
const inputFirst = $(".todo-app-form .form-group:first-child .form-input");
const taskGird = $(".task-grid");
const btnActive = $(".btn-active");
const btnComplete = $(".btn-completed");
const todoTasks = JSON.parse(localStorage.getItem("todoTasks")) || [];
const btnSubmit = $("#btn-submit");
let index = null;
let active = "active";

/*--------------FUNCTION-----------------*/

// Đóng modal & reset modal
function closeModal() {
  modal.className = "modal-overlay";
  formModal.reset();
}

function handleOpenModal(flag) {
  // Modal title
  const modalTitle = modal.querySelector(".modal-title");
  const originModalTitle = modalTitle.dataset.origin;

  // Button title
  const buttonSubmit = modal.querySelector("#btn-submit");
  const originButtonSubmit = buttonSubmit.dataset.origin;
  if (originModalTitle && index === null && !flag) {
    // Title Modal
    modalTitle.textContent = originModalTitle;
    delete modalTitle.dataset.origin;
    // Title Button
    buttonSubmit.textContent = originButtonSubmit;
    delete buttonSubmit.dataset.origin;
  }
  if (index !== null && !originModalTitle && flag) {
    // Title Modal
    const textTitleModal = modalTitle.textContent;
    modalTitle.dataset.origin = textTitleModal;
    modalTitle.textContent = "Edit Task";
    // Title Button
    const textButton = buttonSubmit.textContent;
    buttonSubmit.dataset.origin = textButton;
    buttonSubmit.textContent = "Save Task";
  }
}

// Mở modal
function openModal(flag = false) {
  if (!flag) {
    index = null;
  }
  handleOpenModal(flag);
  if (flag) {
    const keys = Object.keys(Object.fromEntries(new FormData(formModal)));
    keys.forEach((k) => {
      formModal.querySelector(`[name=${k}]`).value = todoTasks[index][k];
    });
  }

  modal.className = "modal-overlay show";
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

  const flag = active === "active" ? false : true;
  taskGird.innerHTML = todoTasks
    .map((task, index) => {
      return task.isCompleted === flag
        ? `<div class="task-card ${task.cardColor} ${task.isCompleted ? "completed" : ""}">
          <div class="task-header">
            <h3 class="task-title">${task.title}</h3>
            <button class="task-menu" data-index=${index}>
              <i class="fa-solid fa-ellipsis fa-icon"></i>
              <div class="dropdown-menu">
                <div class="dropdown-item btn-edit">
                  <i class="fa-solid fa-pen-to-square fa-icon"></i>
                  Edit
                </div>
                <div class="dropdown-item ${task.isCompleted ? "" : "complete"} btn-complete">
                  <i class="fa-solid fa-check fa-icon"></i>
                  ${task.isCompleted ? "Mark as Active" : "Mark as Complete"}
                </div>
                <div class="dropdown-item delete btn-delete">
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
        </div>`
        : "";
    })
    // .filter((task) => {
    //   return task.isCompleted === flag;
    // })
    .join("");
}

function handleSubmitForm(e) {
  e.preventDefault();

  const newTask = Object.fromEntries(new FormData(formModal));

  if (index) {
    todoTasks[index] = newTask;
  } else {
    // Công việc mới được thêm vào
    newTask.isCompleted = false;
    todoTasks.unshift(newTask);
  }

  //    Lưu vào storage
  localStorage.setItem("todoTasks", JSON.stringify(todoTasks));
  closeModal();
  renderTasks();
}

function handleBtnAddTask(e) {
  openModal();
}

function getIndex(target) {
  const taskMenu = target.closest(".task-menu");
  if (taskMenu) {
    index = taskMenu.dataset.index;
  }
}

function handleMenuTask(e) {
  e.stopPropagation();
  const btnEdit = e.target.closest(".btn-edit");
  const btnDelete = e.target.closest(".btn-delete");
  const btnComplete = e.target.closest(".btn-complete");
  if (btnEdit) {
    getIndex(e.target);
    openModal(true);
  }

  if (btnDelete) {
    getIndex(e.target);
    if (window.confirm("Bạn có chắc muốn xoá Task này không ?")) {
      todoTasks.splice(index, 1);
      localStorage.setItem("todoTasks", JSON.stringify(todoTasks));
      renderTasks();
    }
    index = null;
  }

  if (btnComplete) {
    getIndex(e.target);
    todoTasks[index].isCompleted = !todoTasks[index].isCompleted;
    renderTasks();
    localStorage.setItem("todoTasks", JSON.stringify(todoTasks));
    index = null;
  }
}

function handleActive(e) {
  if (e.target === btnActive) {
    active = "active";
    btnComplete.className = "tab-button btn-completed";
    btnActive.className = "tab-button btn-active active";
    renderTasks();
  }
  if (e.target === btnComplete) {
    active = "complete";
    btnComplete.className = "tab-button btn-completed active";
    btnActive.className = "tab-button btn-active";
    renderTasks(true);
  }
}
// function handleTabList(e) {
//     const btnActive = e.target.closest(".btn-active");
//     const btnComplete = e.target.closest(".btn-complete");

//     if(btnActive){
//         btnActive.className = "tab-button btn-active active";

//     }
//     if(btnComplete) {

//     }
// }

/* -----------------EVENT----------------- */
btnAdd.onclick = handleBtnAddTask;
btnClose.onclick = closeModal;
btnCancel.onclick = closeModal;
formModal.onsubmit = handleSubmitForm;

taskGird.onclick = handleMenuTask;

btnActive.onclick = handleActive;
btnComplete.onclick = handleActive;

renderTasks();

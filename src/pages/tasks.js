import { state } from "../state.js"

export function TasksPage() {
  const items = state.getAllTasks()

  return `
    <section class="card">
      <div class="row">
        <h1>Задания</h1>
        <a class="btn" href="#/home">Дом</a>
      </div>

      <div class="muted">Задания появляются после достижения соответствующей точки (в прототипе — по кнопке «Я дошёл»).</div>

      <div class="list" style="margin-top:12px">
        ${items
          .map((x) => {
            const unlocked = state.unlockedTasks.has(x.taskId)
            const done = state.completedTasks.has(x.taskId)
            return `
              <div class="list__item ${done ? "is-done" : ""}">
                <div class="list__head">
                  <div>
                    <div class="list__title">${x.title}</div>
                    <div class="muted">${x.excursionTitle} — ${x.pointTitle}</div>
                  </div>
                  <div class="pillrow">
                    <span class="pill">${unlocked ? "доступно" : "закрыто"}</span>
                    <span class="pill">${done ? "выполнено" : "не выполнено"}</span>
                  </div>
                </div>
                <div class="list__actions">
                  <a class="btn" href="#/task/${x.taskId}">Открыть</a>
                </div>
              </div>
            `
          })
          .join("")}
      </div>
    </section>
  `
}

export function TaskDetailsPage(taskId) {
  const task = state.findTaskById(taskId)
  if (!task) return NotFound("Задание не найдено")

  const unlocked = state.unlockedTasks.has(task.taskId)
  const done = state.completedTasks.has(task.taskId)

  return `
    <section class="card">
      <div class="row">
        <h1>${task.title}</h1>
        <a class="btn" href="#/tasks">Назад</a>
      </div>

      <div class="muted">${task.excursionTitle} — ${task.pointTitle}</div>

      ${
        unlocked
          ? `<div class="box" style="margin-top:12px">${task.content}</div>`
          : `<div class="notice" style="margin-top:12px">Задание закрыто. Дойди до точки экскурсии, чтобы открыть.</div>`
      }

      <div class="row" style="margin-top:12px">
        <button class="btn btn--primary" id="btnComplete" ${!unlocked || done ? "disabled" : ""}>
          Отметить как выполнено
        </button>
        <span class="muted">${done ? "Уже выполнено" : ""}</span>
      </div>
    </section>
  `
}

export function bindTaskDetailsEvents(root, taskId) {
  const btn = root.querySelector("#btnComplete")
  if (!btn) return
  btn.addEventListener("click", () => {
    state.completeTask(taskId)
    location.hash = "#/tasks"
  })
}

function NotFound(msg) {
  return `
    <section class="card">
      <h1>404</h1>
      <div class="muted">${msg}</div>
      <a class="btn" href="#/home">На главную</a>
    </section>
  `
}

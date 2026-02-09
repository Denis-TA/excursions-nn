import { excursions } from "../data/mock.js"
import { state } from "../state.js"

export function ExcursionsPage() {
  return `
    <section class="card">
      <div class="row">
        <h1>Экскурсии</h1>
        <a class="btn" href="#/home">Назад</a>
      </div>

      <div class="list">
        ${excursions
          .map((e) => {
            const active = state.selectedExcursionId === e.id
            return `
              <div class="list__item ${active ? "is-active" : ""}">
                <div class="list__head">
                  <div>
                    <div class="list__title">${e.title}</div>
                    <div class="muted">${e.description}</div>
                  </div>
                  <div class="pillrow">
                    <span class="pill">Точек: ${e.points.length}</span>
                    <span class="pill">~${e.durationMin} мин</span>
                  </div>
                </div>
                <div class="list__actions">
                  <button class="btn btn--primary" data-pick="${e.id}">Выбрать</button>
                  <a class="btn" href="#/transport">Транспорт</a>
                </div>
              </div>
            `
          })
          .join("")}
      </div>
    </section>
  `
}

export function bindExcursionsEvents(root) {
  root.querySelectorAll("[data-pick]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-pick")
      state.selectExcursion(id)
      location.hash = "#/transport"
    })
  })
}

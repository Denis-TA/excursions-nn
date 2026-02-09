import { transports } from "../data/mock.js"
import { state } from "../state.js"

export function TransportPage() {
  const ex = state.getSelectedExcursion()

  return `
    <section class="card">
      <div class="row">
        <h1>Выбор транспорта</h1>
        <a class="btn" href="#/excursions">Назад</a>
      </div>

      ${
        ex
          ? `<p class="muted">Экскурсия: <b>${ex.title}</b></p>`
          : `<div class="notice">Сначала выбери экскурсию на странице «Экскурсии».</div>`
      }

      <div class="list">
        ${transports
          .map((t) => {
            const active = state.transportId === t.id
            return `
              <div class="list__item ${active ? "is-active" : ""}">
                <div class="list__head">
                  <div class="list__title">${t.name}</div>
                  <div class="pillrow"><span class="pill">скорость ${t.speedLabel}</span></div>
                </div>
                <div class="list__actions">
                  <button class="btn btn--primary" data-transport="${t.id}" ${ex ? "" : "disabled"}>Выбрать</button>
                </div>
              </div>
            `
          })
          .join("")}
      </div>

      <div class="row" style="margin-top:12px">
        <a class="btn btn--primary" href="#/run">Продолжить</a>
      </div>
    </section>
  `
}

export function bindTransportEvents(root) {
  root.querySelectorAll("[data-transport]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-transport")
      state.setTransport(id)
      location.hash = "#/run"
    })
  })
}

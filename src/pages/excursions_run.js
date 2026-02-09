import { state } from "../state.js"

export function RunPage() {
  const ex = state.getSelectedExcursion()
  if (!ex) {
    return `
      <section class="card">
        <h1>Прохождение</h1>
        <div class="notice">Сначала выбери экскурсию.</div>
        <a class="btn btn--primary" href="#/excursions">К экскурсиям</a>
      </section>
    `
  }

  const t = state.transportId ? state.getTransport() : null
  const point = state.getCurrentPoint()
  const idx = state.currentPointIndex + 1
  const total = ex.points.length

  const pointReached = state.reachedPoints.has(point.id)

  return `
    <section class="card">
      <div class="row">
        <h1>Экскурсия</h1>
        <a class="btn" href="#/transport">Транспорт</a>
      </div>

      <div class="muted"><b>${ex.title}</b> · ${t ? t.name : "транспорт не выбран"} · точка ${idx}/${total}</div>

      <div class="map">
        <div class="map__header">Карта (картинка-прототип)</div>
        <div class="map__body">
          <div class="map__img">
            <div class="map__legend">
              <span class="pill">Маршрут: линия</span>
              <span class="pill">Точки: метки</span>
              <span class="pill">Текущая: выделена</span>
            </div>

            <div class="map__points">
              ${ex.points
                .map((p, i) => {
                  const isCurrent = i === state.currentPointIndex
                  const reached = state.reachedPoints.has(p.id)
                  return `
                    <button class="pt ${isCurrent ? "is-current" : ""} ${reached ? "is-reached" : ""}" data-jump="${i}">
                      ${i + 1}
                    </button>
                  `
                })
                .join("")}
            </div>
          </div>
        </div>
      </div>

      <div class="panel" style="margin-top:12px">
        <div class="panel__title">${point.coordLabel}: ${point.title}</div>
        <div class="panel__body">
          <div class="muted">Аудио (заглушка):</div>
          <div class="box">${point.audioText}</div>

          <div class="row" style="margin-top:10px">
            <a class="btn" href="#/article/${point.article.id}" ${pointReached ? "" : 'aria-disabled="true" data-locked="1"'}>Статья</a>
            <a class="btn" href="#/task/${point.task.id}" ${pointReached ? "" : 'aria-disabled="true" data-locked="1"'}>Задание</a>
            <span class="muted">${pointReached ? "контент открыт" : "контент закрыт до достижения точки"}</span>
          </div>
        </div>

        <div class="panel__actions">
          <button class="btn btn--primary" id="btnReached">Я дошёл</button>
          <button class="btn" id="btnNext" ${state.currentPointIndex >= total - 1 ? "disabled" : ""}>Следующая точка</button>
          <button class="btn btn--danger" id="btnFinish">Завершить</button>
        </div>
      </div>
    </section>
  `
}

export function bindRunEvents(root) {
  root.querySelectorAll("[data-jump]").forEach((b) => {
    b.addEventListener("click", () => {
      const i = Number(b.getAttribute("data-jump"))
      state.currentPointIndex = i
      state.persist()
      state.rerender()
    })
  })

  const reached = root.querySelector("#btnReached")
  reached?.addEventListener("click", () => {
    state.reachCurrentPoint()
    state.rerender()
  })

  const next = root.querySelector("#btnNext")
  next?.addEventListener("click", () => {
    state.nextPoint()
    state.rerender()
  })

  const finish = root.querySelector("#btnFinish")
  finish?.addEventListener("click", () => {
    state.finishExcursion()
    location.hash = "#/home"
  })

  root.querySelectorAll("[data-locked]").forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault()
    })
  })
}

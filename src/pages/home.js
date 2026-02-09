import { state } from "../state.js"

export function HomePage() {
  const current = state.selectedExcursionId ? state.getSelectedExcursion() : null

  return `
    <section class="card">
      <h1>Дом</h1>
      <p class="muted">
        Демонстрационный прототип: выбор экскурсии → выбор транспорта → прохождение по точкам на карте-картинке
        с кнопкой «Я дошёл», статьи и задания привязаны к точкам.
      </p>

      <div class="grid2">
        <div class="panel">
          <div class="panel__title">Текущая экскурсия</div>
          <div class="panel__body">
            ${
              current
                ? `
                  <div><b>${current.title}</b></div>
                  <div class="muted">${current.description}</div>
                  <div class="pillrow">
                    <span class="pill">Точек: ${current.points.length}</span>
                    <span class="pill">~${current.durationMin} мин</span>
                    <span class="pill">Транспорт: ${state.transportId ? state.getTransport().name : "не выбран"}</span>
                  </div>
                `
                : `<div class="muted">Экскурсия не выбрана.</div>`
            }
          </div>
          <div class="panel__actions">
            <a class="btn" href="#/excursions">Выбрать экскурсию</a>
            <a class="btn btn--primary" href="#/run">Начать</a>
          </div>
        </div>

        <div class="panel">
          <div class="panel__title">Прогресс</div>
          <div class="panel__body">
            <div class="kpi">
              <div class="kpi__item">
                <div class="kpi__num">${state.completedExcursions.size}</div>
                <div class="kpi__label">завершено экскурсий</div>
              </div>
              <div class="kpi__item">
                <div class="kpi__num">${state.completedTasks.size}</div>
                <div class="kpi__label">выполнено заданий</div>
              </div>
            </div>
          </div>
          <div class="panel__actions">
            <a class="btn" href="#/tasks">К заданиям</a>
            <a class="btn" href="#/articles">К статьям</a>
          </div>
        </div>
      </div>
    </section>
  `
}

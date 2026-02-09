import { state } from "../state.js"

export function ArticlesPage() {
  const items = state.getAllArticles()

  return `
    <section class="card">
      <div class="row">
        <h1>Статьи</h1>
        <a class="btn" href="#/home">Дом</a>
      </div>

      <div class="muted">Статьи открываются после достижения точки (в прототипе — по кнопке «Я дошёл»).</div>

      <div class="list" style="margin-top:12px">
        ${items
          .map((x) => {
            const unlocked = state.unlockedArticles.has(x.articleId)
            return `
              <div class="list__item">
                <div class="list__head">
                  <div>
                    <div class="list__title">${x.title}</div>
                    <div class="muted">${x.excursionTitle} — ${x.pointTitle}</div>
                  </div>
                  <div class="pillrow"><span class="pill">${unlocked ? "доступно" : "закрыто"}</span></div>
                </div>
                <div class="list__actions">
                  <a class="btn" href="#/article/${x.articleId}">Открыть</a>
                </div>
              </div>
            `
          })
          .join("")}
      </div>
    </section>
  `
}

export function ArticleDetailsPage(articleId) {
  const art = state.findArticleById(articleId)
  if (!art) return NotFound("Статья не найдена")

  const unlocked = state.unlockedArticles.has(art.articleId)

  return `
    <section class="card">
      <div class="row">
        <h1>${art.title}</h1>
        <a class="btn" href="#/articles">Назад</a>
      </div>

      <div class="muted">${art.excursionTitle} — ${art.pointTitle}</div>

      ${
        unlocked
          ? `
            <div class="box" style="margin-top:12px">
              <div class="imgph">Картинка (заглушка)</div>
              <div style="margin-top:10px">${art.content}</div>
            </div>
          `
          : `<div class="notice" style="margin-top:12px">Статья закрыта. Дойди до точки экскурсии, чтобы открыть.</div>`
      }
    </section>
  `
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

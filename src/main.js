import "./style.css"
import { Navbar } from "./components/navbar.js"
import { state } from "./state.js"

import { HomePage } from "./pages/home.js"
import { ExcursionsPage, bindExcursionsEvents } from "./pages/excursions.js"
import { TransportPage, bindTransportEvents } from "./pages/transport.js"
import { TasksPage, TaskDetailsPage, bindTaskDetailsEvents } from "./pages/tasks.js"
import { ArticlesPage, ArticleDetailsPage } from "./pages/articles.js"
import { RunPage, bindRunEvents } from "./pages/excursions_run.js"

const app = document.getElementById("app")

function parseRoute() {
  const hash = (location.hash || "#/home").replace("#", "")
  const parts = hash.split("/").filter(Boolean) // ["home"] or ["task","t1"]
  return { name: parts[0] || "home", param: parts[1] || null }
}

function render() {
  const { name, param } = parseRoute()

  const active =
    name === "home" ? "home" :
    name === "excursions" ? "excursions" :
    name === "transport" ? "excursions" :
    name === "run" ? "excursions" :
    name === "tasks" || name === "task" ? "tasks" :
    name === "articles" || name === "article" ? "articles" : "home"

  let pageHtml = ""
  if (name === "home") pageHtml = HomePage()
  else if (name === "excursions") pageHtml = ExcursionsPage()
  else if (name === "transport") pageHtml = TransportPage()
  else if (name === "run") pageHtml = RunPage()
  else if (name === "tasks") pageHtml = TasksPage()
  else if (name === "task") pageHtml = TaskDetailsPage(param)
  else if (name === "articles") pageHtml = ArticlesPage()
  else if (name === "article") pageHtml = ArticleDetailsPage(param)
  else pageHtml = HomePage()

  app.innerHTML = `
    <div class="layout">
      ${Navbar(active)}
      <main class="content" id="root">${pageHtml}</main>
    </div>
  `

  const root = document.getElementById("root")

  if (name === "excursions") bindExcursionsEvents(root)
  if (name === "transport") bindTransportEvents(root)
  if (name === "run") bindRunEvents(root)
  if (name === "task") bindTaskDetailsEvents(root, param)
}

state.init(render)
window.addEventListener("hashchange", render)
render()

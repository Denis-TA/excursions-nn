export function Navbar(active = "home") {
  const items = [
    { id: "home", label: "Дом", href: "#/home" },
    { id: "excursions", label: "Экскурсии", href: "#/excursions" },
    { id: "tasks", label: "Задания", href: "#/tasks" },
    { id: "articles", label: "Статьи", href: "#/articles" },
  ]

  return `
    <header class="topbar">
      <div class="brand">
        <div class="brand__title">Экскурсии</div>
        <div class="brand__subtitle">прототип</div>
      </div>
      <nav class="nav">
        ${items
          .map(
            (x) => `
            <a class="nav__link ${x.id === active ? "is-active" : ""}" href="${x.href}">
              ${x.label}
            </a>
          `
          )
          .join("")}
      </nav>
    </header>
  `
}

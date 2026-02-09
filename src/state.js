import { excursions, transports } from "./data/mock.js"

export const state = {
  selectedExcursionId: null,
  transportId: null,
  currentPointIndex: 0,

  reachedPoints: new Set(),
  unlockedTasks: new Set(),
  unlockedArticles: new Set(),
  completedTasks: new Set(),
  completedExcursions: new Set(),

  _rerender: null,

  init(rerenderFn) {
    this._rerender = rerenderFn
    this.load()
  },

  rerender() {
    this.persist()
    this._rerender?.()
  },

  persist() {
    const payload = {
      selectedExcursionId: this.selectedExcursionId,
      transportId: this.transportId,
      currentPointIndex: this.currentPointIndex,
      reachedPoints: [...this.reachedPoints],
      unlockedTasks: [...this.unlockedTasks],
      unlockedArticles: [...this.unlockedArticles],
      completedTasks: [...this.completedTasks],
      completedExcursions: [...this.completedExcursions],
    }
    localStorage.setItem("excursions_demo_state", JSON.stringify(payload))
  },

  load() {
    const raw = localStorage.getItem("excursions_demo_state")
    if (!raw) return
    try {
      const p = JSON.parse(raw)
      this.selectedExcursionId = p.selectedExcursionId ?? null
      this.transportId = p.transportId ?? null
      this.currentPointIndex = p.currentPointIndex ?? 0
      this.reachedPoints = new Set(p.reachedPoints ?? [])
      this.unlockedTasks = new Set(p.unlockedTasks ?? [])
      this.unlockedArticles = new Set(p.unlockedArticles ?? [])
      this.completedTasks = new Set(p.completedTasks ?? [])
      this.completedExcursions = new Set(p.completedExcursions ?? [])
    } catch {
      // ignore
    }
  },

  selectExcursion(id) {
    this.selectedExcursionId = id
    this.currentPointIndex = 0
    this.transportId = this.transportId ?? "walk"
    this.reachedPoints = new Set()
    this.unlockedTasks = new Set()
    this.unlockedArticles = new Set()
    this.persist()
  },

  setTransport(id) {
    this.transportId = id
    this.persist()
  },

  getSelectedExcursion() {
    return excursions.find((e) => e.id === this.selectedExcursionId) || null
  },

  getTransport() {
    return transports.find((t) => t.id === this.transportId) || transports[0]
  },

  getCurrentPoint() {
    const ex = this.getSelectedExcursion()
    if (!ex) return null
    return ex.points[Math.max(0, Math.min(this.currentPointIndex, ex.points.length - 1))]
  },

  reachCurrentPoint() {
    const ex = this.getSelectedExcursion()
    if (!ex) return
    const p = this.getCurrentPoint()
    if (!p) return

    this.reachedPoints.add(p.id)
    this.unlockedTasks.add(p.task.id)
    this.unlockedArticles.add(p.article.id)
    this.persist()
  },

  nextPoint() {
    const ex = this.getSelectedExcursion()
    if (!ex) return
    if (this.currentPointIndex < ex.points.length - 1) {
      this.currentPointIndex += 1
      this.persist()
    }
  },

  finishExcursion() {
    if (this.selectedExcursionId) this.completedExcursions.add(this.selectedExcursionId)
    this.persist()
  },

  getAllTasks() {
    return excursions.flatMap((e) =>
      e.points.map((p) => ({
        taskId: p.task.id,
        title: p.task.title,
        content: p.task.content,
        pointTitle: p.title,
        excursionTitle: e.title,
      }))
    )
  },

  getAllArticles() {
    return excursions.flatMap((e) =>
      e.points.map((p) => ({
        articleId: p.article.id,
        title: p.article.title,
        content: p.article.content,
        pointTitle: p.title,
        excursionTitle: e.title,
      }))
    )
  },

  findTaskById(taskId) {
    for (const e of excursions) {
      for (const p of e.points) {
        if (p.task.id === taskId) {
          return {
            taskId,
            title: p.task.title,
            content: p.task.content,
            pointTitle: p.title,
            excursionTitle: e.title,
          }
        }
      }
    }
    return null
  },

  findArticleById(articleId) {
    for (const e of excursions) {
      for (const p of e.points) {
        if (p.article.id === articleId) {
          return {
            articleId,
            title: p.article.title,
            content: p.article.content,
            pointTitle: p.title,
            excursionTitle: e.title,
          }
        }
      }
    }
    return null
  },

  completeTask(taskId) {
    this.completedTasks.add(taskId)
    this.persist()
  },
}

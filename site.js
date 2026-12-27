'use strict'

const one = (selector, root = document) => root.querySelector(selector)
const all = (selector, root = document) => [...root.querySelectorAll(selector)]

function fillVisit(info) {
  if (!info) return
  all('[data-field]').forEach(element => {
    element.textContent = info[element.dataset.field] || ''
  })
  document.title = info.name + ' — Выставка аниме-фигурок | ' + info.city
  one('meta[name=description]').content = info.name + '. Частная коллекция фигурок по мотивам японской анимации. О выставке, список аниме, часы работы и маршрут.'
  one('.brand').ariaLabel = info.name + ', начало страницы'
  const series = info.anime?.filter(title => title.trim()) || []
  one('#example-list').hidden = !info.demo
  one('nav a[href="#anime"]').hidden = series.length === 0
  series.forEach(title => {
    const item = document.createElement('li')
    item.textContent = title
    one('.series ul').append(item)
  })
  one('.series').hidden = series.length === 0
  one('#demo-note').hidden = !info.demo
  const destination = [info.city, info.address].join(', ')
  const route = one('#route')
  route.href = info.routeUrl || 'https://yandex.ru/maps/?rtext=~' + encodeURIComponent(destination) + '&rtt=mt'
  if (info.demo) route.firstChild.textContent = 'Пример маршрута '
  one('.ticket').hidden = false
}

fillVisit(window.exhibition)
const strip = one('.band')
const phrases = one('div', strip)
strip.prepend(phrases.cloneNode(true))
strip.append(phrases.cloneNode(true))

const menu = one('.menu')
const nav = one('#nav')
function showMenu(open) {
  nav.classList.toggle('open', open)
  menu.setAttribute('aria-expanded', String(open))
  menu.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню')
}
menu.addEventListener('click', () => showMenu(!nav.classList.contains('open')))
document.addEventListener('click', event => {
  if (!menu.contains(event.target) && nav.classList.contains('open')) showMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    showMenu(false)
    menu.focus()
  }
})
one('header').addEventListener('focusout', event => {
  if (!event.currentTarget.contains(event.relatedTarget)) showMenu(false)
})

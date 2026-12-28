const games = [...document.querySelectorAll('.game')]
const filters = document.querySelectorAll('.filters button')
const preview = document.querySelector('dialog')
let last
function show(game) {
  last = game
  preview.querySelector('img').src = game.querySelector('img').src
  preview.querySelector('#title').textContent = game.querySelector('strong').textContent
  const mode = game.querySelector('.mode')?.textContent
  const duration = '约 ' + game.querySelector('small').textContent
  preview.querySelector('small').textContent = [game.dataset.group, mode, duration].filter(Boolean).join(' · ')
  preview.querySelector('p').textContent = game.dataset.rules
  if (!preview.open) preview.showModal()
}
for (const game of games) game.onclick = () => show(game)
for (const button of filters) button.onclick = () => {
  filters.forEach(item => item.setAttribute('aria-pressed', item === button))
  games.forEach(game => game.hidden = button !== filters[0] && game.dataset.group !== button.textContent)
}
for (const button of document.querySelectorAll('.random')) button.onclick = () => {
  const pool = games.filter(game => game !== last && !game.hidden)
  show(pool[Math.floor(Math.random() * pool.length)])
}
preview.querySelector('#close').onclick = () => preview.close()
preview.querySelector('a').onclick = () => preview.close()
preview.onclick = event => {
  if (event.target === preview) preview.close()
}

const mode = document.getElementById('mode')
const root = document.documentElement
mode.setAttribute('aria-pressed', root.classList.contains('dark'))
mode.addEventListener('click', () => {
  const enabled = root.classList.toggle('dark')
  mode.setAttribute('aria-pressed', enabled)
  try { localStorage.setItem('pine-dark', enabled ? '1' : '0') } catch {}
})

const dialog = document.getElementById('search')
const query = document.getElementById('query')
const results = [...document.querySelectorAll('#results a')]
function filterTitles() {
  const term = query.value.toLowerCase().trim()
  for (const item of results) item.hidden = !item.textContent.toLowerCase().includes(term)
  document.querySelector('#results p').hidden = results.some(item => !item.hidden)
}
document.getElementById('search-open').addEventListener('click', () => {
  query.value = ''
  filterTitles()
  dialog.showModal()
})
document.getElementById('close').addEventListener('click', () => dialog.close())
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close() })
query.addEventListener('input', filterTitles)
query.addEventListener('keydown', event => {
  if (event.key === 'Enter') results.find(item => !item.hidden)?.click()
})

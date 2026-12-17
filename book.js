const byId = (id) => document.getElementById(id)
const personalKey = 'poteto.entries'
const repoEntries =
  typeof personalEntries === 'undefined' ? [] : personalEntries
let legacy = []
try {
  const stored = JSON.parse(localStorage.getItem(personalKey))
  if (Array.isArray(stored))
    legacy = stored.filter(
      (w) => !repoEntries.some((r) => r.localId === w.localId),
    )
} catch {}
let personal = repoEntries.concat(legacy)
let fileHandle
let snapshot = JSON.stringify(repoEntries)
const migrate = byId('migrate')
const statusText = byId('repo-status')
migrate.hidden = !legacy.length
migrate.textContent = 'Import browser terms into repo (' + legacy.length + ')'
const prefix = 'const personalEntries = '
async function writePersonal(next) {
  if (!window.showOpenFilePicker)
    throw new Error(
      'Open this page in desktop Chrome or Edge to write personal.js.',
    )
  if (!fileHandle) {
    const [handle] = await window.showOpenFilePicker({ multiple: false })
    if (handle.name !== 'personal.js')
      throw new Error('Choose personal.js from this dictionary folder.')
    fileHandle = handle
  }
  const file = await fileHandle.getFile()
  const text = await file.text()
  if (
    !text.startsWith(prefix) ||
    JSON.stringify(JSON.parse(text.slice(prefix.length))) !== snapshot
  ) {
    fileHandle = null
    throw new Error(
      'The selected file differs from this page. Refresh before saving or choose the matching checkout.',
    )
  }
  const stream = await fileHandle.createWritable({ mode: 'exclusive' })
  await stream.write(prefix + JSON.stringify(next, null, 2) + '\n')
  await stream.close()
  snapshot = JSON.stringify(next)
  migrate.hidden = true
  statusText.textContent = 'Saved in personal.js. Commit and push to sync.'
}
function saveError(error) {
  return error.name === 'AbortError'
    ? 'Save canceled. No changes written.'
    : error.message
}
migrate.onclick = async () => {
  migrate.disabled = true
  try {
    await writePersonal(personal)
  } catch (error) {
    statusText.textContent = saveError(error)
  } finally {
    migrate.disabled = false
  }
}
const sortTerms = (a, b) => a.term.localeCompare(b.term, 'en')
const words = dictionaryWords.concat(personal).sort(sortTerms)
const entries = byId('entries'),
  query = byId('query'),
  sourceFilter = byId('source')
function author(source) {
  if (source === 'poteto') return '@poteto'
  if (source === 'other') return 'Uncredited'
  return source
}
function sourceWords() {
  return sourceFilter.value
    ? words.filter((w) => w.source === sourceFilter.value)
    : words
}
function refreshSources() {
  const sources = [...new Set(words.map((w) => w.source))].sort((a, b) =>
    author(a).localeCompare(author(b)),
  )
  sourceFilter.replaceChildren(
    new Option('All sources', ''),
    ...sources.map((s) => new Option(author(s), s)),
  )
  byId('authors').replaceChildren(
    ...sources
      .filter((s) => s !== 'other')
      .map((s) => new Option(author(s), author(s))),
  )
  byId('category-options').replaceChildren(
    ...categories.slice(2).map((c) => new Option(c, c)),
  )
}
const crossListings = new Map([
  ['anaphora', 'Elements of Eloquence'],
  ['antithesis', 'Elements of Eloquence'],
  ['fixed ratio reward', 'Psychology'],
  ['variable ratio rewards', 'Psychology'],
  ['intrinsic motivation', 'Psychology'],
  ['extrinsic motivation', 'Psychology'],
  ['dark pattern', 'Dark patterns'],
  ['confirmshaming', 'Dark patterns'],
  ['false urgency', 'Dark patterns'],
  ['loss stacking', 'Dark patterns'],
  ['obstruction', 'Dark patterns'],
])

const searchAliases = new Map([
  ['false urgency', 'fake urgency'],
  ['fixed ratio reward', 'fixed ratio schedule'],
  ['variable ratio rewards', 'variable ratio schedule'],
])

function topicsFor(word) {
  const extra = crossListings.get(word.term)
  return extra ? [word.category, extra] : [word.category]
}

const aiDialog = byId('ai-dialog')
const copyStatus = byId('copy-status')
const manualCopy = byId('manual-copy')
const promptText = byId('ai-prompt').textContent

function refreshExport() {
  byId('ai-count').textContent = words.length
  copyStatus.textContent = ''
  manualCopy.hidden = true
  manualCopy.value = ''
}

async function copy(value, message) {
  const list = words
  refreshExport()
  try {
    await navigator.clipboard.writeText(value)
    if (list === words) copyStatus.textContent = message
  } catch {
    if (list !== words || !aiDialog.open) return
    copyStatus.textContent = 'Copy the selected text below.'
    manualCopy.value = value
    manualCopy.hidden = false
    manualCopy.focus()
    manualCopy.select()
  }
}

byId('give-ai').onclick = () => {
  refreshExport()
  aiDialog.showModal()
}
byId('close-ai').onclick = () => aiDialog.close()
byId('copy-text').onclick = () => {
  const lines = words.map(
    ({ term, category, source, definition, url }) =>
      term +
      ' (' +
      category +
      ' · ' +
      author(source) +
      (url ? ' ' + url : '') +
      ') — ' +
      definition,
  )
  copy(
    promptText + '\n\n' + lines.join('\n'),
    'Copied the prompt and all entries.',
  )
}
byId('copy-json').onclick = () =>
  copy(JSON.stringify(words), 'Copied all entries as JSON.')
byId('copy-prompt').onclick = () => copy(promptText, 'Copied the prompt.')

const filters = byId('filters'),
  mobile = byId('mobile-filter'),
  detail = document.querySelector('article')
const narrow = matchMedia('(max-width:720px)')
const categories = [
  'All terms',
  'Saved',
  ...new Set(words.flatMap(topicsFor).sort((a, b) => a.localeCompare(b))),
]
const storageKey = 'poteto.saved'
let saved = new Set(),
  selected = new Set(),
  results = [],
  current
try {
  saved = new Set(JSON.parse(localStorage.getItem(storageKey) || '[]'))
} catch {}
const key = (w) => w.localId || JSON.stringify([w.term, w.category])
const escapeText = (text) =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
const palette = [
  '#da8844',
  '#567fe0',
  '#bb58ae',
  '#69a449',
  '#258eac',
  '#8354d6',
]
function color(c) {
  return (
    { 'Color theory': '#e55c70', 'BJ Fogg': '#9256da', UX: '#12a188' }[c] ||
    palette[categories.indexOf(c) % palette.length]
  )
}
function badge(c) {
  return `<span style="--c:${color(c)}"><i></i>${escapeText(c)}</span>`
}
function matches(w, index) {
  if (index === 0) return true
  if (index === 1) return saved.has(key(w))
  return topicsFor(w).includes(categories[index])
}
function renderFilters() {
  const source = sourceWords()
  const options = byId('mobile-options')
  const offset = options.scrollTop
  const top = filters.scrollTop
  filters.innerHTML = categories
    .map((c, i) => {
      const count = source.filter((w) => matches(w, i)).length
      const active = i === 0 ? !selected.size : selected.has(i)
      const icon =
        i === 0 ? '▦' : i === 1 ? '☆' : `<i style="--c:${color(c)}"></i>`
      return (
        (i === 2 ? '<h4>Categories</h4>' : '') +
        `<button data-filter="${i}" aria-pressed="${active}" class="${active ? 'on' : ''}">${icon}${escapeText(c)}<small>${count}</small></button>`
      )
    })
    .join('')
  filters.scrollTop = top
  options.innerHTML = filters.innerHTML
  options.scrollTop = offset
  mobile.querySelector('summary').textContent = 'Filter: ' + filterTitle()
}
function filterTitle() {
  if (selected.size > 1) return selected.size + ' categories'
  return categories[[...selected][0] ?? 0]
}
// Direct navigation from the details panel opens just that category.
function choose(index) {
  selected.clear()
  if (index) selected.add(index)
  query.value = ''
  renderFilters()
  renderList()
}
function toggleFilter(event) {
  const button = event.target.closest('button')
  if (!button) return
  const index = Number(button.dataset.filter)
  if (index < 2) choose(index)
  else {
    selected.delete(1)
    if (!selected.delete(index)) selected.add(index)
    renderFilters()
    renderList()
  }
  event.currentTarget
    .querySelector(`[data-filter="${index}"]`)
    .focus({ preventScroll: true })
}
filters.onclick = toggleFilter
byId('mobile-options').onclick = toggleFilter
document.addEventListener(
  'click',
  (event) => {
    if (!mobile.contains(event.target)) mobile.open = false
  },
  true,
)
function renderList() {
  const q = query.value
    .trim()
    .toLowerCase()
    .replace(/^b\.\s*j\.?(?= |$)/, 'bj')
  const indices = [...selected]
  results = sourceWords().filter(
    (w) =>
      (!indices.length || indices.some((index) => matches(w, index))) &&
      (!q ||
        searchAliases.get(w.term)?.includes(q) ||
        [w.term, w.definition, author(w.source), ...topicsFor(w)].some((v) =>
          v.toLowerCase().includes(q),
        )),
  )
  const order = byId('sort').value
  if (order === 'category')
    results.sort((a, b) => a.category.localeCompare(b.category))
  if (order === 'desc') results.reverse()
  document.querySelector('h1').textContent = filterTitle()
  byId('count').textContent =
    results.length + (results.length === 1 ? ' entry' : ' entries')
  entries.innerHTML =
    results
      .map(
        (w, i) =>
          `<button data-index="${i}"><div class="line"><strong>${escapeText(w.term)}</strong>${badge(w.category)}</div><p>${escapeText(w.definition)}</p><small class="credit">${escapeText(author(w.source))}</small></button>`,
      )
      .join('') || '<p>No matches. Try another search or choose All terms.</p>'
  entries.scrollTop = 0
  show(0, false)
}
function show(index, open = true) {
  current = results[index]
  entries.querySelector('.active')?.classList.remove('active')
  detail.hidden = !current || (narrow.matches && !open)
  document.querySelector('section').inert = narrow.matches && !detail.hidden
  document.querySelector('aside').inert = narrow.matches && !detail.hidden
  if (!current) return
  entries.children[index].classList.add('active')
  const { term, category, definition } = current
  const related = sourceWords()
    .filter((w) => w !== current && w.category === category)
    .slice(0, 5)
  const accent = term === 'accent color'
  const dots = Array.from(
    { length: 24 },
    (_, k) =>
      `<circle cx="${35 + (k % 6) * 38}" cy="${27 + Math.floor(k / 6) * 38}" r="15" fill="${k === 10 ? color(category) : '#fff'}"/>`,
  ).join('')
  detail.innerHTML = `<button class="back">← Back to results</button>
<div class="line"><h4>Term details</h4><button id="save">${saved.has(key(current)) ? '★ Saved' : '☆ Save'}</button></div>
<svg class="art" aria-hidden="true" viewBox="0 0 260 168" style="background:${color(category)}20">${dots}</svg>
<button class="badge">${badge(category)}</button>
<h2>${escapeText(term)}</h2><div id="credit"></div><p>${escapeText(definition)}</p>
${accent ? '<footer><b>In practice</b><p>In a row of neutral buttons, a coral “Continue” button draws your eye to the next step.</p></footer>' : ''}
${related.length ? '<h4>More in ' + escapeText(category) + '</h4>' : ''}
${related.map((w) => `<button class="rel">${escapeText(w.term)}<small>↗</small></button>`).join('')}`
  const credit = byId('credit')
  credit.textContent = author(current.source)
  if (current.url && /^https?:\/\//i.test(current.url)) {
    const link = document.createElement('a')
    link.href = current.url
    link.target = '_blank'
    link.rel = 'noopener noreferrer'
    link.textContent = 'Original post'
    credit.append(link)
  }
  if (personal.includes(current)) {
    const edit = document.createElement('button')
    edit.textContent = 'Edit'
    edit.onclick = () => editEntry(current)
    credit.append(edit)
  }
  detail.scrollTop = 0
  detail.querySelector('.back').onclick = back
  detail.querySelector('.badge').onclick = () =>
    choose(categories.indexOf(category))
  detail.querySelectorAll('.rel').forEach(
    (button, i) =>
      (button.onclick = () => {
        choose(categories.indexOf(category))
        show(results.indexOf(related[i]))
        entries.querySelector('.active').scrollIntoView({ block: 'nearest' })
      }),
  )
  byId('save').onclick = () => {
    const id = key(current)
    if (saved.has(id)) saved.delete(id)
    else saved.add(id)
    renderFilters()
    if (selected.has(1)) renderList()
    else {
      show(index)
      byId('save').focus()
    }
    try {
      localStorage.setItem(storageKey, JSON.stringify([...saved]))
    } catch {
      byId('count').textContent = 'Saved for this session only'
    }
  }
  if (open && narrow.matches) detail.querySelector('.back').focus()
}
function back() {
  show(results.indexOf(current), false)
  entries.querySelector('.active')?.focus()
}
entries.onclick = (e) => {
  const button = e.target.closest('button')
  if (button) show(Number(button.dataset.index))
}
query.oninput = renderList
byId('sort').onchange = renderList
sourceFilter.onchange = () => {
  renderFilters()
  renderList()
}
narrow.onchange = () => show(results.indexOf(current), false)
document.addEventListener('keydown', (e) => {
  if (aiDialog.open || editor.open) return
  if (mobile.open && e.key === 'Escape') {
    mobile.open = false
    mobile.querySelector('summary').focus()
    return
  }
  if (narrow.matches && !detail.hidden) {
    if (e.key === 'Escape') back()
    return
  }
  if (e.key === 'Escape') {
    query.value = ''
    query.blur()
    renderList()
  }
  if (e.key === '/' && e.target !== query && !e.metaKey && !e.ctrlKey) {
    e.preventDefault()
    query.focus()
  }
})
const editor = byId('editor'),
  form = byId('entry-form')
let editing
function editEntry(entry) {
  editing = entry
  form.reset()
  byId('editor-title').textContent = entry ? 'Edit term' : 'Add term'
  byId('form-error').textContent = ''
  if (entry) {
    for (const field of ['term', 'category', 'definition', 'source', 'url'])
      form.elements[field].value =
        field === 'source' ? author(entry.source) : entry[field] || ''
  }
  editor.showModal()
}
byId('add-entry').onclick = () => editEntry()
byId('cancel-entry').onclick = () => editor.close()
form.onsubmit = async (event) => {
  event.preventDefault()
  const entry = Object.fromEntries(
    [...new FormData(form)].map(([k, v]) => [k, v.trim()]),
  )
  const error = byId('form-error')
  if (!entry.term || !entry.definition || !entry.category || !entry.source) {
    error.textContent = 'Fill in all required fields.'
    return
  }
  if (entry.url && !/^https?:\/\//i.test(entry.url)) {
    error.textContent = 'Use a link starting with https:// or http://.'
    return
  }
  const same = (a, b) => a.toLowerCase() === b.toLowerCase()
  entry.source =
    words.find((w) => same(author(w.source), entry.source))?.source ||
    entry.source
  entry.category =
    categories.slice(2).find((c) => same(c, entry.category)) || entry.category
  if (categories.slice(0, 2).some((c) => same(c, entry.category))) {
    error.textContent = 'Choose a category other than Saved or All terms.'
    return
  }
  entry.localId = editing?.localId || crypto.randomUUID()
  const next = editing
    ? personal.map((w) => (w === editing ? entry : w))
    : [...personal, entry]
  const submit = form.querySelector('[type=submit]')
  submit.disabled = true
  try {
    await writePersonal(next)
  } catch (reason) {
    error.textContent = saveError(reason)
    return
  } finally {
    submit.disabled = false
  }
  personal = next
  words.splice(0, words.length, ...dictionaryWords, ...personal)
  words.sort(sortTerms)
  categories.splice(
    2,
    Infinity,
    ...new Set(words.flatMap(topicsFor).sort((a, b) => a.localeCompare(b))),
  )
  editor.close()
  refreshSources()
  choose(0)
  show(results.indexOf(entry))
  entries.querySelector('.active').scrollIntoView({ block: 'nearest' })
}
refreshSources()

choose(0)
show(
  Math.max(
    0,
    results.findIndex((w) => w.term === 'accent color'),
  ),
  false,
)

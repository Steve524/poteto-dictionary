const byId = id => document.getElementById(id)
const entries = byId('entries')
const alphabet = byId('alphabet')
const query = byId('query')
const topic = byId('topic')
const title = byId('title')
const notice = byId('notice')
const credit = document.querySelector('aside')
const attribution = credit.textContent
const potetoOnly = byId('poteto-only')
const sort = new Intl.Collator('en', { sensitivity: 'base' })
let words = []
function initial(term) {
  const letter = term.normalize('NFD')[0].toUpperCase()
  return /^[A-Z]$/.test(letter) ? letter : '#'
}

function column(items) {
  const section = document.createElement('section')
  let previous
  for (const {term, definition, category} of items) {
    const letter = initial(term)
    if (letter !== previous) {
      const heading = document.createElement('h2')
      heading.textContent = letter
      section.append(heading)
      previous = letter
    }
    const item = document.createElement('dl')
    const name = document.createElement('dt')
    const label = document.createElement('i')
    const meaning = document.createElement('dd')
    label.textContent = topic.value || category
    name.append(term, ' ', label)
    meaning.textContent = definition
    item.append(name, meaning)
    section.append(item)
  }
  return section
}

function buildIndex() {
  const starts = new Map([...entries.querySelectorAll('h2')].map(h => [h.textContent, h]))
  alphabet.replaceChildren()
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' + (starts.has('#') ? '#' : '')
  for (const letter of letters) {
    const button = document.createElement('button')
    button.textContent = letter
    button.disabled = !starts.has(letter)
    button.onclick = () => {
      const heading = starts.get(letter)
      heading.tabIndex = -1
      heading.focus({preventScroll:true})
      heading.scrollIntoView()
    }
    alphabet.append(button)
  }
}

function sourceWords() {
  return potetoOnly.checked ? words.filter(word => word.source === 'poteto') : words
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
  ['obstruction', 'Dark patterns']
])

const searchAliases = new Map([
  ['false urgency', 'fake urgency'],
  ['fixed ratio reward', 'fixed ratio schedule'],
  ['variable ratio rewards', 'variable ratio schedule']
])

function topicsFor(word) {
  const extra = crossListings.get(word.term)
  return extra ? [word.category, extra] : [word.category]
}

function updateTopics() {
  const selected = topic.value
  const categories = [...new Set(sourceWords().flatMap(topicsFor))].sort(sort.compare)
  topic.replaceChildren(new Option('All topics', ''), ...categories.map(name => new Option(name, name)))
  if (categories.includes(selected)) topic.value = selected
}

function layout() {
  const text = query.value.trim().toLowerCase().replace(/^b\.\s*j\.?(?= |$)/, 'bj')
  const matches = sourceWords().filter(word => {
    const topics = topicsFor(word)
    if (topic.value && !topics.includes(topic.value)) return false
    return !text || searchAliases.get(word.term)?.includes(text) ||
      [word.term, ...topics, word.definition].some(value => value.toLowerCase().includes(text))
  })
  entries.replaceChildren(column(matches))
  byId('count').textContent = matches.length + (matches.length === 1 ? ' entry' : ' entries')
  notice.textContent = matches.length ? '' : 'No entries found. Try a different word.'
  if (byId('lookup').hidden) buildIndex()
  window.scrollTo(0, 0)
}

function search(open) {
  alphabet.hidden = open
  byId('lookup').hidden = !open
  byId('find').setAttribute('aria-expanded', String(open))
  if (open) {

    updateTopics()
    query.focus({preventScroll:true})
  } else {
    query.value = ''
    topic.value = ''
    layout()
    byId('find').focus({preventScroll:true})
  }
}

const reading = byId('reading')
const portrait = byId('portrait')
const canvas = portrait.querySelector('canvas')
const image = new Image()
image.src = 'poteto.png'
const motion = matchMedia('(prefers-reduced-motion: reduce)')

function inkMask() {
  const size = image.naturalWidth * 2
  const mask = document.createElement('canvas')
  mask.width = mask.height = size
  const ctx = mask.getContext('2d')
  ctx.drawImage(image, 0, 0, size, size)
  ctx.globalCompositeOperation = 'darken'
  for (const [x, y] of [[-1,0],[1,0],[0,-1],[0,1]]) {
    ctx.drawImage(image, x, y, size, size)
  }
  const pixels = ctx.getImageData(0, 0, size, size)
  const data = pixels.data
  for (let i = 0; i < data.length; i += 4) {
    const light = .2126 * data[i] + .7152 * data[i+1] + .0722 * data[i+2]
    data[i+3] *= Math.min(1, Math.max(.025, (241 - light) / 164))
  }
  ctx.putImageData(pixels, 0, 0)
  return mask
}

const typeSize = 19

function typeset(dictionary) {
  const size = canvas.width
  const ctx = canvas.getContext('2d')
  ctx.globalCompositeOperation = 'source-over'
  ctx.clearRect(0, 0, size, size)
  const text = [
    title.innerText,
    ...dictionary.map(({term}) => term),
    ...dictionary.flatMap(({term, category, definition}) => [term, category, definition])
  ]
  const tokens = text.join(' ').split(/\s+/)
  const positions = new Map()
  ctx.font = '700 ' + typeSize + 'px Book, Georgia, serif'
  ctx.textBaseline = 'middle'
  ctx.lineWidth = .7
  const radius = size / 2
  let index = 0
  for (let y = 8; y < size; y += 16) {
    const half = Math.sqrt(radius ** 2 - (radius - y) ** 2)
    const right = radius + half
    let x = radius - half + 2
    while (x < right) {
      const token = tokens[index % tokens.length]
      const width = ctx.measureText(token).width
      const remaining = right - x
      if (width > remaining && remaining < half) {
        if (remaining > 6) ctx.fillText(token, x, y)
        break
      }
      index++
      ctx.fillText(token, x, y, remaining)
      ctx.strokeText(token, x, y, remaining)
      if (!positions.has(token)) {
        positions.set(token, {x: x / size, y: y / size})
      }
      x += width + 3.5
    }
  }
  ctx.globalCompositeOperation = 'destination-in'
  ctx.drawImage(inkMask(), 0, 0, size, size)
  return positions
}

function movingWords(positions) {
  const paper = portrait.getBoundingClientRect()
  const target = canvas.getBoundingClientRect()
  const fragment = document.createDocumentFragment()
  const flights = []
  const range = document.createRange()
  const walker = document.createTreeWalker(reading, NodeFilter.SHOW_TEXT)
  while (walker.nextNode()) {
    const node = walker.currentNode
    if (!node.textContent.trim() || !node.parentElement.getClientRects().length) continue
    const style = getComputedStyle(node.parentElement)
    for (const match of node.textContent.matchAll(/\S+/gu)) {
      const word = match[0]
      range.setStart(node, match.index)
      range.setEnd(node, match.index + word.length)
      const box = range.getBoundingClientRect()
      if (!box.width || box.top >= innerHeight || box.bottom < 0) continue
      const copy = document.createElement('span')
      copy.textContent = word
      Object.assign(copy.style, {
        left: box.left - paper.left + 'px', top: box.top - paper.top + 'px',
        font: style.font, lineHeight: box.height + 'px',
        letterSpacing: style.letterSpacing, color: style.color
      })
      fragment.append(copy)
      const i = flights.length
      const angle = i * 2.4
      const end = positions.get(word) ?? {x: .5 + .32 * Math.cos(angle), y: .5 + .32 * Math.sin(angle)}
      const x = target.left + end.x * target.width - box.left
      const y = target.top + end.y * target.height - box.top - box.height / 2
      const scale = typeSize * target.width / canvas.width / parseFloat(style.fontSize)
      const arc = Math.sin(angle + 1) * target.width * .15
      flights.push({copy, x, y, scale, arc, delay: (i * 73) % 310})
    }
  }
  portrait.append(fragment)
  return flights.map(({copy, x, y, scale, arc, delay}) => copy.animate([
    {transform:'none', opacity:1},
    {
      transform: `translate(${x * .42 + arc}px, ${y * .42 - 48}px) rotate(${arc / 4}deg) scale(${Math.sqrt(scale)})`,
      opacity:.9, offset:.46
    },
    {transform: `translate(${x}px, ${y}px) scale(${scale})`, opacity:0}
  ], {duration:1050, delay, easing:'cubic-bezier(.36,0,.2,1)', fill:'both'}))
}

let destinations
let animations = []

function clearFlights() {
  for (const animation of animations) animation.cancel()
  animations = []
  portrait.querySelectorAll('span').forEach(span => span.remove())
}

function centerPortrait() {
  clearFlights()
  const box = portrait.getBoundingClientRect()
  const top = Math.max(box.top, 0)
  const height = Math.min(innerHeight, box.bottom) - top
  canvas.style.width = Math.min(box.width * .93, height * .92) + 'px'
  canvas.style.top = top - box.top + height / 2 + 'px'
}

async function reveal() {
  if (!portrait.hidden) return
  try {
    await Promise.all([image.decode(), document.fonts.ready, dictionaryReady])
    if (!words.length) return
    destinations ??= typeset(words)
    credit.textContent = attribution
  } catch {
    credit.textContent = 'The portrait could not load. Reload to try again.'
    return
  }
  if (!portrait.hidden) return
  portrait.hidden = false
  centerPortrait()
  if (!motion.matches) {
    animations = movingWords(destinations)
    animations.push(canvas.animate([{opacity:0, scale:'.9'}, {opacity:1, scale:'1'}],
      {delay:350, duration:1050, easing:'ease-out', fill:'both'}))
  }
  reading.inert = true
  portrait.focus({preventScroll:true})
  window.addEventListener('resize', centerPortrait)
}

async function restore() {
  if (portrait.hidden || portrait.disabled) return
  portrait.disabled = true
  for (const animation of animations) {
    animation.reverse()
    animation.playbackRate = -1.6
  }
  await Promise.allSettled(animations.map(animation => animation.finished))
  clearFlights()
  window.removeEventListener('resize', centerPortrait)
  portrait.hidden = true
  portrait.disabled = false
  reading.inert = false
  title.focus({preventScroll:true})
}

title.onclick = reveal
portrait.onclick = restore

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
  const lines = words.map(({term, category, source, definition}) =>
    term + ' (' + category + ' · ' + (source === 'poteto' ? '@poteto' : source) + ') — ' + definition
  )
  copy(promptText + '\n\n' + lines.join('\n'), 'Copied the prompt and all entries.')
}
byId('copy-json').onclick = () => copy(JSON.stringify(words), 'Copied all entries as JSON.')
byId('copy-prompt').onclick = () => copy(promptText, 'Copied the prompt.')

function load() {
  try {
    words = dictionaryWords.sort((a,b) => sort.compare(a.term, b.term))
    byId('give-ai').disabled = false
    layout()
    potetoOnly.onchange = () => {
      if (!byId('lookup').hidden) updateTopics()
      layout()
    }
    byId('find').onclick = () => search(byId('lookup').hidden)
    byId('close').onclick = () => search(false)
    query.oninput = () => layout()
    topic.onchange = () => layout()
    document.addEventListener('keydown', event => {
      if (aiDialog.open) return
      if (!portrait.hidden) {
        if (event.key === 'Escape') restore()
        return
      }
      if (event.key === 'Escape' && !byId('lookup').hidden) search(false)
      if (event.key === '/' && byId('lookup').hidden && !event.metaKey && !event.ctrlKey) {
        event.preventDefault()
        search(true)
      }
    })
  } catch {
    notice.textContent = 'The dictionary could not load. Reload to try again.'
  }
}

const dictionaryReady = load()

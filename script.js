function burstHearts(container, count) {
  for (let i = 0; i < count; i++) {
    const h = document.createElement('div')
    h.className = 'heart'
    const size = 10 + Math.random() * 16
    h.style.width = size + 'px'
    h.style.height = size + 'px'
    h.style.left = Math.random() * 100 + '%'
    h.style.setProperty('--tx', (Math.random() * 60 - 30) + 'px')
    h.style.setProperty('--dur', (2 + Math.random() * 3) + 's')
    container.appendChild(h)
    setTimeout(() => h.remove(), 5200)
  }
}

var finalRainInterval = null

function startNoFloating(el) {
  if (!el) return
  const move = () => {
    const rect = el.getBoundingClientRect()
    const maxX = window.innerWidth - rect.width - 12
    const maxY = window.innerHeight - rect.height - 12
    const x = Math.max(8, Math.random() * maxX)
    const y = Math.max(8, Math.random() * maxY)
    el.style.left = x + 'px'
    el.style.top = y + 'px'
  }
  el.style.left = '50%'
  el.style.top = '20%'
  setInterval(move, 1200)
}

function startHeartRain(container) {
  if (finalRainInterval) clearInterval(finalRainInterval)
  for (let i = 0; i < 20; i++) {
    spawnRainHeart(container)
  }
  finalRainInterval = setInterval(() => {
    for (let i = 0; i < 8; i++) spawnRainHeart(container)
  }, 800)
  setTimeout(() => {
    clearInterval(finalRainInterval)
    finalRainInterval = null
  }, 12000)
}

function spawnRainHeart(container) {
  const h = document.createElement('div')
  h.className = 'rain-heart'
  const size = 10 + Math.random() * 18
  h.style.width = size + 'px'
  h.style.height = size + 'px'
  h.style.left = Math.random() * 100 + '%'
  h.style.setProperty('--tx', (Math.random() * 40 - 20) + 'px')
  h.style.setProperty('--dur', (2 + Math.random() * 2.5) + 's')
  container.appendChild(h)
  setTimeout(() => h.remove(), 5200)
}

function revealFinalParas() {
  const finalParas = document.querySelectorAll('#final-love .para')
  finalParas.forEach((p, i) => {
    const delay = 600 + i * 1800
    setTimeout(() => p.classList.add('show'), delay)
  })
}
window.addEventListener('DOMContentLoaded', () => {
  const bg = document.querySelector('.bg-hearts')
  const openingLines = document.querySelectorAll('.opening .line')
  const music = document.getElementById('bgMusic')
  let musicStarted = false
  const firstMeeting = document.getElementById('first-meeting')
  const fmLines = document.querySelectorAll('#first-meeting .line')
  let fmTriggered = false
  const firstChat = document.getElementById('first-chat')
  const fcLines = document.querySelectorAll('#first-chat .line')
  const chatBubbles = document.querySelector('#first-chat .chat-bubbles')
  let fcTriggered = false
  const firstIly = document.getElementById('first-ily')
  const ilyLines = document.querySelectorAll('#first-ily .line')
  const pulseHeart = document.querySelector('#first-ily .pulse-heart')
  let ilyTriggered = false
  const engagement = document.getElementById('engagement')
  const engLines = document.querySelectorAll('#engagement .line')
  const ring = document.querySelector('#engagement .ring')
  let engTriggered = false
  const emotional = document.getElementById('emotional')
  const emoLines = document.querySelectorAll('#emotional .line')
  let emoTriggered = false
  const question6 = document.getElementById('question-6')
  const qLine = document.querySelector('#question-6 .big-text')
  const qOptions = document.querySelectorAll('#question-6 .option')
  let qTriggered = false
  const fun7 = document.getElementById('fun-7')
  const funLines = document.querySelectorAll('#fun-7 .line')
  const yes7 = document.getElementById('yes7')
  const no7 = document.getElementById('no7')
  let funTriggered = false
  const endScreen = document.getElementById('end-screen')
  const endFill = document.querySelector('#end-screen .end-fill')
  const endLines = document.querySelectorAll('#end-screen .line')
  let endTriggered = false
  const finalLove = document.getElementById('final-love')
  const finalParas = document.querySelectorAll('#final-love .para')
  let finalRainInterval = null

  openingLines.forEach((line, i) => {
    const delay = 800 + i * 900
    line.style.setProperty('--d', delay + 'ms')
    setTimeout(() => {
      line.classList.add('show', 'romance')
      burstHearts(bg, 6)
    }, delay)
  })

  function startMusic() {
    if (music && !musicStarted) {
      music.play().catch(() => {})
      musicStarted = true
    }
  }
  document.addEventListener('touchstart', startMusic, { once: true })
  document.addEventListener('click', startMusic, { once: true })

  setTimeout(() => burstHearts(bg, 12), 600)
  setInterval(() => burstHearts(bg, 5), 3500)

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.target === firstMeeting && e.isIntersecting && !fmTriggered) {
        fmTriggered = true
        burstHearts(bg, 18)
        fmLines.forEach((line, i) => {
          const delay = 400 + i * 900
          setTimeout(() => {
            line.classList.add('show')
            burstHearts(bg, 6)
          }, delay)
        })
        observer.unobserve(firstMeeting)
      }
      if (e.target === firstChat && e.isIntersecting && !fcTriggered) {
        fcTriggered = true
        spawnChatBubbles(chatBubbles, 10)
        fcLines.forEach((line, i) => {
          const delay = 300 + i * 900
          setTimeout(() => {
            line.classList.add('show')
            spawnChatBubbles(chatBubbles, 3)
          }, delay)
        })
        setInterval(() => spawnChatBubbles(chatBubbles, 4), 4000)
        observer.unobserve(firstChat)
      }
      if (e.target === firstIly && e.isIntersecting && !ilyTriggered) {
        ilyTriggered = true
        if (pulseHeart) pulseHeart.classList.add('animate')
        ilyLines.forEach((line, i) => {
          const delay = 300 + i * 900
          setTimeout(() => {
            line.classList.add('show')
            burstHearts(bg, 8)
          }, delay)
        })
        observer.unobserve(firstIly)
      }
      if (e.target === engagement && e.isIntersecting && !engTriggered) {
        engTriggered = true
        if (ring) ring.classList.add('animate')
        goldenSparkles(bg, 16)
        engLines.forEach((line, i) => {
          const delay = 350 + i * 900
          setTimeout(() => {
            line.classList.add('show')
            goldenSparkles(bg, 6)
          }, delay)
        })
        observer.unobserve(engagement)
      }
      if (e.target === emotional && e.isIntersecting && !emoTriggered) {
        emoTriggered = true
        emoLines.forEach((line, i) => {
          const delay = 700 + i * 1200
          setTimeout(() => {
            line.classList.add('show')
          }, delay)
        })
        observer.unobserve(emotional)
      }
      if (e.target === question6 && e.isIntersecting && !qTriggered) {
        qTriggered = true
        if (qLine) {
          setTimeout(() => qLine.classList.add('show'), 400)
          burstHearts(bg, 14)
        }
        observer.unobserve(question6)
      }
      if (e.target === fun7 && e.isIntersecting && !funTriggered) {
        funTriggered = true
        funLines.forEach((line, i) => {
          const delay = 400 + i * 900
          setTimeout(() => {
            line.classList.add('show')
            burstHearts(bg, 6)
          }, delay)
        })
        startNoFloating(no7)
        observer.unobserve(fun7)
      }
      if (e.target === endScreen && e.isIntersecting && !endTriggered) {
        endTriggered = true
        endLines.forEach((l, i) => {
          const delay = 400 + i * 1200
          setTimeout(() => l.classList.add('show'), delay)
        })
        startEndFill(endFill)
        observer.unobserve(endScreen)
      }
    })
  }, { threshold: 0.35 })
  if (firstMeeting) observer.observe(firstMeeting)
  if (firstChat) observer.observe(firstChat)
  if (firstIly) observer.observe(firstIly)
  if (engagement) observer.observe(engagement)
  if (emotional) observer.observe(emotional)
  if (question6) observer.observe(question6)
  if (fun7) observer.observe(fun7)
  if (endScreen) observer.observe(endScreen)

  qOptions.forEach((btn) => {
    btn.addEventListener('click', () => {
      burstHearts(bg, 22)
      const next = document.getElementById('final-love')
      if (next) next.scrollIntoView({ behavior: 'smooth', block: 'start' })
      revealFinalParas()
    })
  })

  if (yes7) {
    yes7.addEventListener('click', () => {
      burstHearts(bg, 24)
      const next = document.getElementById('final-love')
      if (next) next.scrollIntoView({ behavior: 'smooth', block: 'start' })
      startHeartRain(bg)
      revealFinalParas()
    })
  }
})

function spawnChatBubbles(container, count) {
  if (!container) return
  for (let i = 0; i < count; i++) {
    const b = document.createElement('div')
    b.className = 'bubble ' + (Math.random() > 0.5 ? 'left' : 'right')
    const w = 70 + Math.random() * 90
    b.style.left = Math.random() * 90 + '%'
    b.style.width = w + 'px'
    b.style.setProperty('--tx', (Math.random() * 60 - 30) + 'px')
    b.style.setProperty('--dur', (3 + Math.random() * 3) + 's')
    b.textContent = Math.random() > 0.5 ? 'Hi ❤️' : '😊'
    container.appendChild(b)
    setTimeout(() => b.remove(), 5200)
  }
}

function goldenSparkles(container, count) {
  for (let i = 0; i < count; i++) {
    const s = document.createElement('div')
    s.className = 'sparkle'
    const size = 6 + Math.random() * 10
    s.style.width = size + 'px'
    s.style.height = size + 'px'
    s.style.left = Math.random() * 100 + '%'
    s.style.setProperty('--tx', (Math.random() * 60 - 30) + 'px')
    s.style.setProperty('--dur', (2.2 + Math.random() * 3) + 's')
    container.appendChild(s)
    setTimeout(() => s.remove(), 5200)
  }
}

function startEndFill(container) {
  if (!container) return
  let t = 0
  const interval = setInterval(() => {
    for (let i = 0; i < 10; i++) spawnFillHeart(container)
    t += 1
    if (t > 20) clearInterval(interval)
  }, 300)
}

function spawnFillHeart(container) {
  const h = document.createElement('div')
  h.className = 'fill-heart'
  const size = 12 + Math.random() * 22
  h.style.width = size + 'px'
  h.style.height = size + 'px'
  h.style.left = Math.random() * 100 + '%'
  h.style.top = Math.random() * 100 + '%'
  h.style.setProperty('--dur', (6 + Math.random() * 4) + 's')
  container.appendChild(h)
  setTimeout(() => h.remove(), 10000)
}

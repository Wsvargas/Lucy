// ===== CREDENCIALES =====
const CREDENTIALS = {
  username: 'Lucia',
  password: 'Lamejoraamiga'
}

// ===== PARTÍCULAS DE FONDO =====
function createParticles() {
  const container = document.getElementById('particles')
  const colors = ['#f72585', '#7209b7', '#ffd60a', '#ff6eb4', '#c77dff']

  for (let i = 0; i < 40; i++) {
    const p = document.createElement('div')
    p.className = 'particle'
    const size = Math.random() * 6 + 2
    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${Math.random() * 100}%;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      animation-duration: ${Math.random() * 12 + 8}s;
      animation-delay: ${Math.random() * 10}s;
      box-shadow: 0 0 ${size * 2}px currentColor;
    `
    container.appendChild(p)
  }
}

// ===== LOGIN =====
const loginForm = document.getElementById('loginForm')
const errorMsg  = document.getElementById('errorMsg')
const enterBtn  = document.getElementById('enterBtn')

loginForm.addEventListener('submit', (e) => {
  e.preventDefault()
  const user = document.getElementById('username').value.trim()
  const pass = document.getElementById('password').value

  if (user === CREDENTIALS.username && pass === CREDENTIALS.password) {
    enterBtn.innerHTML = '<span>🎉 ¡Entrando!</span><div class="btn-shine"></div>'
    enterBtn.style.background = 'linear-gradient(135deg, #2dc653, #1a7a32)'
    setTimeout(showMainScreen, 800)
  } else {
    errorMsg.classList.add('visible')
    loginForm.querySelector('input').focus()
    setTimeout(() => errorMsg.classList.remove('visible'), 3000)
  }
})

function showMainScreen() {
  document.getElementById('loginScreen').classList.add('hidden')
  document.getElementById('mainScreen').classList.remove('hidden')
  initMainScreen()
}

// ===== PANTALLA PRINCIPAL =====
function initMainScreen() {
  createFloatingHearts()
  initScrollObserver()
}

// ===== CORAZONES FLOTANTES =====
function createFloatingHearts() {
  const container = document.getElementById('heartsContainer')
  const emojis = ['💖', '💕', '💗', '💓', '✨', '🌸', '💫', '⭐']

  for (let i = 0; i < 18; i++) {
    const h = document.createElement('div')
    h.className = 'heart'
    h.textContent = emojis[Math.floor(Math.random() * emojis.length)]
    h.style.cssText = `
      left: ${Math.random() * 100}%;
      font-size: ${Math.random() * 1.2 + 0.7}rem;
      animation-duration: ${Math.random() * 10 + 8}s;
      animation-delay: ${Math.random() * 8}s;
    `
    container.appendChild(h)
  }
}

// ===== SCROLL OBSERVER (anima pasos al aparecer) =====
function initScrollObserver() {
  const targets = document.querySelectorAll('.step, .final-step, .fade-in-section')

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible')

        // Dispara confeti cuando aparece el paso final
        if (entry.target.classList.contains('final-step')) {
          setTimeout(launchConfetti, 500)
        }
      }
    })
  }, { threshold: 0.15 })

  targets.forEach(t => observer.observe(t))
}

// ===== CONFETI =====
function launchConfetti() {
  const container = document.getElementById('confettiContainer')
  const colors = ['#f72585', '#7209b7', '#ffd60a', '#ff6eb4', '#4cc9f0', '#c77dff', '#ffffff']
  const shapes = ['square', 'circle', 'ribbon']

  // Lanzar 120 piezas en oleadas
  for (let wave = 0; wave < 3; wave++) {
    setTimeout(() => {
      for (let i = 0; i < 40; i++) {
        const piece = document.createElement('div')
        piece.className = 'confetti-piece'

        const isCircle  = Math.random() > 0.6
        const isRibbon  = !isCircle && Math.random() > 0.5
        const size      = isRibbon ? 3 : (Math.random() * 8 + 5)
        const height    = isRibbon ? Math.random() * 18 + 12 : size
        const color     = colors[Math.floor(Math.random() * colors.length)]
        const duration  = Math.random() * 2.5 + 2
        const delay     = Math.random() * 1.5

        piece.style.cssText = `
          left: ${Math.random() * 100}%;
          width: ${size}px;
          height: ${height}px;
          background: ${color};
          border-radius: ${isCircle ? '50%' : isRibbon ? '2px' : '2px'};
          animation-duration: ${duration}s;
          animation-delay: ${delay}s;
          box-shadow: 0 0 6px ${color};
        `
        container.appendChild(piece)

        // Limpiar después de la animación
        setTimeout(() => piece.remove(), (duration + delay) * 1000 + 200)
      }
    }, wave * 600)
  }
}

// ===== INIT =====
createParticles()

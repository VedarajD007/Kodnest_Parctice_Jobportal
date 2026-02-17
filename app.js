;(function () {
  const ROUTES = {
    '/': 'landing',
    '': 'landing',
    '/dashboard': 'dashboard',
    '/settings': 'settings',
    '/saved': 'saved',
    '/digest': 'digest',
    '/proof': 'proof',
  }

  const DEFAULT_ROUTE = '/'

  function normalizeHash(hash) {
    if (!hash) return DEFAULT_ROUTE
    if (hash.startsWith('#')) hash = hash.slice(1)
    if (!hash.startsWith('/')) hash = '/' + hash
    return hash
  }

  function setActiveNav(route) {
    const links = document.querySelectorAll('.kn-nav__link')
    links.forEach((link) => {
      const routeName = link.getAttribute('data-route')
      let routePath = '/' + (routeName || '')
      if (routeName === 'dashboard') {
        routePath = '/dashboard'
      }
      if (routePath === route) {
        link.classList.add('kn-nav__link--active')
      } else {
        link.classList.remove('kn-nav__link--active')
      }
    })
  }

  function renderLanding(root) {
    root.innerHTML = `
      <section class="kn-route">
        <h2 class="kn-route__heading">Stop Missing The Right Jobs.</h2>
        <p class="kn-route__subtitle">
          Precision-matched job discovery delivered daily at 9AM.
        </p>
        <div class="kn-route__cta">
          <button class="kn-button kn-button--primary" data-nav-target="/settings">
            Start Tracking
          </button>
        </div>
      </section>
    `
  }

  function renderSettings(root) {
    root.innerHTML = `
      <section class="kn-route">
        <h2 class="kn-route__heading">Settings</h2>
        <p class="kn-route__subtitle">
          Configure how Job Notification Tracker should understand your preferences.
        </p>
        <div class="kn-field-group">
          <label class="kn-label" for="role-keywords">Role keywords</label>
          <input
            id="role-keywords"
            class="kn-input"
            type="text"
            placeholder="e.g. Product Manager, Data Analyst"
          />
        </div>
        <div class="kn-field-group">
          <label class="kn-label" for="preferred-locations">Preferred locations</label>
          <input
            id="preferred-locations"
            class="kn-input"
            type="text"
            placeholder="e.g. Bengaluru, Remote within India"
          />
        </div>
        <div class="kn-field-group kn-field-group--row">
          <div class="kn-field-group__item">
            <label class="kn-label" for="mode">Mode</label>
            <select id="mode" class="kn-input kn-input--select">
              <option>Remote</option>
              <option>Hybrid</option>
              <option>Onsite</option>
            </select>
          </div>
          <div class="kn-field-group__item">
            <label class="kn-label" for="experience-level">Experience level</label>
            <select id="experience-level" class="kn-input kn-input--select">
              <option>Entry level</option>
              <option>Mid level</option>
              <option>Senior</option>
            </select>
          </div>
        </div>
      </section>
    `
  }

  function renderDashboard(root) {
    root.innerHTML = `
      <section class="kn-route">
        <h2 class="kn-route__heading">Dashboard</h2>
        <div class="kn-empty">
          <h3 class="kn-empty__title">No jobs yet.</h3>
          <p class="kn-empty__text">
            In the next step, you will load a realistic dataset.
          </p>
        </div>
      </section>
    `
  }

  function renderSaved(root) {
    root.innerHTML = `
      <section class="kn-route">
        <h2 class="kn-route__heading">Saved</h2>
        <div class="kn-empty">
          <h3 class="kn-empty__title">Nothing saved yet.</h3>
          <p class="kn-empty__text">
            When you start saving roles you care about, they will appear here for calm review.
          </p>
        </div>
      </section>
    `
  }

  function renderDigest(root) {
    root.innerHTML = `
      <section class="kn-route">
        <h2 class="kn-route__heading">Digest</h2>
        <div class="kn-empty">
          <h3 class="kn-empty__title">No digests generated.</h3>
          <p class="kn-empty__text">
            Daily digests will be assembled here in the next step once logic is ready.
          </p>
        </div>
      </section>
    `
  }

  function renderProof(root) {
    root.innerHTML = `
      <section class="kn-route">
        <h2 class="kn-route__heading">Proof</h2>
        <p class="kn-route__subtitle">
          This area will collect artifacts showing that tracking, matching, and delivery are working as intended.
        </p>
      </section>
    `
  }

  function renderRoute(route) {
    const root = document.getElementById('route-root')
    if (!root) return

    const view = ROUTES[route] || 'landing'

    if (view === 'dashboard') {
      renderDashboard(root)
    } else if (view === 'settings') {
      renderSettings(root)
    } else if (view === 'saved') {
      renderSaved(root)
    } else if (view === 'digest') {
      renderDigest(root)
    } else if (view === 'proof') {
      renderProof(root)
    } else {
      renderLanding(root)
    }

    setActiveNav(route)
    attachInternalNavHandlers(root)
  }

  function handleHashChange() {
    const route = normalizeHash(window.location.hash)
    renderRoute(route)
  }

  function attachInternalNavHandlers(scope) {
    const buttons = scope.querySelectorAll('[data-nav-target]')
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-nav-target')
        if (!target) return
        window.location.hash = target
      })
    })
  }

  function initNavToggle() {
    const nav = document.querySelector('.kn-nav')
    const toggle = document.querySelector('.kn-nav__toggle')
    if (!nav || !toggle) return

    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('kn-nav--open')
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false')
    })

    nav.addEventListener('click', (event) => {
      const link = event.target.closest('.kn-nav__link')
      if (!link) return
      nav.classList.remove('kn-nav--open')
      toggle.setAttribute('aria-expanded', 'false')
    })
  }

  window.addEventListener('hashchange', handleHashChange)
  window.addEventListener('DOMContentLoaded', () => {
    initNavToggle()
    handleHashChange()
  })
})()


// Behaviour that the WordPress site got from Gutenverse and Trustindex scripts.
const TABLET = 1024
const MOBILE = 767

// Entrance animations: same rules as Gutenverse animation-basic.js.
function animations(root) {
  const w = window.innerWidth
  const devices = w <= MOBILE ? ['mobile', 'tablet', 'desktop'] : w <= TABLET ? ['tablet', 'desktop'] : ['desktop']
  const play = (el) => {
    const { pick, all } = el.__anim
    all.forEach((c) => el.classList.remove(c))
    el.classList.add('__' + pick)
    el.classList.remove('guten-element-hide')
  }
  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); play(e.target) } }))
    : null
  root.querySelectorAll('.animated').forEach((el) => {
    const all = [...el.classList].filter((c) => /^(desktop|tablet|mobile)-[A-Za-z]+$/.test(c))
    let pick = null
    for (const d of devices) { pick = all.find((c) => c.startsWith(d + '-')); if (pick) break }
    if (!pick) { el.classList.remove('guten-element-hide'); return }
    el.__anim = { pick, all }
    if (io) io.observe(el)
    else play(el)
  })
}

// Mobile/tablet menu of the Gutenverse nav block.
function menus(root) {
  root.querySelectorAll('.guten-nav-menu').forEach((nav) => {
    const wrapper = nav.querySelector('.gutenverse-menu-wrapper')
    const burger = nav.querySelector('.gutenverse-hamburger-menu')
    if (!wrapper || !burger) return
    const home = wrapper.parentNode
    const marker = document.createComment('menu')
    home.insertBefore(marker, wrapper)
    let layer = null
    let timer = null
    const open = () => {
      clearTimeout(timer)
      if (!layer && typeof HTMLElement.prototype.showPopover === 'function') {
        layer = document.createElement('div')
        layer.className = 'guten-nav-menu-layer'
        layer.setAttribute('popover', 'manual')
        nav.appendChild(layer)
        layer.appendChild(wrapper)
        layer.showPopover()
      }
      requestAnimationFrame(() => wrapper.classList.add('active'))
    }
    const close = () => {
      wrapper.classList.remove('active')
      timer = setTimeout(() => {
        if (!layer) return
        home.insertBefore(wrapper, marker)
        layer.hidePopover()
        layer.remove()
        layer = null
      }, 650)
    }
    burger.addEventListener('click', (e) => { e.preventDefault(); open() })
    wrapper.querySelector('.gutenverse-close-menu')?.addEventListener('click', (e) => { e.preventDefault(); close() })
    wrapper.addEventListener('click', (e) => {
      const a = e.target.closest('a')
      if (!a || window.innerWidth > TABLET) return
      const li = a.parentElement
      const sub = li.classList.contains('menu-item-has-children') && li.querySelector(':scope > .sub-menu')
      if (sub && (nav.classList.contains('submenu-click-title') || e.target.tagName === 'I')) {
        e.preventDefault()
        sub.classList.toggle('dropdown-open')
        return
      }
      if (nav.getAttribute('data-close-on-click') === '1') close()
    })
  })
}

// Trustindex review slider and "Read more".
function reviews(root) {
  root.querySelectorAll('.ti-widget').forEach((w) => {
    const container = w.querySelector('.ti-widget-container')
    const items = [...w.querySelectorAll('.ti-reviews-container-wrapper > .ti-review-item')]
    if (!container || !items.length) return
    const next = w.querySelector('.ti-next')
    const prev = w.querySelector('.ti-prev')
    const line = w.querySelector('.ti-controls-line .dot')
    const target = parseInt(w.getAttribute('data-review-target-width') || '300', 10)
    let cols = 1
    let index = 0
    const layout = () => {
      const width = container.getBoundingClientRect().width || window.innerWidth
      cols = Math.max(1, Math.min(items.length, Math.floor(width / (target + 16))))
      container.className = container.className.replace(/\bti-col-\d+\b/, '') + ' ti-col-' + cols
      index = Math.min(index, items.length - cols)
      move()
    }
    const move = () => {
      const step = items[0].getBoundingClientRect().width
      items.forEach((it) => { it.style.left = -index * step + 'px' })
      if (prev) prev.style.display = index > 0 ? '' : 'none'
      if (next) next.style.display = index < items.length - cols ? '' : 'none'
      if (line) {
        const pages = items.length - cols + 1
        line.style.width = Math.max(25, 150 / pages) + 'px'
        line.style.left = (pages > 1 ? (index / (pages - 1)) * (150 - Math.max(25, 150 / pages)) : 0) + 'px'
      }
    }
    const go = (d) => {
      const max = items.length - cols
      index = index + d > max ? 0 : index + d < 0 ? max : index + d
      move()
    }
    next?.addEventListener('click', () => go(1))
    prev?.addEventListener('click', () => go(-1))
    const sec = parseFloat(w.getAttribute('data-pager-autoplay-timeout') || '0')
    if (sec > 0) {
      let hover = false
      w.addEventListener('mouseenter', () => { hover = true })
      w.addEventListener('mouseleave', () => { hover = false })
      setInterval(() => { if (!hover && !document.hidden) go(1) }, sec * 1000)
    }
    window.addEventListener('resize', layout)
    layout()
    w.querySelectorAll('.ti-read-more').forEach((rm) => {
      const item = rm.closest('.ti-review-item')
      const text = item?.querySelector(rm.getAttribute('data-container') || '.ti-review-content')
      if (!text) return
      if (text.scrollHeight <= text.clientHeight + 2) { rm.style.visibility = 'hidden'; return }
      const label = document.createElement('span')
      label.textContent = rm.getAttribute('data-open-text') || 'Read more'
      rm.replaceChildren(label)
      label.addEventListener('click', () => {
        const opened = text.classList.toggle('ti-open')
        text.style.height = opened ? text.scrollHeight + 'px' : ''
        label.textContent = opened ? rm.getAttribute('data-collapse-text') || 'Hide' : rm.getAttribute('data-open-text') || 'Read more'
      })
    })
  })
}

// Background video: loaded after the page itself, so it does not hold up the first paint.
function videos(root) {
  const vids = [...root.querySelectorAll('.guten-video-bg-wrapper video[data-src]')]
  if (!vids.length) return
  const start = () => vids.forEach((v) => {
    v.muted = true
    v.autoplay = true
    v.preload = 'auto'
    v.src = v.getAttribute('data-src')
    const p = v.play()
    if (p && p.catch) p.catch(() => {})
  })
  const later = () => setTimeout(start, 1500)
  if (document.readyState === 'complete') later()
  else window.addEventListener('load', later, { once: true })
}

// Gutenverse sliders (client logos, testimonials): same settings as the old site.
function sliders(root) {
  const els = [...root.querySelectorAll('.guten-client-logo .swiper-container, .guten-testimonials .swiper-container')]
  if (!els.length) return
  Promise.all([import('swiper'), import('swiper/modules'), import('swiper/css')]).then(([{ default: Swiper }, { Autoplay, Pagination, Navigation }]) => {
    els.forEach((el) => {
      const bp = JSON.parse(el.getAttribute('data-breakpoints') || '{}')
      // Gutenverse moves the 768/1024 breakpoints to mobile+1 / tablet+1
      const breakpoints = { ...bp }
      if (bp[768]) { delete breakpoints[768]; breakpoints[MOBILE + 1] = bp[768] }
      if (bp[1024]) { delete breakpoints[1024]; breakpoints[TABLET + 1] = bp[1024] }
      el.classList.add('swiper')
      const parent = el.parentElement
      new Swiper(el, {
        modules: [Autoplay, Pagination, Navigation],
        loop: el.getAttribute('data-loop') === 'true',
        autoplay: el.getAttribute('data-autoplay') === 'true' ? { delay: parseInt(el.getAttribute('data-timeout') || '3000', 10) } : false,
        pagination: el.getAttribute('data-nav') === 'true' ? { el: el.querySelector('.swiper-pagination'), clickable: true } : false,
        navigation: el.getAttribute('data-arrow') === 'true' ? { nextEl: parent.querySelector('.swiper-button-next'), prevEl: parent.querySelector('.swiper-button-prev') } : false,
        breakpoints,
      })
    })
  })
}

// Contact form: no WordPress backend any more, so the message opens in WhatsApp.
function forms(root) {
  root.querySelectorAll('form[data-whatsapp]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault()
      const name = form.querySelector('[name="input-text-name"]')
      if (name && !name.value.trim()) { name.focus(); name.reportValidity?.(); return }
      const lines = [...form.querySelectorAll('input:not([type=hidden]), textarea')]
        .filter((i) => i.value.trim())
        .map((i) => `${i.placeholder || i.name}: ${i.value.trim()}`)
      const text = 'Message from kspa.ae\n' + lines.join('\n')
      window.open(`https://api.whatsapp.com/send?phone=${form.getAttribute('data-whatsapp')}&text=${encodeURIComponent(text)}`, '_blank', 'noopener')
    })
  })
}

export function enhance(root) {
  if (!root) return
  const run = (f) => { try { f(root) } catch (e) { console.error(e) } }
  run(animations)
  run(menus)
  run(reviews)
  run(videos)
  run(forms)
  run(sliders)
}

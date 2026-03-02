// Animation utilities for dynamic website effects

// Intersection Observer for scroll animations
export function useIntersectionObserver(options = {}) {
  const defaultOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px',
    ...options
  }

  return (callback) => {
    if (typeof window === 'undefined') return null

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          callback(entry)
        }
      })
    }, defaultOptions)

    return observer
  }
}

// Smooth scroll to element
export function smoothScrollTo(element, offset = 0) {
  if (!element) return
  
  const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
  const offsetPosition = elementPosition - offset

  window.scrollTo({
    top: offsetPosition,
    behavior: 'smooth'
  })
}

// Animated counter
export function animateCounter(element, target, duration = 2000) {
  if (!element) return

  const start = 0
  const increment = target / (duration / 16)
  let current = start

  const timer = setInterval(() => {
    current += increment
    if (current >= target) {
      element.textContent = target.toLocaleString()
      clearInterval(timer)
    } else {
      element.textContent = Math.floor(current).toLocaleString()
    }
  }, 16)
}

// Parallax effect
export function parallaxEffect(element, speed = 0.5) {
  if (!element) return

  const handleScroll = () => {
    const scrolled = window.pageYOffset
    const rate = scrolled * speed
    element.style.transform = `translateY(${rate}px)`
  }

  window.addEventListener('scroll', handleScroll)
  return () => window.removeEventListener('scroll', handleScroll)
}

// Fade in on scroll
export function fadeInOnScroll(element) {
  if (!element) return

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1'
        entry.target.style.transform = 'translateY(0)'
        observer.unobserve(entry.target)
      }
    })
  }, { threshold: 0.1 })

  element.style.opacity = '0'
  element.style.transform = 'translateY(20px)'
  element.style.transition = 'opacity 0.6s ease, transform 0.6s ease'
  observer.observe(element)

  return () => observer.disconnect()
}

// Stagger animation for lists
export function staggerAnimation(elements, delay = 100) {
  if (!elements || elements.length === 0) return

  elements.forEach((element, index) => {
    if (element) {
      setTimeout(() => {
        element.style.opacity = '1'
        element.style.transform = 'translateY(0)'
      }, index * delay)
    }
  })
}

// Typing effect
export function typeWriter(element, text, speed = 50) {
  if (!element) return

  let i = 0
  element.textContent = ''

  const timer = setInterval(() => {
    if (i < text.length) {
      element.textContent += text.charAt(i)
      i++
    } else {
      clearInterval(timer)
    }
  }, speed)

  return () => clearInterval(timer)
}

// Image lazy load with fade in
export function lazyLoadImage(imgElement, src) {
  if (!imgElement || !src) return

  const image = new Image()
  image.onload = () => {
    imgElement.src = src
    imgElement.style.opacity = '0'
    imgElement.style.transition = 'opacity 0.5s ease'
    setTimeout(() => {
      imgElement.style.opacity = '1'
    }, 10)
  }
  image.src = src
}


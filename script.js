// Mobile menu toggle
const mobileMenuBtn = document.getElementById("mobileMenuBtn")
const mainNav = document.getElementById("mainNav")

mobileMenuBtn.addEventListener("click", () => {
  mobileMenuBtn.classList.toggle("active")
  mainNav.classList.toggle("active")
})

// Close mobile menu when clicking a link
const navLinks = document.querySelectorAll(".nav-link")
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenuBtn.classList.remove("active")
    mainNav.classList.remove("active")
  })
})

// Header scroll effect
const header = document.getElementById("header")
let lastScroll = 0

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset

  if (currentScroll > 100) {
    header.classList.add("scrolled")
  } else {
    header.classList.remove("scrolled")
  }

  lastScroll = currentScroll
})

// Active navigation link based on scroll position
const sections = document.querySelectorAll("section[id]")

function updateActiveLink() {
  const scrollPosition = window.pageYOffset + 200

  sections.forEach((section) => {
    const sectionTop = section.offsetTop
    const sectionHeight = section.offsetHeight
    const sectionId = section.getAttribute("id")

    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      navLinks.forEach((link) => {
        link.classList.remove("active")
        if (link.getAttribute("href") === `#${sectionId}`) {
          link.classList.add("active")
        }
      })
    }
  })
}

window.addEventListener("scroll", updateActiveLink)

// Product card reveal animation on scroll
const productCards = document.querySelectorAll(".product")

const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add("visible")
      }, index * 100)
      observer.unobserve(entry.target)
    }
  })
}, observerOptions)

productCards.forEach((card) => {
  observer.observe(card)
})

const playButtons = document.querySelectorAll(".play-btn")

playButtons.forEach((button) => {
  button.addEventListener("click", function (e) {
    e.stopPropagation()
    const productMedia = this.closest(".product-media")
    const video = productMedia.querySelector(".product-video")

    if (video.paused) {
      // Pause all other videos first
      document.querySelectorAll(".product-video").forEach((v) => {
        v.pause()
        v.closest(".product-media").classList.remove("playing")
      })

      // Play this video
      video.play()
      productMedia.classList.add("playing")
    } else {
      video.pause()
      productMedia.classList.remove("playing")
    }
  })
})

document.querySelectorAll(".product-video").forEach((video) => {
  video.addEventListener("click", function () {
    const productMedia = this.closest(".product-media")

    if (!this.paused) {
      this.pause()
      productMedia.classList.remove("playing")
    }
  })
})

document.querySelectorAll(".product-video").forEach((video) => {
  video.addEventListener("ended", function () {
    const productMedia = this.closest(".product-media")
    productMedia.classList.remove("playing")
  })
})

// Smooth scroll for buttons
document.querySelectorAll(".btn-primary, .btn-secondary").forEach((button) => {
  button.addEventListener("click", (e) => {
    if (button.textContent.includes("Products")) {
      e.preventDefault()
      document.getElementById("products").scrollIntoView({ behavior: "smooth" })
    } else if (button.textContent.includes("Contact")) {
      e.preventDefault()
      window.location.href = "contact.html"
    }
  })
})

// Contact button action
document.querySelector(".btn-contact")?.addEventListener("click", () => {
  window.location.href = "contact.html"
})

// Category click animation
const categories = document.querySelectorAll(".category")
categories.forEach((category) => {
  category.addEventListener("click", () => {
    // Add a subtle click animation
    category.style.transform = "scale(0.98)"
    setTimeout(() => {
      category.style.transform = ""
    }, 100)
  })
})

// Parallax effect for hero
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset
  const hero = document.querySelector(".hero-content")
  if (hero) {
    hero.style.transform = `translateY(${scrolled * 0.5}px)`
    hero.style.opacity = 1 - scrolled / 700
  }
})

// Console greeting
console.log("%cOG-KEN Industrial Company Limited", "font-size: 20px; font-weight: bold; color: #1a3d2e;")
console.log("%cWelcome to our website!", "font-size: 14px; color: #6b6b6b;")

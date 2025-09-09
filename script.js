// Enhanced JavaScript for better interactivity

// Initialize AOS animations
document.addEventListener("DOMContentLoaded", () => {
  // Initialize AOS animation library
  AOS.init({
    duration: 800,
    easing: "ease-in-out",
    once: true,
    mirror: false,
  })

  // Auto-sliding carousel with 5 second interval
  const myCarousel = document.getElementById("heroCarousel")
  const carousel = new bootstrap.Carousel(myCarousel, {
    interval: 2000,  // Slide every 2 seconds
    wrap: true,      // Loop slides infinitely
    ride: 'carousel' // Auto-start the carousel
  })

  // Back to Top Button
  const backToTopButton = document.getElementById("backToTop")

  // Show/hide button based on scroll position with smooth transition
  window.addEventListener("scroll", () => {
    if (window.pageYOffset > 300) {
      backToTopButton.classList.remove("d-none")
      setTimeout(() => {
        backToTopButton.style.opacity = 1
      }, 50)
    } else {
      backToTopButton.style.opacity = 0
      setTimeout(() => {
        backToTopButton.classList.add("d-none")
      }, 300)
    }
  })

  // Scroll to top when button is clicked
  backToTopButton.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  })

  // Enhanced counter animation for stats section
  const counters = document.querySelectorAll(".counter")

  // Only animate counters when they're in viewport
  const observerOptions = {
    threshold: 0.5,
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const counter = entry.target
        const target = Number.parseInt(counter.innerText)
        let count = 0

        // Calculate a dynamic speed based on the target value
        const speed = Math.max(10, Math.floor(target / 100))
        const increment = target / speed
        const duration = 2000 // 2 seconds
        const interval = duration / speed

        const updateCount = () => {
          if (count < target) {
            count += increment
            counter.innerText = Math.ceil(count)
            setTimeout(updateCount, interval)
          } else {
            counter.innerText = target
          }
        }

        updateCount()
        observer.unobserve(counter)
      }
    })
  }, observerOptions)

  counters.forEach((counter) => {
    observer.observe(counter)
  })

  // Navbar dropdown hover effect for desktop
  if (window.innerWidth >= 992) {
    const dropdowns = document.querySelectorAll(".navbar .dropdown")

    dropdowns.forEach((dropdown) => {
      dropdown.addEventListener("mouseenter", function () {
        const dropdownMenu = this.querySelector(".dropdown-menu")
        dropdownMenu.classList.add("show")
      })

      dropdown.addEventListener("mouseleave", function () {
        const dropdownMenu = this.querySelector(".dropdown-menu")
        dropdownMenu.classList.remove("show")
      })
    })
  }

  // Add smooth scrolling to all links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      if (this.getAttribute("href") !== "#") {
        e.preventDefault()

        const targetId = this.getAttribute("href")
        const targetElement = document.querySelector(targetId)

        if (targetElement) {
          window.scrollTo({
            top: targetElement.offsetTop - 100,
            behavior: "smooth",
          })
        }
      }
    })
  })
})
// document.getElementById('quickLinksBtn').addEventListener('click', function() {
//   let sidebar = new bootstrap.Offcanvas(document.getElementById('quickLinksSidebar'));
//   sidebar.show();
// });

  // Function to update the visitor counter
  function updateVisitorCounter() {
    // Get the current count from local storage or initialize to 0
    let count = localStorage.getItem('visitorCount') ? parseInt(localStorage.getItem('visitorCount')) : 0;

    // Increment the count
    count++;

    // Store the updated count back to local storage
    localStorage.setItem('visitorCount', count);

    // Update the displayed counter
    const countString = count.toString().padStart(6, '0'); // Ensure it's 6 digits
    for (let i = 0; i < countString.length; i++) {
      document.getElementById(`counter-digit-${i + 1}`).textContent = countString[i];
    }
  }

  // Call the function to update the counter on page load
  window.onload = updateVisitorCounter;

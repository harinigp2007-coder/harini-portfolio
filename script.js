
document.addEventListener("DOMContentLoaded", () => {

  // MOBILE NAVIGATION
  const menuButton = document.querySelector(".menu");
  const nav = document.querySelector("#nav");

  if (menuButton && nav) {

    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");

      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.textContent = isOpen ? "×" : "☰";
    });

    // CLOSE MENU AFTER CLICKING A LINK
    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.textContent = "☰";
      });
    });

    // CLOSE MENU WHEN CLICKING OUTSIDE
    document.addEventListener("click", (event) => {
      if (
        !nav.contains(event.target) &&
        !menuButton.contains(event.target)
      ) {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.textContent = "☰";
      }
    });
  }


  // SCROLL REVEAL ANIMATION
  // Certificate cards are excluded to keep them visible.
  const targets = document.querySelectorAll(
    ".section-title, .about-grid, .skill-grid article, .experience, .edu-grid article, .project-grid article"
  );

  targets.forEach(element => {
    element.classList.add("reveal");
  });

  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {

          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }

        });
      },
      {
        threshold: 0.12
      }
    );

    targets.forEach(element => {
      observer.observe(element);
    });

  } else {

    targets.forEach(element => {
      element.classList.add("visible");
    });

  }


  // AUTOMATIC FOOTER YEAR
  const year = document.querySelector("#year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

});

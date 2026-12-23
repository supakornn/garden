const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")

document.addEventListener("nav", () => {
  if (reducedMotion.matches || !window.IntersectionObserver) return

  const slug = document.body.dataset.slug
  const isArchive = slug === "posts/index" || slug === "notes/index"
  const rows = document.querySelectorAll(
    isArchive ? ".page-listing .section-li" : ".notebook-list li",
  )
  if (!rows.length) return

  const observer = new IntersectionObserver(
    (entries) => {
      entries
        .filter(({ isIntersecting }) => isIntersecting)
        .forEach(({ target }, index) => {
          observer.unobserve(target)
          if (reducedMotion.matches || target.contains(document.activeElement)) return

          // Keep the archive row’s stretched link anchored to the whole row.
          const animatedElement = isArchive ? target : target.firstElementChild
          animatedElement?.animate(
            [
              { opacity: 0.8, translate: "0 6px" },
              { opacity: 1, translate: "0 0" },
            ],
            {
              duration: 340,
              delay: Math.min(index, 4) * 40,
              easing: "cubic-bezier(0.2, 0.75, 0.25, 1)",
              fill: "backwards",
            },
          )
        })
    },
    { threshold: 0.2 },
  )

  rows.forEach((row) => observer.observe(row))
  window.addCleanup(() => observer.disconnect())
})

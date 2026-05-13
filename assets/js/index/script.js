document.addEventListener("DOMContentLoaded", () => {
  gsap.registerPlugin(ScrollTrigger);

  const lenis = new Lenis();
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  const cells = document.querySelectorAll(".cell");
  cells.forEach((cell, i) => {
    cell.style.zIndex = String(cells.length - i);

    const loader = cell.querySelector(".loader");
    const fall = window.innerHeight * 2 + gsap.utils.random(0, 400);

    gsap.to(loader, {
      x: gsap.utils.random(-100, 100),
      y: fall,
      rotation: gsap.utils.random(-180, 180),
      duration: 1.35,
      ease: "power3.in",
      scrollTrigger: {
        trigger: cell,
        start: "top 80%",
        once: true,
      },
      onComplete: () => loader.remove(),
    });
  });
});

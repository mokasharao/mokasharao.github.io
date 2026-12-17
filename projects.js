const PROJECTS = [
  {
    title: "1D Harmonic Oscillator PINN (Pure NumPy)",
    tags: ["Python", "NumPy", "PINNs", "LaTeX"],
    // Add as many image paths as you want; they will cycle in order
    images: [

      { src: "assets/plots/initial_code_100000.png", alt: "PINN fit at 100,000 epochs" },

      { src: "assets/plots/loss_convergence.png", alt: "PINN fit at 100,000 epochs" },
      { src: "assets/plots/pinn_epoch_progression.png", alt: "PINN fit at 100,000 epochs" },
      { src: "assets/plots/sweet_spot_result.png", alt: "PINN fit at 100,000 epochs" }
    ],
    problem: "Solve the 1D simple harmonic oscillator on [0, 10] with u(0) = 7, u'(0) = 0 and compare with the exact solution 7 cos(πt).",
    method: "Neural network trained with a finite-difference residual on 1,001 points. Gradients derived by hand (no autograd) and checked against finite differences; Adam written in NumPy.",
    result: "A zero-bias baseline failed to fit even after 100,000 epochs. After fixing the initialization, RMSE reached 0.33 at epoch 16,450, then rose to 0.72 by epoch 25,000 while the loss kept falling. The cause was the stencil in my loss, which adds energy at every step.",
    github: "https://github.com/mokasharao/PINN_NUMPY_1DSHO",
    youtube: "https://youtube.com/", // Paste your YouTube link here when ready
    pdf: "assets/docs/PINN_NUMPY_1DSHO.pdf",
    pdf2: "assets/docs/PINN_NUMPY_1DSHO_hwnotes.pdf"
  }
  // To add a new project, add a comma above and paste another { ... } block here
];

function renderProjects() {
  const grid = document.getElementById("project-grid");
  if (!grid) return;

  grid.innerHTML = PROJECTS.map((p, idx) => {
    const hasMultiple = p.images && p.images.length > 1;

    const slidesHTML = (p.images || []).map((img, i) => `
      <img
        src="${img.src}"
        alt="${img.alt}"
        class="carousel-img ${i === 0 ? "active" : ""}"
        loading="lazy"
      />
    `).join("");

    const controlsHTML = hasMultiple ? `
      <button class="carousel-btn prev" aria-label="Previous image">&#10094;</button>
      <button class="carousel-btn next" aria-label="Next image">&#10095;</button>
      <div class="carousel-dots">
        ${p.images.map((_, i) => `<span class="dot ${i === 0 ? "active" : ""}" data-index="${i}"></span>`).join("")}
      </div>
    ` : "";

    const tagsHTML = p.tags.map(t => `<span class="tag">${t}</span>`).join("");

    return `
      <article class="card">
        <div class="card-media carousel" data-project="${idx}" data-current="0">
          ${slidesHTML}
          ${controlsHTML}
        </div>
        <div class="card-body">
          <div class="tag-row">${tagsHTML}</div>
          <h3>${p.title}</h3>
          <ul class="project-details">
            <li><strong>Problem:</strong> ${p.problem}</li>
            <li><strong>Method:</strong> ${p.method}</li>
            <li><strong>Result:</strong> ${p.result}</li>
          </ul>
          <div class="card-actions">
            ${p.github ? `<a href="${p.github}" target="_blank" rel="noopener" class="btn btn-small btn-primary">GitHub Repo</a>` : ""}
            ${p.youtube ? `<a href="${p.youtube}" target="_blank" rel="noopener" class="btn btn-small btn-youtube">YouTube Demo</a>` : ""}
            ${p.pdf ? `<a href="${p.pdf}" target="_blank" rel="noopener" class="btn btn-small btn-secondary">Read Report (PDF)</a>` : ""}
            ${p.pdf2 ? `<a href="${p.pdf2}" target="_blank" rel="noopener" class="btn btn-small btn-secondary">Handwritten Notes (PDF)</a>` : ""}
          </div>
        </div>
      </article>
    `;
  }).join("");

  initCarousels();
}

function initCarousels() {
  document.querySelectorAll(".carousel").forEach(carousel => {
    const imgs = carousel.querySelectorAll(".carousel-img");
    const dots = carousel.querySelectorAll(".dot");
    if (imgs.length <= 1) return;

    let current = 0;

    const showSlide = (index) => {
      current = (index + imgs.length) % imgs.length; // Cyclic wrap-around
      imgs.forEach((img, i) => img.classList.toggle("active", i === current));
      dots.forEach((dot, i) => dot.classList.toggle("active", i === current));
    };

    carousel.querySelector(".prev")?.addEventListener("click", () => showSlide(current - 1));
    carousel.querySelector(".next")?.addEventListener("click", () => showSlide(current + 1));
    dots.forEach(dot => {
      dot.addEventListener("click", () => showSlide(Number(dot.dataset.index)));
    });

    // Touch swipe support for mobile
    let touchStartX = 0;
    carousel.addEventListener("touchstart", e => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    carousel.addEventListener("touchend", e => {
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 40) {
        showSlide(diff < 0 ? current + 1 : current - 1);
      }
    }, { passive: true });
  });
}

document.addEventListener("DOMContentLoaded", renderProjects);
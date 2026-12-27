const projects = [
  { title: "Brand Identity Collection", category: "branding", label: "Logo & visual identity", year: "Portfolio selection", image: "assets/page-02.jpg", description: "A collection of identity concepts and applications for Bang Raden Gerobak Kopi, PEEK ME, Dua Sisi, and UYU. The presentation includes logo variations and selected brand touchpoints." },
  { title: "Bekasi Keren & Patriot E-sport Championship", category: "social", label: "Social media campaign", year: "2019", image: "assets/page-04.jpg", description: "Social media design for the Bekasi Keren and Patriot E-sport Championship initiative, including Instagram Stories, feed graphics, and carousel content." },
  { title: "NHK Helmets", category: "social", label: "Social media design", year: "2023", image: "assets/page-05.jpg", description: "A selection of social media content for NHK Helmet Fans Club, including community announcements, product-focused graphics, event content, and campaign visuals." },
  { title: "GM Helmets", category: "social", label: "Social media design", year: "2023", image: "assets/page-07.jpg", description: "Social media visual content for GM Helmet Fans Club, exploring product presentation, color-focused posts, and lifestyle-oriented communication." },
  { title: "Asca Helmets", category: "social", label: "Social media design", year: "2023", image: "assets/page-08.jpg", description: "A series of social media graphics for Asca Helmet, combining product imagery, campaign messages, and promotional information." },
  { title: "RS Citra Harapan & BIC Clinic Vida Bekasi", category: "commercial", label: "Healthcare communication", year: "2024", image: "assets/page-09.jpg", description: "Promotional social media materials for healthcare brands, including service information, campaign posts, and feed designs in multiple formats." },
  { title: "YouTube Thumbnail Design", category: "content", label: "Video channel graphics", year: "2024", image: "assets/page-10.jpg", description: "Thumbnail design for NHK Helmet Fans Club and GM Helmet Fans Club videos, created to support clear topics and stronger visual recognition." },
  { title: "Book Cover & Publication", category: "print", label: "Book cover design", year: "2023", image: "assets/page-11.jpg", description: "Selected book-cover and publication design work, including illustrated and editorial-style cover concepts." },
  { title: "Jersey Design", category: "print", label: "Sports apparel graphics", year: "2023", image: "assets/page-12.jpg", description: "Custom jersey concepts showing front and back applications, team identity, player numbering, and coordinated colorways." },
  { title: "Print & Promotional Campaigns", category: "print", label: "Promotional print design", year: "2023–2024", image: "assets/page-13.jpg", description: "Promotional print and display materials for healthcare and helmet-related campaigns, including anniversary graphics, vouchers, banners, product displays, and promotional layouts. Related examples are also shown on the following portfolio page." },
  { title: "Video Content & Reels", category: "content", label: "Short-form video content", year: "2023–2024", image: "assets/page-15.jpg", description: "A selection of TikTok and Instagram Reels content. The original portfolio reports video view counts including 2M, 773.7K, 521.3K, 497.5K, 1.493K, 1.363K, 1.139K, and 1.746K views; these figures are reproduced as portfolio-provided metrics, not independently verified analytics." }
];

const grid = document.getElementById('project-grid');
const dialog = document.getElementById('project-dialog');
const dialogImage = document.getElementById('dialog-image');

function renderProjects(filter = 'all') {
  const visible = projects.filter(project => filter === 'all' || project.category === filter);
  grid.innerHTML = visible.map((project, index) => {
    const originalIndex = projects.indexOf(project);
    return `<button class="project-card" type="button" data-project="${originalIndex}" style="--card-delay:${index * 55}ms">
      <span class="project-image"><img src="${project.image}" alt="${project.title} portfolio presentation" loading="lazy"><span class="project-open">↗</span></span>
      <span class="project-meta"><span class="project-category">${project.label}</span><span class="project-year">${project.year}</span></span>
      <span class="project-title">${project.title}</span>
    </button>`;
  }).join('');
  grid.querySelectorAll('.project-card').forEach(card => card.addEventListener('click', () => openProject(Number(card.dataset.project))));
}

function openProject(index) {
  const project = projects[index];
  dialogImage.src = project.image;
  dialogImage.alt = project.title;
  document.getElementById('dialog-category').textContent = `${project.label} / ${project.year}`;
  document.getElementById('dialog-title').textContent = project.title;
  document.getElementById('dialog-description').textContent = project.description;
  document.getElementById('dialog-year').textContent = 'SELECTED PORTFOLIO PROJECT';
  dialog.showModal();
}

document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
  document.querySelector('.filter.active')?.classList.remove('active');
  button.classList.add('active');
  renderProjects(button.dataset.filter);
}));

document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });

const config = window.SITE_CONFIG || {};
const displayName = config.name || 'YOUR NAME';
document.querySelectorAll('[data-name]').forEach(el => el.textContent = displayName);
const linkedin = document.querySelector('[data-linkedin]');
if (config.linkedin) linkedin.href = config.linkedin;
if (!config.linkedin || config.linkedin === 'https://www.linkedin.com/') linkedin.addEventListener('click', event => { event.preventDefault(); alert('Please add your LinkedIn profile URL in config.js first.'); });
document.getElementById('year').textContent = new Date().getFullYear();

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!open));
  nav.classList.toggle('nav-open', !open);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menuToggle.setAttribute('aria-expanded', 'false');
  nav.classList.remove('nav-open');
}));

renderProjects();

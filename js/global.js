// ── Load shared components ──
async function loadComponent(id, file) {
  try {
    const res = await fetch(file);
    if (!res.ok) return;
    const html = await res.text();
    const el = document.getElementById(id);
    if (el) el.innerHTML = html;
  } catch (e) {
    console.warn('Could not load component:', file);
  }
}

// Determine relative path depth
function getBasePath() {
  const parts = window.location.pathname.split('/').filter(Boolean);
  if (parts[0] === 'courses' && parts.length >= 2) return '../../';
  const depth = parts.length;
  if (depth <= 1) return './';
  if (depth === 2) return '../';
  return '../../';
}

document.addEventListener('DOMContentLoaded', async () => {
  const base = getBasePath();

  await loadComponent('site-header', base + 'components/header.html');
  await loadComponent('site-footer', base + 'components/footer.html');

  // Fix all links in header/footer relative to base
  document.querySelectorAll('[data-base-href]').forEach(el => {
    el.href = base + el.dataset.baseHref;
  });

  document.querySelectorAll('[data-base-src]').forEach(el => {
    el.src = base + el.dataset.baseSrc;
  });

  // Hamburger menu toggle
  const ham = document.querySelector('.hamburger');
  const nav = document.querySelector('.nav-links');
  if (ham && nav) {
    ham.addEventListener('click', () => {
      nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
      nav.style.flexDirection = 'column';
      nav.style.position = 'absolute';
      nav.style.top = '68px';
      nav.style.left = '0';
      nav.style.right = '0';
      nav.style.background = '#fff';
      nav.style.padding = '16px 24px';
      nav.style.borderBottom = '1.5px solid #E5E7EB';
      nav.style.boxShadow = '0 8px 24px rgba(0,0,0,0.08)';
    });
  }

  // Highlight active nav link
  const path = window.location.pathname;
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.href && path.includes(a.getAttribute('data-base-href')?.split('/')[0])) {
      a.classList.add('active');
    }
  });

  const courseTabs = document.querySelectorAll('.course-tab[data-filter]');
  const courseCards = document.querySelectorAll('.course-card[data-category]');
  const courseSearch = document.querySelector('.course-search input');
  let activeCourseFilter = 'all';

  function applyCourseFilters() {
    const query = (courseSearch?.value || '').trim().toLowerCase();

    courseCards.forEach(card => {
      const categoryMatch = activeCourseFilter === 'all' || card.dataset.category === activeCourseFilter;
      const textMatch = !query || card.textContent.toLowerCase().includes(query);
      card.classList.toggle('is-hidden', !(categoryMatch && textMatch));
    });
  }

  courseTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      activeCourseFilter = tab.dataset.filter || 'all';
      courseTabs.forEach(item => item.classList.toggle('active', item === tab));
      applyCourseFilters();
    });
  });

  if (courseSearch) {
    courseSearch.addEventListener('input', applyCourseFilters);
  }

  if (document.body.classList.contains('course-shell') && !window.__courseSidebarBound) {
    window.__courseSidebarBound = true;

    const toggle = document.getElementById('sidebarToggle');
    const scrim = document.getElementById('sidebarScrim');
    const links = document.querySelectorAll('.phase-topic');

    function setMobileSidebar(open) {
      document.body.classList.toggle('sidebar-open', open);
      if (toggle) toggle.setAttribute('aria-expanded', String(open));
    }

    if (toggle) {
      toggle.addEventListener('click', () => {
        setMobileSidebar(!document.body.classList.contains('sidebar-open'));
      });
    }

    if (scrim) {
      scrim.addEventListener('click', () => setMobileSidebar(false));
    }

    links.forEach(link => {
      link.addEventListener('click', event => {
        event.preventDefault();
        links.forEach(otherLink => otherLink.classList.remove('active'));
        link.classList.add('active');
        setMobileSidebar(false);
      });
    });

    window.addEventListener('keydown', event => {
      if (event.key === 'Escape') setMobileSidebar(false);
    });
  }
});

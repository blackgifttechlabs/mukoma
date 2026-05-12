document.addEventListener('DOMContentLoaded', () => {
  if (window.__courseSidebarBound) return;
  window.__courseSidebarBound = true;

  const toggle = document.getElementById('sidebarToggle');
  const scrim = document.getElementById('sidebarScrim');
  const phaseGroups = document.querySelectorAll('.phase-group');
  const links = document.querySelectorAll('.phase-topic');
  const mobileQuery = window.matchMedia('(max-width: 820px)');

  function isMobile() {
    return mobileQuery.matches;
  }

  function setMobileSidebar(open) {
    document.body.classList.toggle('sidebar-open', open);
    if (toggle) toggle.setAttribute('aria-expanded', String(open));
  }

  function toggleDesktopSidebar() {
    const collapsed = !document.body.classList.contains('sidebar-collapsed');
    document.body.classList.toggle('sidebar-collapsed', collapsed);
    if (toggle) toggle.setAttribute('aria-expanded', String(!collapsed));
  }

  if (toggle) {
    toggle.addEventListener('click', () => {
      if (isMobile()) {
        setMobileSidebar(!document.body.classList.contains('sidebar-open'));
      } else {
        toggleDesktopSidebar();
      }
    });
  }

  if (scrim) {
    scrim.addEventListener('click', () => setMobileSidebar(false));
  }

  function closePhase(group) {
    if (!group.open || group.classList.contains('is-closing')) return;
    const topics = group.querySelector('.phase-topics');
    if (group.phaseAnimation) group.phaseAnimation.cancel();
    group.classList.add('is-closing');

    if (topics) {
      group.phaseAnimation = topics.animate([
        { maxHeight: `${topics.scrollHeight}px`, opacity: 1, paddingTop: '6px', paddingBottom: '6px' },
        { maxHeight: '0px', opacity: 0, paddingTop: '0px', paddingBottom: '0px' }
      ], {
        duration: 520,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        fill: 'forwards'
      });
    }

    window.setTimeout(() => {
      group.open = false;
      group.classList.remove('is-closing');
      if (group.phaseAnimation) group.phaseAnimation.cancel();
    }, 520);
  }

  function openPhase(group) {
    const topics = group.querySelector('.phase-topics');
    phaseGroups.forEach(otherGroup => {
      if (otherGroup !== group) closePhase(otherGroup);
    });
    if (group.phaseAnimation) group.phaseAnimation.cancel();
    group.classList.remove('is-closing');
    group.open = true;

    if (topics) {
      group.phaseAnimation = topics.animate([
        { maxHeight: '0px', opacity: 0, paddingTop: '0px', paddingBottom: '0px' },
        { maxHeight: `${topics.scrollHeight}px`, opacity: 1, paddingTop: '6px', paddingBottom: '6px' }
      ], {
        duration: 520,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)'
      });
    }
  }

  phaseGroups.forEach(group => {
    const summary = group.querySelector('summary');
    if (!summary) return;

    summary.addEventListener('click', event => {
      event.preventDefault();
      if (group.open) {
        closePhase(group);
      } else {
        openPhase(group);
      }
    });
  });

  links.forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      links.forEach(otherLink => otherLink.classList.remove('active'));
      link.classList.add('active');
      if (isMobile()) setMobileSidebar(false);
    });
  });

  mobileQuery.addEventListener('change', () => {
    setMobileSidebar(false);
  });

  window.addEventListener('keydown', event => {
    if (event.key === 'Escape') setMobileSidebar(false);
  });
});

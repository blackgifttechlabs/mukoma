// Microsoft Access course interactions
document.addEventListener('DOMContentLoaded', () => {
  const panel = document.getElementById('accessLessonPanel');
  if (!panel) return;

  const topicLinks = Array.from(document.querySelectorAll('[data-topic]'));
  const topicScroller = document.getElementById('accessTopicScroller');
  const order = window.ACCESS_TOPIC_ORDER || [];
  const loadedTopics = new Set();

  function loadScript(slug) {
    if (loadedTopics.has(slug) || (window.ACCESS_TOPICS && window.ACCESS_TOPICS[slug])) {
      loadedTopics.add(slug);
      return Promise.resolve();
    }

    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = `topics/${slug}.js`;
      script.onload = () => {
        loadedTopics.add(slug);
        resolve();
      };
      script.onerror = reject;
      document.body.appendChild(script);
    });
  }

  function setActive(slug) {
    topicLinks.forEach(link => {
      const active = link.dataset.topic === slug;
      link.classList.toggle('active', active);
      const icon = link.querySelector('.fa-arrow-right');
      if (active && !icon) link.insertAdjacentHTML('beforeend', ' <i class="fa-solid fa-arrow-right"></i>');
      if (!active && icon) icon.remove();
    });

    const activeTopicButton = topicScroller?.querySelector(`button[data-topic="${slug}"]`);
    if (activeTopicButton) {
      activeTopicButton.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center'
      });
    }
  }

  async function renderTopic(slug, pushHash = true) {
    if (!slug) return;
    await loadScript(slug);
    const topic = window.ACCESS_TOPICS && window.ACCESS_TOPICS[slug];
    if (!topic) return;

    const index = order.indexOf(slug);
    const previous = order[index - 1];
    const next = order[index + 1];

    panel.innerHTML = `
      <p class="lesson-module-label">${topic.module}</p>
      <h3>${topic.title}</h3>
      ${topic.html}
      <div class="lesson-nav access-lesson-nav">
        <button type="button" data-load-topic="${previous || ''}" ${previous ? '' : 'disabled'}><i class="fa-solid fa-arrow-left"></i> Previous Topic</button>
        <button type="button" data-load-topic="${next || ''}" ${next ? '' : 'disabled'}>Next Topic <i class="fa-solid fa-arrow-right"></i></button>
      </div>
    `;

    setActive(slug);
    if (pushHash) history.replaceState(null, '', `#${slug}`);
  }

  document.addEventListener('click', event => {
    const scrollButton = event.target.closest('[data-topic-scroll]');
    if (scrollButton && topicScroller) {
      const direction = scrollButton.dataset.topicScroll === 'left' ? -1 : 1;
      topicScroller.scrollBy({
        left: direction * Math.max(260, topicScroller.clientWidth * 0.8),
        behavior: 'smooth'
      });
      return;
    }

    const trigger = event.target.closest('[data-topic], [data-load-topic]');
    if (!trigger) return;
    const slug = trigger.dataset.topic || trigger.dataset.loadTopic;
    if (!slug) return;
    event.preventDefault();
    renderTopic(slug);
  });

  const initial = location.hash ? location.hash.slice(1) : order[0];
  renderTopic(order.includes(initial) ? initial : order[0], false);
});

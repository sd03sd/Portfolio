document.getElementById('year').textContent = new Date().getFullYear();

/* mobile menu */
const menuBtn = document.getElementById('menuBtn');
const tabs = document.getElementById('tabs');
menuBtn.addEventListener('click', () => {
  const open = tabs.classList.toggle('is-open');
  menuBtn.classList.toggle('is-open', open);
  menuBtn.setAttribute('aria-expanded', open);
});
tabs.querySelectorAll('.tab').forEach(t => {
  t.addEventListener('click', () => {
    tabs.classList.remove('is-open');
    menuBtn.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
  });
});

/* active tab highlight on scroll */
const sections = [...document.querySelectorAll('main section[id]')];
const tabLinks = [...document.querySelectorAll('.tab')];
const spy = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      tabLinks.forEach(l => l.classList.toggle('is-active', l.getAttribute('href') === '#' + id));
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
sections.forEach(s => spy.observe(s));

/* scroll reveal */
const reveals = document.querySelectorAll('.reveal');
if (matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const ro = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        ro.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  reveals.forEach(el => ro.observe(el));
} else {
  reveals.forEach(el => el.classList.add('is-visible'));
}

/* terminal typing animation */
function typeInto(el, text, speed, done) {
  let i = 0;
  const timer = setInterval(() => {
    el.textContent += text[i];
    i++;
    if (i >= text.length) {
      clearInterval(timer);
      if (done) done();
    }
  }, speed);
}
const line1 = document.getElementById('typeLine1');
const line2 = document.getElementById('typeLine2');
const cursor = document.getElementById('cursor');
if (line1 && line2) {
  typeInto(line1, 'Mohd Sahil — backend software engineer', 45, () => {
    setTimeout(() => {
      typeInto(line2, 'Associate System Engineer @ TCS', 45);
    }, 300);
  });
}

/* contact form -> mailto handoff */
const form = document.getElementById('contactForm');
const note = document.getElementById('formNote');
const sendBtn = document.getElementById('sendBtn');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const subject = form.subject.value.trim();
  const message = form.message.value.trim();

  const body = `From: ${name} (${email})%0D%0A%0D%0A${encodeURIComponent(message)}`;
  const mailto = `mailto:shahilmohammad786shm@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;

  note.textContent = 'Opening your email client…';
  sendBtn.querySelector('span').textContent = 'Sending…';

  setTimeout(() => {
    window.location.href = mailto;
    note.textContent = 'Your message is ready in your email app — hit send there to reach me.';
    sendBtn.querySelector('span').textContent = 'Send message';
    form.reset();
  }, 500);
});

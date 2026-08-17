const codeLines = [{
  t: 'k',
  text: 'const'
}, {
  t: '',
  text: ' developer '
}, {
  t: 'p',
  text: '= '
}, {
  t: '',
  text: '{\n'
}, {
  t: '',
  text: '  '
}, {
  t: 'f',
  text: 'name'
}, {
  t: '',
  text: ': '
}, {
  t: 's',
  text: "'Krishna Parmar'"
}, {
  t: '',
  text: ',\n'
}, {
  t: '',
  text: '  '
}, {
  t: 'f',
  text: 'role'
}, {
  t: '',
  text: ': '
}, {
  t: 's',
  text: "'MERN Stack Developer'"
}, {
  t: '',
  text: ',\n'
}, {
  t: '',
  text: '  '
}, {
  t: 'f',
  text: 'stack'
}, {
  t: '',
  text: ': ['
}, {
  t: 's',
  text: "'React'"
}, {
  t: '',
  text: ', '
}, {
  t: 's',
  text: "'Node'"
}, {
  t: '',
  text: ', '
}, {
  t: 's',
  text: "'MongoDB'"
}, {
  t: '',
  text: '],\n'
}, {
  t: '',
  text: '  '
}, {
  t: 'f',
  text: 'learning'
}, {
  t: '',
  text: ': ['
}, {
  t: 's',
  text: "'Docker'"
}, {
  t: '',
  text: ', '
}, {
  t: 's',
  text: "'K8s'"
}, {
  t: '',
  text: ', '
}, {
  t: 's',
  text: "'CI/CD'"
}, {
  t: '',
  text: '],\n'
}, {
  t: '',
  text: '  '
}, {
  t: 'f',
  text: 'available'
}, {
  t: '',
  text: ': '
}, {
  t: 'k',
  text: 'true'
}, {
  t: '',
  text: ',\n'
}, {
  t: '',
  text: '};'
}];
const fullText = codeLines.map(l => l.text).join('');
const el = document.getElementById('typedCode');
let charIndex = 0;

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function renderTyped() {
  let remaining = charIndex;
  let html = '';
  for (const seg of codeLines) {
    if (remaining <= 0) break;
    const take = Math.min(seg.text.length, remaining);
    const chunk = escapeHtml(seg.text.slice(0, take));
    const cls = seg.t ? seg.t : '';
    html += cls ? `<span class="${cls}">${chunk}</span>` : chunk;
    remaining -= take;
  }
  el.innerHTML = `<div class="code-line">${html}<span class="cursor"></span></div>`;
}

function typeStep() {
  if (charIndex < fullText.length) {
    charIndex++;
    renderTyped();
    setTimeout(typeStep, 18);
  }
}

// Start typing once hero editor is visible
const editorObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      typeStep();
      editorObserver.disconnect();
    }
  });
}, {
  threshold: 0.3
});
editorObserver.observe(document.getElementById('editorCard'));

// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15
});
revealEls.forEach(el => revealObserver.observe(el));

// Active tab highlighting on scroll
const tabs = document.querySelectorAll('.tab');
const sections = ['home', 'about', 'skills', 'projects', 'resume', 'contact'].map(id => document.getElementById(id));

function updateActiveTab() {
  let current = 'home';
  const scrollPos = window.scrollY + 120;
  sections.forEach(sec => {
    if (sec && sec.offsetTop <= scrollPos) {
      current = sec.id;
    }
  });
  tabs.forEach(tab => {
    tab.classList.toggle('active', tab.dataset.tab === current);
  });
}
window.addEventListener('scroll', updateActiveTab);
updateActiveTab();
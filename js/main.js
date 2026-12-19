// 01. DOM 요소 선택
const root = document.documentElement;
const header = document.querySelector('.site-header');
const menu = document.querySelector('#nav-menu');
const menuToggle = document.querySelector('#menu-toggle');
const themeToggle = document.querySelector('#theme-toggle');
const topButton = document.querySelector('#top-button');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// 02. 테마: 상태 → 렌더링 → localStorage
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
let savedTheme = null;
try {
  savedTheme = localStorage.getItem('portfolio-theme');
} catch (error) {
  // 저장소를 사용할 수 없는 환경에서도 테마는 전환된다.
}
let theme = ['light', 'dark'].includes(savedTheme) ? savedTheme : (systemTheme.matches ? 'dark' : 'light');
const renderTheme = () => {
  const isDark = theme === 'dark';
  // theme을 단일 기준으로 사용해 CSS 클래스와 과제 지정 data-theme 속성을 동기화한다.
  root.classList.toggle('dark-mode', isDark);
  root.dataset.theme = theme;
  document.querySelector('#theme-icon').textContent = isDark ? '☀' : '☾';
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.setAttribute('aria-label', isDark ? '라이트 모드 전환' : '다크 모드 전환');
};
themeToggle.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark';
  savedTheme = theme;
  try {
    localStorage.setItem('portfolio-theme', theme);
  } catch (error) {
    // 현재 화면에서는 정상적으로 전환한다.
  }
  renderTheme();
});
systemTheme.addEventListener('change', (event) => {
  if (!['light', 'dark'].includes(savedTheme)) {
    theme = event.matches ? 'dark' : 'light';
    renderTheme();
  }
});
renderTheme();

// 03. 모바일 메뉴 및 부드러운 스크롤
const renderMenu = (isOpen) => {
  menuToggle.classList.toggle('active', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
};
const closeMenu = () => {
  menu.classList.remove('active');
  renderMenu(false);
};
menuToggle.addEventListener('click', () => {
  const isOpen = menu.classList.toggle('active');
  renderMenu(isOpen);
});
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', () => closeMenu());
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.classList.contains('active')) {
    closeMenu();
    menuToggle.focus();
  }
});
window.matchMedia('(min-width: 768px)').addEventListener('change', closeMenu);

// 04. 스크롤 위치에 따라 네비게이션 / 맨 위 버튼 변경
const updateScrollUI = () => {
  const scrollY = window.scrollY;
  header.classList.toggle('scrolled', scrollY >= 60);
  topButton.hidden = scrollY < 300;
};
window.addEventListener('scroll', updateScrollUI, { passive: true });
topButton.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
});
updateScrollUI();

// 05. Intersection Observer: 화면에 들어오는 영역의 애니메이션
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('pending');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  revealItems.forEach((item) => {
    // 긴 섹션은 화면 높이에 비해 20%가 보일 수 없을 때 숨기지 않는다.
    if (item.offsetHeight <= window.innerHeight * 4) {
      item.classList.add('pending');
      observer.observe(item);
    }
  });
}

// 06. GitHub API: loading / success / empty / error
const GITHUB_USER = 'soyeon74';
const API_URL = `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100`;
const repoGrid = document.querySelector('#repo-grid');
const repoStatus = document.querySelector('#repo-status');
const retryButton = document.querySelector('#retry-button');
const filterRow = document.querySelector('#filter-row');
const languageFilter = document.querySelector('#language-filter');
const repoState = { status: 'loading', repos: [], language: 'all', error: '' };

// 외부에서 받은 데이터는 HTML에 그대로 넣지 않는다.
const escapeHTML = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));
const safeGitHubURL = (url) => {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' && parsed.hostname === 'github.com' ? parsed.href : `https://github.com/${GITHUB_USER}`;
  } catch (error) {
    return `https://github.com/${GITHUB_USER}`;
  }
};

const renderProjects = () => {
  const { status, repos, language, error } = repoState;
  repoGrid.innerHTML = '';
  repoGrid.setAttribute('aria-busy', String(status === 'loading'));
  repoStatus.classList.toggle('is-error', status === 'error');
  filterRow.hidden = status !== 'success';
  retryButton.hidden = status !== 'error';
  if (status === 'loading') {
    repoStatus.textContent = '프로젝트를 불러오는 중입니다…';
    return;
  }
  if (status === 'error') {
    repoStatus.textContent = `프로젝트를 불러올 수 없습니다. ${error}`;
    return;
  }
  if (status === 'empty') {
    repoStatus.textContent = '표시할 프로젝트가 없습니다.';
    return;
  }
  const filtered = repos.filter((repo) => language === 'all' || repo.language === language);
  if (filtered.length === 0) {
    repoStatus.textContent = '선택한 언어의 프로젝트가 없습니다.';
    return;
  }
  repoStatus.textContent = `${filtered.length}개의 공개 프로젝트`;
  // 구조분해 할당 + map + 템플릿 리터럴
  repoGrid.innerHTML = filtered.map(({ name, description, language, stargazers_count, html_url }) => `
    <article class="project-card">
      <h3><a class="repo-name" href="${escapeHTML(safeGitHubURL(html_url))}" target="_blank" rel="noopener noreferrer">${escapeHTML(name)} ↗</a></h3>
      <p>${escapeHTML(description || '등록된 설명이 없습니다.')}</p>
      <div class="repo-meta"><span>${escapeHTML(language || '언어 미지정')}</span><span>★ ${Number(stargazers_count) || 0}</span></div>
    </article>`).join('');
};
const setupLanguageFilter = () => {
  const languages = [...new Set(repoState.repos.map((repo) => repo.language).filter(Boolean))].sort();
  languageFilter.innerHTML = '<option value="all">전체</option>';
  languages.forEach((language) => {
    const option = document.createElement('option');
    option.value = language;
    option.textContent = language;
    languageFilter.append(option);
  });
  languageFilter.value = 'all';
};

const loadProjects = async () => {
  repoState.status = 'loading';
  repoState.error = '';
  repoState.language = 'all';
  renderProjects();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    const response = await fetch(API_URL, { signal: controller.signal });
    if (!response.ok) {
      throw new Error([403, 429].includes(response.status)
        ? 'GitHub 요청 제한 또는 접근 제한이 발생했습니다. 잠시 후 다시 시도해 주세요.'
        : `GitHub 응답 오류 (HTTP ${response.status})`);
    }
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error('올바른 데이터 형식이 아닙니다.');
    repoState.repos = data;
    repoState.status = data.length ? 'success' : 'empty';
    setupLanguageFilter();
  } catch (error) {
    repoState.repos = [];
    repoState.status = 'error';
    repoState.error = error.name === 'AbortError' ? '요청 시간이 초과되었습니다.' : error.message;
  } finally {
    clearTimeout(timer);
    renderProjects();
  }
};
retryButton.addEventListener('click', loadProjects);
languageFilter.addEventListener('change', (event) => {
  repoState.language = event.target.value;
  renderProjects();
});
loadProjects();

// 07. 문의 폼: input → 유효성 상태 → 오류 메시지
const form = document.querySelector('#contact-form');
const fields = [...form.querySelectorAll('input, textarea')];
const formSuccess = document.querySelector('#form-success');
const formState = { name: '', email: '', message: '' };
const validateField = (field) => {
  const { id, value } = field;
  if (!value.trim()) return '필수 항목입니다.';
  if (id === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
    return '올바른 이메일 형식을 입력해 주세요.';
  }
  return '';
};
const renderField = (field) => {
  const error = formState[field.id];
  document.querySelector(`#${field.id}-error`).textContent = error;
  if (error) field.classList.add('invalid');
  else field.classList.remove('invalid');
  field.setAttribute('aria-invalid', String(Boolean(error)));
};
// input 이벤트는 부모 폼까지 버블링하므로 이벤트 위임으로 한 번만 등록한다.
// 이름 있는 핸들러를 재사용할 수 있으며, 렌더링 중 리스너를 반복 등록하지 않는다.
const handleFormInput = (event) => {
  const field = event.target;
  if (!fields.includes(field)) return;
  formSuccess.hidden = true;
  formState[field.id] = validateField(field);
  renderField(field);
};
form.addEventListener('input', handleFormInput);
form.addEventListener('submit', (event) => {
  event.preventDefault();
  formSuccess.hidden = true;
  fields.forEach((field) => {
    formState[field.id] = validateField(field);
    renderField(field);
  });
  const firstInvalid = fields.find((field) => formState[field.id]);
  if (firstInvalid) {
    firstInvalid.focus();
    return;
  }
  formSuccess.textContent = '유효성 검사를 통과했습니다. (실습용으로 실제 전송되지 않습니다.)';
  formSuccess.hidden = false;
  form.reset();
});
document.querySelector('#year').textContent = new Date().getFullYear();

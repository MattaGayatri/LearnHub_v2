async function postJSON(url, data) {
  const r = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return r.json();
}

// Registration
const regForm = document.getElementById('registerForm');
if (regForm) {
  regForm.addEventListener('submit', async e => {
    e.preventDefault();
    const fd = new FormData(regForm);
    const obj = Object.fromEntries(fd.entries());
    const res = await postJSON('/api/register', obj);
    const msg = document.getElementById('msg');
    if (res.success) location.href = '/welcome.html';
    else msg.textContent = res.error || 'Error';
  });
}

// Login
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', async e => {
    e.preventDefault();
    const fd = new FormData(loginForm);
    const obj = Object.fromEntries(fd.entries());
    const res = await postJSON('/api/login', obj);
    const msg = document.getElementById('msg');
    if (res.success) location.href = '/final.html';
    else msg.textContent = res.error || 'Error';
  });
}

// Logout
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) logoutBtn.addEventListener('click', async () => {
  await postJSON('/api/logout', {});
  location.href = '/login.html';
});

// Greeting
(async function setGreeting() {
  if (!document.getElementById('greet')) return;
  const res = await fetch('/api/me');
  const j = await res.json();
  if (j.user) document.getElementById('greet').textContent = 'Welcome, ' + j.user.name;
  else location.href = '/login.html';
})();

// Videos loader
const selectEl = document.getElementById('langSelect');
const videosContainer = document.getElementById('videos');
if (selectEl) {
  async function loadVideos() {
    const lang = selectEl.value.toLowerCase();
    const r = await fetch('/api/videos/' + lang);
    if (!r.ok) {
      videosContainer.innerHTML = '<p>Could not load videos</p>';
      return;
    }
    const data = await r.json();
    videosContainer.innerHTML = '';
    data.videos.forEach(id => {
      const div = document.createElement('div');
      div.className = 'video-card';
      const iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube.com/embed/' + id;
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.setAttribute('allowfullscreen','');
      div.appendChild(iframe);
      videosContainer.appendChild(div);
    });
  }
  selectEl.addEventListener('change', loadVideos);
  loadVideos();
}

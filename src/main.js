import "@fontsource/pixelify-sans/latin-600.css";

import './style.css';

const app = document.querySelector('#app');
const path = window.location.pathname.replace(/\/$/, '') || '/';
const logo = '<img src="/assets/brick-sprout.png" alt=""> brick by brick';

function accountPage() {
  const create = new URLSearchParams(location.search).get('mode') === 'create';
  document.title = (create ? 'Create Account' : 'Log In') + ' | Brick by Brick';
  app.innerHTML = `
    <main class="account">
      <section class="brand">
        <h1>Brick by<br>Brick</h1>
        <p>A cozy planner for everyday tasks.</p>
        <img class="sprout" src="/assets/brick-sprout.png" alt="Pixel-art sprout growing from stacked bricks">
      </section>
      <section class="account-area" aria-labelledby="account-title">
        <div class="account-card">
          <h2 id="account-title">${create ? 'Create your account' : 'Welcome back'}</h2>
          <p>${create ? 'Create an account to save your progress.' : 'Pick up where you left off.'}</p>
          <form>
            <label for="email">Email</label>
            <input id="email" type="email" autocomplete="email" placeholder="you@example.com" required>
            <label for="password">Password</label>
            <input id="password" type="password" autocomplete="${create ? 'new-password' : 'current-password'}" placeholder="Enter your password" required>
            <button class="green" type="submit">${create ? 'Create Account' : 'Log In'}</button>
          </form>
          <a class="button peach" href="${create ? '/login' : '/login?mode=create'}">${create ? 'Back to Login' : 'Create an account'}</a>
          <a class="about-link" href="/contact">About &amp; Contact</a>
          <small class="demo-note">Local demo. Account details stay in this form.</small>
        </div>
      </section>
    </main>`;
  app.querySelector('form').addEventListener('submit', (event) => {
    event.preventDefault();
    location.assign('/');
  });
}

function contactPage() {
  document.title = 'About & Contact | Brick by Brick';
  app.innerHTML = `
    <main class="about">
      <header class="about-hero">
        <div class="wrap">
          <nav><a class="badge" href="/">${logo}</a><a class="button back" href="/login">Back to Login</a></nav>
          <h1>About Brick by Brick</h1>
          <p>A cozy planner where finishing everyday tasks earns XP and helps<br class="desktop-break"> you build a little house.</p>
        </div>
      </header>
      <div class="wrap about-content">
        <h2>How it works</h2>
        <ol class="steps">
          <li><h3>Add a task</h3><p>Pick one thing you want to get done today.</p></li>
          <li><h3>Earn XP</h3><p>Complete a task to make progress.</p></li>
          <li><h3>Build your house</h3><p>Reach a new level to unlock the next building stage.</p></li>
        </ol>
        <section class="contact">
          <img src="/assets/contact-envelope.png" alt="">
          <div><h2>Contact</h2><p>Questions or feedback about Brick by Brick?</p><p id="contact-status" role="status"></p></div>
          <button type="button" id="email-creator">Email the creator</button>
        </section>
      </div>
    </main>`;
  app.querySelector('#email-creator').addEventListener('click', () => {
    app.querySelector('#contact-status').textContent = 'The creator’s email address hasn’t been added yet.';
  });
}

const initialPlanner = { tasks: ['Finish my design wireframes'], xp: 220, coins: 240, water: 5 };
let planner;

function savePlanner() {
  localStorage.setItem('brick-by-brick-planner', JSON.stringify(planner));
}

function dashboard() {
  planner = JSON.parse(localStorage.getItem('brick-by-brick-planner') ?? 'null') ?? structuredClone(initialPlanner);
  app.innerHTML = `
    <main class="dashboard" aria-label="My Day">
      <div class="scene" aria-hidden="true"></div>
      <nav class="dashboard-nav"><a class="badge" href="/contact">${logo}</a><a class="login-link" href="/login">Log In</a></nav>
      <section class="panel level" aria-label="Building progress">
        <div><strong id="level-name"></strong><span id="xp-label"></span></div>
        <progress id="xp" max="240" aria-label="Experience points"></progress>
        <small id="level-note"></small>
      </section>
      <section class="panel wallet" aria-label="Coins"><span aria-hidden="true">🪙</span><div><strong id="coins"></strong><small>Coins</small></div><div class="streak"><strong>8 days</strong><small>little steps</small></div></section>
      <div class="tools left-tools" aria-label="Planner tools">
        <button type="button" data-panel="Tasks"><span aria-hidden="true">📋</span>Tasks</button>
        <button type="button" data-panel="Habits"><span aria-hidden="true">🌱</span>Habits</button>
        <button type="button" data-panel="Calendar"><span aria-hidden="true">🗓️</span>Calendar</button>
      </div>
      <div class="tools right-tools" aria-label="Extras">
        <button type="button" data-panel="Notifications"><span aria-hidden="true">🔔</span>Notifications</button>
        <button type="button" data-panel="Shop"><span aria-hidden="true">🏪</span>Shop</button>
        <button type="button" data-panel="My character"><span aria-hidden="true">🧑</span>My character</button>
      </div>
      <section class="panel quest">
        <h2>Your next little step</h2>
        <p id="next-task"></p>
        <button class="green" id="complete" type="button">Complete quest +20 XP</button>
      </section>
      <section class="panel habits"><span aria-hidden="true">🌱</span><div><strong>Small habits. Big progress.</strong><small id="water"></small></div><button class="peach" id="log-water" type="button" aria-label="Log a glass of water">Log +</button></section>
      <button type="button" class="add-task" data-panel="Add task"><span aria-hidden="true">✚</span>Add task</button>
      <section class="panel date"><span aria-hidden="true">🗓️</span><time id="today"></time></section>
      <dialog aria-labelledby="dialog-title">
        <div class="dialog-heading"><h2 id="dialog-title"></h2><button id="close-dialog" type="button" aria-label="Close">×</button></div>
        <div id="dialog-content"></div>
        <form id="task-form"><label for="task-name">Task name</label><input id="task-name" maxlength="120" required><button class="green">Add task</button></form>
      </dialog>
    </main>`;

  const dialog = app.querySelector('dialog');
  const taskForm = app.querySelector('#task-form');
  const today = new Intl.DateTimeFormat(undefined, { weekday: 'short', month: 'short', day: 'numeric' }).format(new Date());
  app.querySelector('#today').textContent = today;

  function refresh() {
    const level = 3 + Math.floor(planner.xp / 240);
    const xp = planner.xp % 240;
    app.querySelector('#level-name').textContent = level === 3 ? 'Level 3 · Walls up' : `Level ${level} · Building progress`;
    app.querySelector('#xp').value = xp;
    app.querySelector('#xp-label').textContent = `${xp} / 240 XP`;
    app.querySelector('#level-note').textContent = `${240 - xp} XP until your next level.`;
    app.querySelector('#coins').textContent = planner.coins;
    app.querySelector('#next-task').textContent = planner.tasks[0] ?? 'Add a task to get started.';
    app.querySelector('#complete').disabled = planner.tasks.length === 0;
    app.querySelector('#water').textContent = `Water ${planner.water}/8`;
    app.querySelector('#log-water').disabled = planner.water >= 8;
  }

  app.querySelectorAll('[data-panel]').forEach((button) => {
    button.addEventListener('click', () => {
      const panel = button.dataset.panel;
      const content = app.querySelector('#dialog-content');
      app.querySelector('#dialog-title').textContent = panel;
      taskForm.hidden = !['Tasks', 'Add task'].includes(panel);
      content.replaceChildren();
      if (panel === 'Tasks' && planner.tasks.length) {
        const list = document.createElement('ul');
        planner.tasks.forEach((task) => {
          const item = document.createElement('li');
          item.textContent = task;
          list.append(item);
        });
        content.append(list);
      } else {
        const messages = {
          Tasks: 'No tasks yet.',
          Habits: `You’ve logged ${planner.water} of 8 glasses of water.`,
          Calendar: today,
          Notifications: 'You’re all caught up.',
          Shop: `You have ${planner.coins} coins. Shop items are coming later.`,
          'My character': 'Character customization is coming later.',
        };
        content.textContent = messages[panel] ?? '';
      }
      dialog.showModal();
    });
  });
  app.querySelector('#close-dialog').addEventListener('click', () => dialog.close());
  taskForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const input = app.querySelector('#task-name');
    const name = input.value.trim();
    if (!name) return;
    planner.tasks.push(name);
    savePlanner();
    refresh();
    taskForm.reset();
    dialog.close();
  });
  app.querySelector('#complete').addEventListener('click', () => {
    planner.tasks.shift();
    planner.xp += 20;
    planner.coins += 10;
    savePlanner();
    refresh();
  });
  app.querySelector('#log-water').addEventListener('click', () => {
    planner.water += 1;
    savePlanner();
    refresh();
  });
  refresh();
}

if (path === '/login') accountPage();
else if (path === '/contact') contactPage();
else if (path === '/') dashboard();
else app.innerHTML = '<main class="wrap"><h1>Page not found</h1><a href="/">Back to My Day</a></main>';

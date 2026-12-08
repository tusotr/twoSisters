// Sign-in screen for the admin pages. Does nothing unless the cloud database is
// configured (js/config.js). Shows a full-screen login until there is a session,
// and adds a "Sign out" button to the header once signed in.
(function () {
  'use strict';
  const cfg = window.TS_CONFIG || {};
  if (!(cfg.supabaseUrl && cfg.supabaseAnonKey && window.TSCloud)) return;

  const css = '#tsGate{position:fixed;inset:0;z-index:9999;background:#FFF9ED;display:flex;align-items:center;justify-content:center;padding:20px;font-family:Lora,Georgia,serif;color:#536747}' +
    '#tsGate form{width:100%;max-width:360px;background:#FFFDFA;border:1px solid rgba(83,103,71,.14);border-radius:20px;padding:26px 22px;display:grid;gap:12px;text-align:center}' +
    '#tsGate img{height:84px;width:auto;margin:0 auto}#tsGate h1{font:600 1.35rem Archivo,Arial,sans-serif;color:#536747;margin:0}' +
    '#tsGate p{margin:0;font-size:.85rem;color:#7A6258}#tsGate label{display:grid;gap:5px;text-align:left;font-size:.8rem;font-weight:700;color:#536747}' +
    '#tsGate input{font:inherit;font-size:.95rem;padding:11px 13px;border:1px solid rgba(83,103,71,.14);border-radius:10px;width:100%;box-sizing:border-box}' +
    '#tsGate input:focus{outline:none;border-color:#536747;box-shadow:0 0 0 3px rgba(83,103,71,.15)}' +
    '#tsGate button{font:700 .95rem Lora,Georgia,serif;background:#536747;color:#FFF9ED;border:0;border-radius:999px;padding:13px;cursor:pointer}' +
    '#tsGate button[disabled]{opacity:.6}#tsGate .err{color:#8A3A2E;font-weight:600;min-height:1.2em}' +
    '.tsout{background:none;border:0;cursor:pointer;font:inherit;font-size:.85rem;font-weight:600;color:#7A6258;padding:0}';

  function showGate(message) {
    if (document.getElementById('tsGate')) return;
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    const g = document.createElement('div');
    g.id = 'tsGate';
    g.innerHTML = '<form novalidate><img src="images/logo.png" alt="Two Sisters Tampa"><h1>Staff sign in</h1><p>Customer records are private.</p>' +
      '<label>Email<input type="email" name="email" autocomplete="username" required></label>' +
      '<label>Password<input type="password" name="password" autocomplete="current-password" required></label>' +
      '<p class="err" role="alert"></p><button type="submit">Sign in</button></form>';
    document.body.appendChild(g);
    document.documentElement.style.overflow = 'hidden';
    const f = g.querySelector('form'), err = g.querySelector('.err'), btn = g.querySelector('button');
    if (message) err.textContent = message;
    f.elements.email.focus();
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = f.elements.email.value.trim(), pw = f.elements.password.value;
      if (!email || !pw) { err.textContent = 'Enter your email and password.'; return; }
      btn.disabled = true; btn.textContent = 'Signing in…'; err.textContent = '';
      TSCloud.signIn(email, pw).then(() => location.reload())
        .catch((ex) => { err.textContent = ex.message; btn.disabled = false; btn.textContent = 'Sign in'; });
    });
  }

  function addSignOut() {
    const host = document.querySelector('.a-nav') || document.querySelector('.c-top');
    if (!host || host.querySelector('.tsout')) return;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'tsout'; b.textContent = 'Sign out'; b.title = 'Signed in as ' + TSCloud.user();
    b.addEventListener('click', () => TSCloud.signOut().then(() => location.reload()));
    if (!document.getElementById('tsGateCss')) { const st = document.createElement('style'); st.id = 'tsGateCss'; st.textContent = css; document.head.appendChild(st); }
    host.appendChild(b);
  }

  // Signed in, but the login isn't on the staff list: saving would fail (and the list would look empty).
  function checkStaff() {
    TSCloud.isStaff().then((ok) => {
      if (ok !== false || document.getElementById('tsStaffWarn')) return;
      const who = TSCloud.user() || 'your account';
      const sql = "insert into public.staff (email) values ('" + who + "') on conflict do nothing;";
      const bar = document.createElement('div');
      bar.id = 'tsStaffWarn'; bar.setAttribute('role', 'alert');
      bar.style.cssText = 'position:sticky;top:0;z-index:5000;background:#FCE9E9;color:#7A2C22;border-bottom:2px solid #E56D6D;padding:12px 16px;font:600 14px/1.5 Lora,Georgia,serif;text-align:left';
      bar.innerHTML = '<b>You’re signed in as ' + who.replace(/[<>&]/g, '') + ', but that email isn’t on the staff list</b>, so saving will fail and customers won’t show. ' +
        'In Supabase → <b>SQL Editor</b>, run: <code style="background:#FFFDFA;padding:2px 6px;border-radius:6px;word-break:break-all;display:inline-block;margin-top:4px">' + sql.replace(/[<>&]/g, '') + '</code> ' +
        '<button type="button" style="margin-left:6px;border:1px solid #7A2C22;background:#FFFDFA;border-radius:999px;padding:3px 12px;font:700 12px Lora,Georgia,serif;cursor:pointer">Copy</button>';
      bar.querySelector('button').addEventListener('click', (e) => {
        (navigator.clipboard ? navigator.clipboard.writeText(sql) : Promise.reject()).then(() => { e.target.textContent = 'Copied ✓'; }).catch(() => {});
      });
      document.body.insertBefore(bar, document.body.firstChild);
    });
  }

  window.addEventListener('ts-auth-lost', () => showGate('Your session expired — please sign in again.'));
  document.addEventListener('DOMContentLoaded', () => { if (TSCloud.hasSession()) { addSignOut(); checkStaff(); } else showGate(); });
})();

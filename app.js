'use strict';
if (window.top !== window) { document.documentElement.textContent = ''; throw new Error('not inside another page'); } // no look-alike around the dashboard
const SERVER = 'https://gjmhtrriqsizitxbgrty.supabase.co/functions/v1/strapp-admin'; // the one address to change for a new server
const CARE = 'https://gjmhtrriqsizitxbgrty.supabase.co/functions/v1/strapp-complaints'; // complaints
// Where an agency works. The first ten are the countries of the app.
const REGIONS = ['Pakistan', 'Saudi Arabia', 'UAE', 'United States', 'United Kingdom', 'India', 'Turkey', 'Egypt', 'Germany', 'Canada', 'Bangladesh', 'Nepal', 'Indonesia', 'Qatar', 'Kuwait', 'Oman', 'Bahrain', 'All regions'];
const AGENCY = 'https://gjmhtrriqsizitxbgrty.supabase.co/functions/v1/strapp-agencies'; // making and looking after agencies
const POSTS = 'https://gjmhtrriqsizitxbgrty.supabase.co/functions/v1/strapp-posts'; // Moments of one person
const DROP = 'https://gjmhtrriqsizitxbgrty.supabase.co/functions/v1/strapp-drop'; // takes a bad room background away
const LOOK = 'https://gjmhtrriqsizitxbgrty.supabase.co/functions/v1/strapp-look'; // colours of the app
const FILES = 'https://gjmhtrriqsizitxbgrty.supabase.co/storage/v1/object/public/';
const KINDS = ['Rides', 'Frames', 'Mic wave', 'Profile card', 'Room Theme', 'Chat Bubble'];
const FEATURES = [['video', 'Video rooms', 'Go live on camera'], ['audio', 'Audio rooms', '2 to 30 seats'], ['pk', 'PK match', 'Two hosts, one battle'], ['moments', 'Moments', 'Photos and comments'], ['games', 'Games', 'The Games tab on Home'], ['recharge', 'Test recharge', 'Coins without real payment'], ['withdraw', 'Withdraw', 'People can ask for money'], ['signups', 'New sign ups', 'Off stops new accounts'], ['beauty', 'Beauty and filters', 'In video rooms'], ['changeId', 'New ID with coins', 'People buy the number they like']];
const KINDS_C = [['All', 'All', ['User', 'Room', 'Moment', 'Message', 'Help', 'Feedback', 'Blocked']], ['Blocked', 'Blocked users', ['Blocked']], ['Reports', 'Reports', ['User', 'Room', 'Moment', 'Message']], ['Help', 'Help Desk', ['Help']], ['Feedback', 'Feedback', ['Feedback']]];
const CARE_T = { User: 'About a user', Room: 'About a room', Moment: 'About a moment', Message: 'About a message', Help: 'Help Desk', Feedback: 'Feedback', Blocked: 'Blocked user' };
const CARE_S = { New: 'New', Working: 'Working', Solved: 'Solved', Closed: 'Closed' };
// What the owner can colour, how many colours it takes, and what it starts with.
const PARTS = [['buttons', 'Buttons', 'Recharge, Follow, Get VIP', 2, ['#E63EA6', '#F97316']], ['create', 'Create button', 'The round one in the bottom bar', 2, ['#6A0FA7', '#E63EA6']], ['ground', 'Background', 'Behind Home, Message, Me and other pages', 2, ['#E4CCFF', '#FFF6F4']], ['icons', 'Icons and links', 'Icons, links and the chosen tab', 1, ['#6A0FA7']], ['bar', 'Bottom bar', 'Home, Moments, Create, Message, Me', 2, ['#5A0C93', '#B0208A']], ['barOn', 'Open tab in the bottom bar', 'The icon and name of the open page', 1, ['#FFFFFF']]];
const SETS = [['STRAPP', {}], ['Sunset', { buttons: ['#F43F5E', '#F97316'], create: ['#F97316', '#E11D48'], ground: ['#FFD9C2', '#FFF8F2'], icons: ['#B4232C'] }], ['Royal', { buttons: ['#6A0FA7', '#B0208A'], create: ['#E63EA6', '#B0208A'], ground: ['#DDC8FF', '#FBF6FF'], icons: ['#5A0C93'], bar: ['#4A0A85', '#7A1590'], barOn: ['#F9D77E'] }], ['Ocean', { buttons: ['#2563EB', '#0891B2'], create: ['#1D4ED8', '#0891B2'], ground: ['#CFE3FF', '#F3FBFF'], icons: ['#1D4ED8'] }], ['Emerald', { buttons: ['#0F8A4B', '#0D9488'], create: ['#0B6E3C', '#0D9488'], ground: ['#CDEFDC', '#F6FFF9'], icons: ['#0B6E3C'] }], ['Candy', { buttons: ['#D6289A', '#8B3FE8'], create: ['#D6289A', '#8B3FE8'], ground: ['#FFD3EA', '#F3ECFF'], icons: ['#A81C7A'] }]];
const READY = ['Phoenix Fire', 'Golden Eagle', 'Royal Amethyst', 'Emerald Garden', 'Ice Crystal', 'Rose Garden', 'Galaxy', 'Neon Pulse']; // moving frames in frames/
const FOLDERS = [['Official', 'Official'], ['Announce', 'Announce'], ['Event', 'Event']];
const LENGTHS = [['9', '9 numbers'], ['8', '8 numbers'], ['7', '7 numbers'], ['6', '6 numbers']];
const LUCKY = [['same', 'Four the same', '7777123'], ['run', 'Five in a row', '1234590'], ['pair', 'Pairs all through', '74747474']];
const WHY = { 'bad name': 'The name needs at least 3 letters', 'no such person': 'No user has this ID', 'in another': 'This user is in an agency already', 'already in one': 'This user is in an agency already', 'already sent': 'This user has a request waiting. Answer it under Requests', full: 'An agency can have 300 people', 'too early': 'This month is not over yet', changed: 'The sum has changed. Open the page again and look', nothing: 'There is nothing to pay', 'is owner': 'Choose another owner first', 'already gone': 'This is not there any more. Open the page again', 'bad steps': 'Each step needs more diamonds and at least the same percent as the one before. 50% is the most', 'not enough': 'There is not enough to take back', 'slow down': 'Too many tries. Wait a few minutes', 'name taken': 'A gift with this name is already there', 'not a picture': 'Choose a PNG, JPG or WebP picture under 3 MB', 'not an animation': 'This is not an SVGA 2 file', 'too big': 'This file is too big. 12 MB is the most', 'bad number': 'Check the number', 'bad form': 'Fill in every field', 'bad colour': 'Choose the colour again', 'already gone': 'This message is already gone', 'already done': 'This one is already done', 'cannot remove': 'This came with the app. Switch it off instead', 'wrong code': 'This code is not right. Use the newest one in your phone', 'not allowed': 'Open the dashboard from its own address', 'wrong': 'The username or password is not right', 'locked': 'Too many wrong tries. Try again in 15 minutes', 'server': 'The server had a problem. Try again' };

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const n = (x) => Number(x ?? 0).toLocaleString('en-US');
const day = (t) => t ? new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
const when = (t) => t ? new Date(t).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', hour12: true }) : '';
const online = (p) => !p.blocked && Date.now() - Date.parse(p.last_seen) < 90000;
const seen = (t) => { const m = Math.floor((Date.now() - Date.parse(t)) / 60000); return m < 60 ? `${Math.max(1, m)} min ago` : m < 1440 ? `${Math.floor(m / 60)} h ago` : day(t); };
const pic = (name) => !name ? 'img/none.svg' : /^as_/.test(name) ? `${FILES}strapp-assets/${encodeURIComponent(name)}` : /^up_/.test(name) ? `${FILES}room-pictures/${encodeURIComponent(name)}` : /^[\w.-]+$/.test(name) ? `img/${name}` : 'img/none.svg';
const itemPic = (i) => i.picture ? pic(i.picture) : ((k, x) => k === 0 ? `img/${['gift_carriage', 'gift_phoenix', 'gift_diamond'][x % 3]}.webp` : k === 1 ? `img/pf_${x}.webp` : k === 3 ? `img/card_${x}.webp` : k === 4 ? `img/${['scene_theatre', 'scene_sky', 'scene_ballroom', 'scene_forest', 'scene_castle', 'scene_sapphire', 'stage_pk', 'stage_city'][x % 8]}.webp` : k === 5 ? `img/bubble_${x + 1}.webp` : 'img/wave.svg')(i.kind, Number(i.key.split('-')[1]));
const COIN = { coins: 'coin_gold.webp', coin: 'coin_gold.webp', diamonds: 'ruby.svg', diamond: 'ruby.svg', silver: 'coin_silver.webp' };
const money = (k, x) => `<span class="m"><img src="img/${COIN[k]}" alt="${k}">${x}</span>`;
const face = (a, l = '') => `<img class="face ${l}" src="${esc(pic(a))}" alt="">`;
const ROLE = (r) => r === 'Admin' ? 'BD' : r; // the database still says Admin
const sw = (on, act, label) => `<button class="sw" role="switch" aria-checked="${!!on}" aria-label="${esc(label)}" data-do="${act}"><i></i></button>`;
const tabs = (list, on, act) => `<div class="tabs">${list.map(([k, t]) => `<button data-do="${act}" data-k="${esc(k)}" class="${k === on ? 'on' : ''}">${esc(t)}</button>`).join('')}</div>`;

let token = ''; try { token = sessionStorage.getItem('admin') || ''; } catch (_) {}
const S = { page: 'Overview', user: null, tab: 'all', sort: 'last_seen', q: '', at: 0, ptab: 'money', gtab: 'gift', kind: 1, data: {}, waiting: 0 };
try { S.me = sessionStorage.getItem('me') || ''; } catch (_) {}
const keep = (t) => { token = t; try { t ? sessionStorage.setItem('admin', t) : sessionStorage.removeItem('admin'); } catch (_) {} };

async function call(a, more = {}, to = SERVER) {
  let r;
  try { r = await fetch(to, { method: 'POST', headers: { 'content-type': 'application/json', 'x-admin': token }, body: JSON.stringify({ a, ...more }) }); } catch (_) { throw new Error('No internet. Try again'); }
  return answer(r);
}
async function send(kind, file) {
  let r;
  try { r = await fetch(`${SERVER}?upload=${kind}`, { method: 'POST', headers: { 'x-admin': token }, body: file }); } catch (_) { throw new Error('No internet. Try again'); }
  return (await answer(r)).name;
}
async function answer(r) {
  const j = await r.json().catch(() => ({ error: 'server' }));
  if (j.error === 'login') { keep(''); enter(); throw new Error('Log in again'); }
  if (j.error) { const e = new Error(WHY[j.error] || 'That did not work'); e.why = j.error; throw e; }
  return j;
}
let noteTimer;
function note(text, undo) {
  $('#note').innerHTML = `<span>${esc(text)}</span>${undo ? '<button>Undo</button>' : ''}`;
  if (undo) $('#note button').onclick = () => { $('#note').innerHTML = ''; run(undo); };
  clearTimeout(noteTimer); noteTimer = setTimeout(() => $('#note').innerHTML = '', undo ? 8000 : 4000);
}
async function run(fn, button) {
  if (button) button.disabled = true;
  try { await fn(); } catch (e) { const er = $('#over .err'); er && $('#over .box') ? er.textContent = e.message : note(e.message); } finally { if (button?.isConnected) button.disabled = false; }
}

// ------------------------------------------------------------------ log in
function enter() {
  $('#over').innerHTML = '';
  $('#app').innerHTML = `<div class="enter"><form class="box"><h2>STRAPP Admin</h2><label class="f">Username<input name="user" autocomplete="username" autocapitalize="none" required></label><label class="f">Password<input name="pass" type="password" autocomplete="current-password" required></label><div class="stack" id="fresh" hidden><b>Choose your own password</b><small>This is the first time. Use 8 letters or more. Only you will know it.</small><label class="f">New password<input name="fresh" type="password" autocomplete="new-password" minlength="8"></label><label class="f">New password again<input name="again" type="password" autocomplete="new-password"></label></div><label class="f" id="code" hidden>Code from your phone<input name="code" inputmode="numeric" maxlength="6" autocomplete="one-time-code"></label><span class="err" role="alert"></span><button class="btn">Log in</button></form></div>`;
  const f = $('form'), err = $('.err', f);
  f.onsubmit = async (e) => {
    e.preventDefault(); err.textContent = '';
    const first = !$('#fresh').hidden;
    if (first && f.fresh.value.length < 8) return err.textContent = 'The new password needs 8 letters or more';
    if (first && f.fresh.value !== f.again.value) return err.textContent = 'The two new passwords are not the same';
    $('.btn', f).disabled = true;
    try { const r = await call('enter', { user: f.user.value.trim(), pass: f.pass.value, ...(first ? { fresh: f.fresh.value } : {}), ...(f.code.value ? { code: f.code.value.trim() } : {}) }); keep(r.token); S.me = f.user.value.trim(); try { sessionStorage.setItem('me', S.me); } catch (_) {} S.page = 'Overview'; await show(); }
    catch (x) { if (x.why === 'choose') { $('#fresh').hidden = false; f.pass.readOnly = true; f.fresh.focus(); } else if (x.why === 'code') { $('#code').hidden = false; f.code.focus(); } else err.textContent = x.message; }
    if ($('.btn', f)) $('.btn', f).disabled = false;
  };
}

// ------------------------------------------------------------------- pages
const NAV = [['', [['Overview', 'home']]], ['People', [['Users', 'users'], ['Rooms', 'mic'], ['Agencies', 'agency'], ['Complaints', 'flag']]], ['Money', [['Gifts', 'gift'], ['Store', 'bag'], ['Withdraw', 'wallet'], ['IDs', 'hash']]], ['App', [['Messages', 'bell'], ['App control', 'gear'], ['History', 'clock']]]];
function frame(head, body) {
  const news = { Withdraw: S.waiting, Agencies: S.agWait, Complaints: S.care }, me = S.me || 'Owner', was = $('nav .links'), at = was && [was.scrollLeft, was.scrollTop], page = $('nav .on')?.dataset.k;
  $('#app').innerHTML = `<div class="frame"><nav aria-label="Pages"><span class="brand"><i><b></b><b></b><b></b></i>STRAPP</span><div class="links">${NAV.map(([t, l]) => `${t ? `<span class="group">${t}</span>` : ''}${l.map(([k, i]) => `<button data-do="go" data-k="${k}" class="${k === S.page ? 'on' : ''}" ${k === S.page ? 'aria-current="page"' : ''}><img src="img/i_${i}.svg" width="21" height="21" alt="">${k}${news[k] ? `<span class="badge">${n(news[k])}</span>` : ''}</button>`).join('')}`).join('')}</div><div class="mine">${S.menu ? '<div class="menu"><button data-do="mypass">Change my password</button><button data-do="phoneCode">Code from my phone</button><button data-do="out" class="small">Log out</button></div>' : ''}<button data-do="menu" aria-expanded="${!!S.menu}"><span class="letter">${esc(me[0].toUpperCase())}</span><span class="name"><b>${esc(me)}</b><small>Owner</small></span></button><button data-do="out" aria-label="Log out" title="Log out"><img src="img/i_out.svg" width="21" height="21" alt=""></button></div></nav><main><div class="head"><h1>${esc(S.user ? 'User' : S.page)}</h1><div>${head}</div></div>${body}</main></div>`;
  const l = $('nav .links'); if (at) l.scrollTo(...at);
  if (page !== S.page) { const b = $('.on', l); if (b) l.scrollTo(b.offsetLeft - l.offsetLeft - 40, Math.max(0, b.offsetTop - l.offsetTop - l.clientHeight + 60)); }
}
const pages = {
  async Overview() {
    const [o, k] = await Promise.all([call('overview'), call('counts', {}, CARE).catch(() => ({}))]); S.data.o = o; S.waiting = o.payouts; S.care = k.New ?? 0;
    const top = Math.max(1, ...o.week.map((d) => d.n)), num = (l, x, s) => `<div class="card num"><span>${l}</span><b>${n(x)}</b><small>${s}</small></div>`;
    frame('', `<div class="row">${num('All users', o.all, `${n(o.today)} new in 24 hours`)}${num('Online now', o.online, `${n(o.inRooms)} in rooms`)}${num('Live rooms', o.rooms.filter((r) => r.open).length, `${n(o.vip)} VIP users in all`)}${num('Withdraws waiting', o.payouts, o.payouts ? 'Open Withdraw to answer' : 'Nothing to do')}</div><div class="cols"><div class="card stack wide"><h2>New users this week</h2><div class="bars">${o.week.map((d) => `<div><b>${d.n}</b><i data-h="${Math.round(d.n / top * 200)}"></i>${new Date(d.day).toLocaleDateString('en-GB', { weekday: 'short', timeZone: 'UTC' })}</div>`).join('')}</div></div><div class="card wide"><h2>Live now</h2>${roomRows(o.rooms) || '<p class="empty">Nobody is in a room now</p>'}</div></div>`);
    $$('[data-h]').forEach((e) => e.style.height = e.dataset.h + 'px');
  },
  async Rooms() {
    const o = await call('overview'); S.waiting = o.payouts;
    frame('', `<div class="card">${roomRows(o.rooms) || '<p class="empty">Nobody is in a room now. Rooms show here while they are open.</p>'}</div>`);
  },
  async Users() {
    if (S.user) return account();
    const [r, o] = await Promise.all([call('people', { tab: S.tab, sort: S.sort, q: S.q, page: S.at }), call('overview')]); S.waiting = o.payouts;
    const total = (k, x, l) => `<div class="card m b"><img src="img/${COIN[k]}" alt=""><span><b>${n(x)}</b><small>${l}</small></span></div>`;
    const th = (k, t) => `<th><button data-do="sort" data-k="${k}" class="${S.sort === k ? 'on' : ''}">${t}${S.sort === k ? ' ↓' : ''}</button></th>`;
    const typing = document.activeElement?.id === 'find', at = typing ? document.activeElement.selectionStart : 0;
    const blocked = S.tab === 'blocked';
    frame(`<input class="find" id="find" type="search" placeholder="Name, ID or phone" aria-label="Find a user" value="${esc(S.q)}">`, `<div class="row">${total('coins', o.coins, 'Coins with all users')}${total('diamonds', o.diamonds, 'Diamonds with all users')}${total('silver', o.silver, 'Silver with all users')}</div>${tabs([['all', `All ${n(o.all)}`], ['online', `Online ${n(o.online)}`], ['vip', `VIP ${n(o.vip)}`], ['hosts', `Hosts ${n(o.hosts)}`], ['blocked', `Blocked ${n(o.blocked)}`]], S.tab, 'tab')}<div class="card tw">${r.people.length ? `<table><thead><tr><th>User</th><th>ID</th>${th('coins', 'Coins')}${th('diamonds', 'Diamonds')}${th('silver', 'Silver')}${blocked ? '<th>Why</th><th>Opens again</th>' : th('vip', 'VIP') + th('last_seen', 'Last seen')}<th></th></tr></thead><tbody>${r.people.map((p) => `<tr data-id="${esc(p.id)}"><td><button class="who" data-do="user">${face(p.avatar)}<span><b>${esc(p.name)}</b><small>+${esc(p.phone)}</small></span></button></td><td>${esc(p.id)}</td><td>${money('coins', p.unlimited ? 'Test' : n(p.coins))}</td><td>${money('diamonds', p.unlimited ? 'Test' : n(p.diamonds))}</td><td>${money('silver', p.unlimited ? 'Test' : n(p.silver))}</td>${blocked ? `<td>${esc(p.block_reason)}</td><td>${p.blocked_until ? day(p.blocked_until) : 'Until you unblock'}</td>` : `<td>${p.vip ? 'VIP ' + p.vip : 'None'}</td><td>${p.blocked ? '<span class="redt">Blocked</span>' : online(p) ? '<span class="green">Online now</span>' : seen(p.last_seen)}</td>`}<td>${p.blocked ? '<button class="btn s good" data-do="unblock">Unblock</button>' : '<button class="btn s" data-do="money">Give coins</button> <button class="btn s bad" data-do="block">Block</button>'}</td></tr>`).join('')}</tbody></table>` : `<p class="empty">${S.q ? 'No user matches this' : S.tab === 'all' ? 'No users yet. They show here after they log in with the new app.' : 'Nobody here'}</p>`}</div>${r.count > r.size ? `<div class="head"><small>${S.at * r.size + 1} to ${Math.min(r.count, (S.at + 1) * r.size)} of ${n(r.count)}</small><div><button class="btn two s" data-do="page" data-k="-1" ${S.at ? '' : 'disabled'}>Back</button><button class="btn two s" data-do="page" data-k="1" ${(S.at + 1) * r.size < r.count ? '' : 'disabled'}>Next</button></div></div>` : ''}`);
    S.data.people = Object.fromEntries(r.people.map((p) => [p.id, p]));
    if (typing) { const f = $('#find'); f.focus(); f.setSelectionRange(at, at); }
  },
  async Gifts() {
    const c = S.data.c = await call('catalog'), list = c.gifts.filter((g) => S.gtab === 'off' ? !g.active : S.gtab === 'show' ? g.show && g.kind === 'gift' : g.kind === S.gtab);
    frame(`<button class="btn" data-do="gift">${S.gtab === 'entry' ? 'Add VIP entry' : 'Add gift'}</button>`, `${tabs([['gift', 'All gifts'], ['show', 'With animation'], ['entry', 'VIP entries'], ['off', 'Switched off']], S.gtab, 'gtab')}${list.length ? `<div class="grid">${list.map((g) => `<div class="tile ${g.active ? '' : 'off'}" data-id="${g.id}"><span class="t"><span>${g.show ? 'Animation' : ''}</span>${sw(g.active, 'giftOn', g.name + ' in the app')}</span><img class="p" src="${esc(g.kind === 'entry' && !g.picture ? 'img/dragon.webp' : pic(g.picture))}" alt=""><b>${esc(g.name)}</b><span class="x">${g.kind === 'entry' ? `<small>VIP ${g.vip || 1} and up</small>` : money('coins', n(g.price))}<button class="btn two s" data-do="gift">Change</button></span></div>`).join('')}</div>` : '<div class="card empty">Nothing here</div>'}<div class="card head"><span><b>Host gets ${esc(c.settings.giftShare ?? 50)}% of a gift as diamonds</b><br><small>A gift of 1,000 coins gives the host ${n(10 * (c.settings.giftShare ?? 50))} diamonds</small></span><button class="btn two" data-do="share">Change</button></div>`);
  },
  async Store() {
    const c = S.data.c = await call('catalog'), list = c.items.filter((i) => i.kind === S.kind);
    frame('', `${tabs(KINDS.map((k, i) => [String(i), k]), String(S.kind), 'kind')}<div class="grid">${S.kind === 2 ? '' : `<label class="drop" data-drop="items"><input type="file" accept="image/png,image/webp,image/jpeg${S.kind === 1 ? ',.svga,video/mp4,video/webm,video/quicktime' : ''}" multiple><b>Add ${esc(KINDS[S.kind].toLowerCase())}</b><small>${S.kind === 1 ? 'Pictures, SVGA or videos, many at once' : 'Drop pictures here, many at once'}. ${S.kind === 1 ? 'Only SVGA and videos move, pictures stay still' : 'The background goes and the size is set by itself'}</small></label>`}${S.kind === 1 && READY.some((t) => !list.some((i) => i.name === t)) ? '<div class="tile ready"><b>Ready moving frames</b><small>Eight frames made for STRAPP. They move and are ready to sell.</small><button class="btn s" data-do="readyFrames">Add them</button></div>' : ''}${list.map((i) => `<div class="tile ${i.active ? '' : 'off'}" data-id="${i.id}"><span class="t"><span>${i.show ? '<b class="green">Moving</b>' : S.kind === 1 ? 'Still picture' : i.builtin ? '' : 'Added by you'}</span>${sw(i.active, 'itemOn', i.name + ' in the store')}</span><img class="p" src="${esc(itemPic(i))}" alt=""><b>${esc(i.name)}</b><span class="x"><span>${money('coins', n(i.price))} <small>/ 7 days</small></span><button class="btn two s" data-do="item">Change</button></span></div>`).join('')}</div>${S.kind === 2 ? '<small>Mic waves are drawn by the app, so new ones need a new build. You can change names and prices, and switch them off.</small>' : ''}`);
  },
  async Withdraw() {
    const { payouts } = await call('payouts'); S.waiting = payouts.filter((w) => w.status === 'Waiting').length;
    frame('', `<div class="card tw">${payouts.length ? `<table><thead><tr><th>User</th><th>Diamonds</th><th>Account</th><th>Asked on</th><th></th></tr></thead><tbody>${payouts.map((w) => `<tr data-id="${esc(w.person)}" data-w="${w.id}"><td><button class="who" data-do="user">${face(w.people?.avatar)}<span><b>${esc(w.people?.name)}</b><small>ID ${esc(w.person)}</small></span></button></td><td>${money('diamonds', n(w.diamonds))}</td><td>${esc(w.account)}</td><td>${when(w.at)}</td><td>${w.status === 'Waiting' ? '<button class="btn s bad" data-do="refuse">Refuse</button> <button class="btn s" data-do="paid">Mark as paid</button>' : `<span class="${w.status === 'Paid' ? 'green' : 'redt'}">${esc(w.status)}</span>`}</td></tr>`).join('')}</tbody></table>` : '<p class="empty">Nobody has asked for a withdraw yet</p>'}</div><small>The dashboard does not send money. Send it yourself, then press Mark as paid.</small>`);
  },
  async Agencies() {
    const st = S.atab ??= 'Open', d = S.data.ag = await call('list', { status: st === 'Waiting' ? 'Waiting' : 'Open', q: S.aq || '' }, AGENCY); S.agWait = d.waiting;
    const by = d.by = Object.fromEntries(d.list.map((g) => [g.id, g])), top = tabs([['Open', 'Agencies'], ['Waiting', `Requests ${d.waiting || ''}`], ['Pay', 'Pay commission'], ['Rates', 'Commission steps']], st, 'atab');
    S.data.people = { ...S.data.people, ...Object.fromEntries(d.list.flatMap((g) => [g.owner, g.asker, g.bd]).filter(Boolean).map((p) => [p.id, { ...S.data.people?.[p.id], ...p }])) };
    const who = (p, t) => p ? `<div data-id="${esc(p.id)}"><button class="who" data-do="user">${face(p.avatar)}<span><b>${esc(p.name)}</b><small>${t}, ID ${esc(p.id)}</small></span></button></div>` : '';
    const share = (r, m) => Math.floor(m * r.findLast((x) => m >= x[0])[1] / 100);
    if (st === 'Rates') {
      const GR = { agency: ['E', 'D', 'C', 'B', 'A'], host: ['T', 'B', 'A', 'S'] }, t = (k, name) => `<div class="card wide"><h2>${name}</h2>${d.rates[k].map(([a, p], i) => `<div class="line"><span><b>Grade ${GR[k][i]}</b><small>${i ? 'From ' + n(a) + ' diamonds in a month' : 'From the start'}</small></span><b>${n(p)}%</b></div>`).join('')}</div>`;
      return frame('<button class="btn" data-do="agRates">Change</button>', `${top}<div class="cols">${t('agency', 'Agency owner')}${t('host', 'Host')}</div><small>The app shows this to owners and hosts. You pay it under Pay commission when the month is over.</small>`);
    }
    if (st === 'Pay') {
      const months = [0, 1, 2, 3].map((i) => { const t = new Date(Date.now() + 5 * 36e5); return new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() - i, 1)); }), key = (m) => m.toISOString().slice(0, 7), name = (m) => m.toLocaleDateString('en', { month: 'long', year: 'numeric', timeZone: 'UTC' });
      if (!months.some((m) => key(m) === S.amonth)) S.amonth = key(months[1]);
      const c = S.data.pay = await call('commissions', { month: S.amonth }, AGENCY), month = c.name = name(months.find((m) => key(m) === S.amonth)), left = c.list.filter((g) => !g.paid).reduce((a, g) => a + g.total, 0);
      c.by = Object.fromEntries(c.list.map((g) => [g.id, g]));
      const part = (g, k) => g.people.filter((p) => p.kind === k).reduce((a, p) => a + p.amount, 0);
      return frame('', `<div class="caretabs">${top}${tabs(months.map((m, i) => [key(m), i ? name(m) : `${name(m)}, so far`]), S.amonth, 'amonth')}</div><div class="card tw">${c.list.length ? `<table><thead><tr><th>Agency</th><th>Hosts earned</th><th>For the owner</th><th>For the hosts</th><th>Total</th><th></th></tr></thead><tbody>${c.list.map((g) => `<tr data-a="${esc(g.id)}"><td><span class="who">${face(g.avatar)}<span><b>${esc(g.name)}</b><small>ID ${esc(g.id)}</small></span></span></td><td>${money('diamonds', n(g.people.filter((p) => p.kind === 'host').reduce((a, p) => a + p.base, 0)))}</td><td>${money('diamonds', n(part(g, 'agency')))}</td><td>${money('diamonds', n(part(g, 'host')))}</td><td><b>${money('diamonds', n(g.total))}</b></td><td><button class="btn two s" data-do="agWho">See people</button> ${g.paid ? `<span class="green">Paid ${day(g.paid)}</span>` : c.over ? '<button class="btn s" data-do="agPay">Pay</button>' : ''}</td></tr>`).join('')}</tbody></table>` : `<p class="empty">No agency earned a commission in ${month}</p>`}</div><small>${c.over ? (left ? `${n(left)} diamonds are not paid yet. ` : '') + 'The diamonds go into their STRAPP accounts. They ask for the cash under Withdraw.' : 'You can pay this month when it is over.'}</small>`);
    }
    if (st === 'Waiting') return frame('', `${top}${d.list.map((g) => `<article class="card care" data-a="${esc(g.id)}"><div class="head"><span class="who">${face(g.avatar)}<span><b>${esc(g.name)}</b><small>${esc(g.country)}, asked ${when(g.at)}</small></span></span></div><div class="carewho">${who(g.asker, 'Wants to own it')}${who(g.bd, 'BD')}</div><div>${[['Real name', g.details.real], ['Phone', g.details.phone], ['Address', g.details.address]].filter((x) => x[1]).map(([a, b]) => `<div class="fact"><span>${a}</span><b>${esc(b)}</b></div>`).join('')}</div><div class="row"><button class="btn s bad" data-do="agNo">Refuse</button><button class="btn s" data-do="agYes">Accept</button></div></article>`).join('') || '<div class="card"><p class="empty">No requests are waiting</p></div>'}`);
    const regions = [...new Set(d.list.map((g) => g.country).filter(Boolean))].sort(); if (S.areg && !regions.includes(S.areg)) S.areg = '';
    const shown = d.list.filter((g) => !S.areg || g.country === S.areg);
    frame('<button class="btn" data-do="agNew">Create agency</button>', `<div class="caretabs">${top}${regions.length > 1 ? tabs([['', 'Every region'], ...regions.map((r) => [r, `${r} ${d.list.filter((g) => g.country === r).length}`])], S.areg || '', 'areg') : ''}</div><div class="card tw">${d.list.length ? `<table><thead><tr><th>Agency</th><th>Region</th><th>Owner</th><th>People</th><th>Today</th><th>This month</th><th>Commission</th><th></th></tr></thead><tbody>${shown.map((g) => `<tr data-a="${esc(g.id)}"><td><span class="who">${face(g.avatar)}<span><b>${esc(g.name)}</b><small>ID ${esc(g.id)}</small></span></span></td><td>${esc(g.country || '-')}</td><td>${who(g.owner, 'Owner')}</td><td>${n(g.members)}</td><td>${money('diamonds', n(g.today))}</td><td>${money('diamonds', n(g.month))}</td><td>${money('diamonds', n(share(d.rates.agency, g.month)))}</td><td><button class="btn two s" data-do="agOpen">Open</button></td></tr>`).join('')}</tbody></table>` : '<p class="empty">No agency yet. Create the first one.</p>'}</div>`);
  },
  async Complaints() {
    const st = S.ctab ??= 'New', kinds = KINDS_C.find(([k]) => k === (S.ckind ??= 'All'))[2], { complaints: list, counts } = await call('list', { status: st, kinds }, CARE);
    S.care = counts.New; S.data.care = Object.fromEntries(list.map((c) => [c.id, c])); S.data.people = { ...S.data.people, ...Object.fromEntries(list.flatMap((c) => [c.from, c.about]).filter(Boolean).map((p) => [p.id, { ...S.data.people?.[p.id], ...p }])) };
    const who = (p, t) => `<button class="who" data-do="user" data-who="${esc(p.id)}">${face(p.avatar)}<span><b>${esc(p.name)}</b><small>${t}, ID ${esc(p.id)}</small></span></button>`, pics = (l) => l?.length ? `<div class="cpics">${l.map((x) => `<a href="${esc(pic(x))}" target="_blank" rel="noopener noreferrer"><img src="${esc(pic(x))}" alt="Picture from the user"></a>`).join('')}</div>` : '';
    const one = (c) => `<article class="card care" data-c="${Number(c.id)}"><div class="head"><div><b>${esc(c.reason || CARE_T[c.kind])}</b><small>#${Number(c.id)}, ${CARE_T[c.kind]}, ${when(c.at)}</small></div><span class="tag ${c.status}">${CARE_S[c.status]}</span></div><div class="carewho" ><div data-id="${esc(c.from.id)}">${who(c.from, 'Sent by')}</div>${c.about ? `<div data-id="${esc(c.about.id)}">${who(c.about, 'About')}${c.about.others ? `<small class="more">${n(c.about.others)} more ${c.about.others === 1 ? 'person' : 'people'} complained about this user in 90 days</small>` : ''}</div>` : c.about_name ? `<div><small>About</small> <b>${esc(c.about_name)}</b></div>` : ''}</div>${c.kind === 'Blocked' ? (c.from.blocked ? `<div class="why"><b>Blocked ${c.from.until ? 'until ' + day(c.from.until) : 'until you unblock'}</b><span>Why: ${esc(c.from.why || 'no reason written')}</span>${c.from.note ? `<span>Your note: ${esc(c.from.note)}</span>` : ''}</div>` : '<div class="why free"><b>This user is not blocked any more</b></div>') : ''}${c.quote ? `<blockquote>${esc(c.quote)}</blockquote>` : ''}${c.body ? `<p>${esc(c.body)}</p>` : ''}${pics(c.pictures)}${c.contact ? `<small>WhatsApp: ${esc(c.contact)}</small>` : ''}${c.talk.map((t) => `<div class="say ${t.me ? '' : 'us'}"><small>${t.me ? esc(c.from.name) : 'You'}, ${when(t.at)}</small>${esc(t.text)}${pics(t.pics)}</div>`).join('')}<div class="acts">${c.status === 'Solved' || c.status === 'Closed' ? '<button class="btn two s" data-do="careMove" data-k="New">Open again</button>' : `<button class="btn s" data-do="careReply">Reply</button>${c.status === 'New' ? '<button class="btn two s" data-do="careMove" data-k="Working">Start working</button>' : ''}<button class="btn two s" data-do="careMove" data-k="Solved">Mark as solved</button><button class="btn two s" data-do="careMove" data-k="Closed">Close, nothing wrong</button>`}${c.reason === 'Bad background' && c.pictures?.length && ['New', 'Working'].includes(c.status) ? '<button class="btn s bad" data-do="careDrop">Remove background</button>' : ''}${c.kind === 'Blocked' && c.from.blocked ? `<span data-id="${esc(c.from.id)}"><button class="btn two s" data-do="unblock">Unblock user</button></span>` : ''}${c.about ? `<span data-id="${esc(c.about.id)}">${c.about.blocked ? '<button class="btn two s" data-do="unblock">Unblock user</button>' : '<button class="btn s bad" data-do="block">Block user</button>'}</span>` : ''}</div></article>`;
    frame('', `<div class="caretabs">${tabs([['New', `New ${counts.New || ''}`], ['Working', `Working ${counts.Working || ''}`], ['Solved', 'Solved'], ['Closed', 'Closed']], st, 'ctab')}${tabs(KINDS_C, S.ckind, 'ckind')}</div>${list.map(one).join('') || `<div class="card"><p class="empty">${st === 'New' ? 'No new complaints' : 'Nothing here'}</p></div>`}${list.length === 50 ? '<small>The newest 50 show here. Answer them and the older ones come up.</small>' : ''}`);
  },
  async Messages() {
    const k = S.mtab ??= 'Official', list = (await call('notices', { kind: k })).notices; S.data.notes = Object.fromEntries(list.map((x) => [x.id, x]));
    frame(`<button class="btn" data-do="tellAll">Write in ${k}</button>`, `${tabs(FOLDERS, k, 'mtab')}<div class="card">${list.length ? list.map((x) => `<div class="line" data-m="${Number(x.id)}">${x.picture ? `<img class="mpic" src="${esc(pic(x.picture))}" alt="">` : ''}<span class="grow"><b>${esc(x.title || 'STRAPP')}</b><span class="mtext">${esc(x.body)}</span><small>${when(x.at)}, ${x.person ? `only ${esc(x.people?.name ?? x.person)}` : 'everyone'}</small></span><button class="btn two s" data-do="noteChange">Change</button> <button class="btn s bad" data-do="noteOff">Remove</button></div>`).join('') : `<p class="empty">Nothing in ${k} yet</p>`}</div><small>These show in the app under Message, Activity, ${k}.</small>`);
  },
  async IDs() {
    const { ids, prices: p } = S.data.ids = await call('ids'), price = (x) => x === null ? '<b>Not for sale</b>' : money('coins', n(x));
    frame('<button class="btn" data-do="idAdd">Add special numbers</button>', `<div class="cols"><div class="wide stack"><div class="card"><div class="head"><h2>Price by length</h2><button class="btn two s" data-do="idPrices">Change</button></div>${LENGTHS.map(([k, t]) => `<div class="line"><span>${t}</span>${money('coins', n(p[k]))}</div>`).join('')}</div><div class="card"><div class="head"><h2>Lucky kinds</h2><button class="btn two s" data-do="idLucky">Change</button></div>${LUCKY.map(([k, t, x]) => `<div class="line"><span><b>${t}</b><small>Like ${x}</small></span><b>${n(p[k])} times the price</b></div>`).join('')}</div></div><div class="card wide"><h2>Special numbers</h2><small>Numbers you pick yourself, each with its own price. They show first in the app.</small>${ids.length ? ids.map((x) => `<div class="line" data-num="${esc(x.id)}"><span><b class="num">${esc(x.id)}</b><small>${x.owner ? `Taken by ${esc(x.owner)}` : 'Free'}</small></span>${price(x.price)}<span class="two-s"><button class="btn two s" data-do="idChange">Change</button> <button class="btn s bad" data-do="idOff">Remove</button></span></div>`).join('') : '<p class="empty">No special numbers yet</p>'}</div></div>`);
  },
  async 'App control'() {
    const c = S.data.c = await call('catalog'), s = c.settings;
    frame('<small>Every change shows in the app right away</small>', `${lookCard()}<div class="cols"><div class="card wide"><h2>Features</h2>${FEATURES.map(([k, t, d]) => `<div class="line" data-k="${k}"><span><b>${t}</b><small>${d}</small></span>${sw(s.features[k], 'feature', t)}</div>`).join('')}</div><div class="wide stack"><div class="card stack"><h2>Home banners</h2>${s.banners.map((b, i) => `<div class="stack" data-i="${i}"><div class="ban" data-ground="${esc(b.ground)}"><img src="${esc(pic(b.picture))}" alt=""><b>${esc(b.title)}</b></div><div class="head"><button class="btn two s" data-do="banner">Change</button>${sw(b.on, 'bannerOn', b.title)}</div></div>`).join('')}</div><div class="card head"><span><h2>Oldest version allowed</h2><small>${s.minBuild ? `Build ${s.minBuild} or newer. Older apps must update first` : 'Every version can open'}</small></span><button class="btn two" data-do="minBuild">Change</button></div></div></div>`);
    paintLook(); $$('[data-ground]').forEach((e) => e.style.background = e.dataset.ground);
  },
  async History() {
    const { log } = await call('log');
    frame('', `<div class="card">${log.length ? log.map((l) => `<div class="line"><span><b>${esc(l.what)}</b></span><small>${when(l.at)}</small></div>`).join('') : '<p class="empty">Nothing yet</p>'}</div>`);
  },
};
const roomRows = (rooms) => rooms.map((r) => `<div class="line" data-id="${esc(r.id)}"><span><b>${esc(r.name || 'Room ' + r.id)}</b><small>${r.video ? 'Video' : 'Audio'}, ${n(r.people)} ${r.people === 1 ? 'person' : 'people'}, host ID ${esc(r.id)}</small></span><button class="btn two s" data-do="user">Open host</button></div>`).join('');

async function account() {
  const { person: p, rows } = await call('person', { id: S.user, tab: S.ptab }); S.data.people = { ...S.data.people, [p.id]: p };
  let room = null; try { room = online(p) && p.room ? JSON.parse(p.room) : null; } catch (_) {}
  const left = p.vip_until ? Math.max(0, Math.ceil((Date.parse(p.vip_until) - Date.now()) / 86400000)) : 0;
  const f = (a, b) => b ? `<div class="fact"><span>${a}</span><b>${esc(b)}</b></div>` : '';
  const bal = (k, l) => `<div class="card stack" data-k="${k}"><span class="m b"><img src="img/${COIN[k]}" alt=""><span><b>${p.unlimited ? 'Test' : n(p[k])}</b><small>${l}</small></span></span><span class="row"><button class="btn s" data-do="give">Give</button><button class="btn two s" data-do="take">Take back</button></span></div>`;
  const line = (t, w, r = '') => `<div class="line"><span><b>${esc(t)}</b><small>${esc(w)}</small></span>${r}</div>`;
  const body = { money: () => rows.map((r) => line(r.what, when(r.at), `<b class="${r.amount > 0 ? 'green' : ''}">${money(r.kind, (r.amount > 0 ? '+' : '') + n(r.amount))}</b>`)), payouts: () => rows.map((r) => line(r.account, `${when(r.at)}, ${r.status}`, `<b>${money('diamonds', n(r.diamonds))}</b>`)), logins: () => rows.map((r) => line(r.model || 'Phone', when(r.at))), items: () => rows.map((r) => line(r.name, `${KINDS[r.kind]}, ${p.owned[r.key] ? (Date.parse(p.owned[r.key]) > Date.now() ? 'until ' + day(p.owned[r.key]) : 'expired') : 'forever'}`)) };
  const list = (body[S.ptab] ?? body.money)().join('');
  frame(`<button class="btn two" data-do="back">Back to all users</button><button class="btn two" data-do="posts">Moments</button><button class="btn two" data-do="tell">Send message</button><button class="btn two" data-do="reset">Reset password</button>`, `<div class="cols" data-id="${esc(p.id)}"><div class="card side stack"><div class="stack" data-c1>${face(p.avatar, 'l')}<b class="big">${esc(p.name)}</b><span class="${p.blocked ? 'redt' : online(p) ? 'green' : ''}"><b>${p.blocked ? 'Blocked' : online(p) ? 'Online now' + (room ? `, in ${esc(room.name)}` : '') : 'Last seen ' + seen(p.last_seen)}</b></span></div><div>${p.blocked ? f('Why', p.block_reason) + f('Opens again', p.blocked_until ? day(p.blocked_until) : 'Until you unblock') + f('Your note', p.block_note) : ''}${f('ID', p.id)}${f('Phone', '+' + p.phone)}${f('Gender', p.gender)}${f('Birthday', p.birthday)}${f('Country', p.country)}${f('Joined', day(p.created_at))}${f('VIP', p.vip ? `VIP ${p.vip}, ${left} days left` : 'None')}${f('Role', ROLE(p.role))}${f('Family', p.family)}${f('Coins sent as gifts', n(p.wealth_exp))}${f('Coins got as gifts', n(p.charm_exp))}${f('Phone model', p.model)}${f('App build', p.build || '')}</div><div class="line"><span><b>Test account</b><small>Coins never run out</small></span>${sw(p.unlimited, 'test', 'Test account')}</div><div class="line"><span><b>Coin seller</b><small>May send coins to other users</small></span>${sw(p.seller, 'seller', 'Coin seller')}</div><div class="row"><button class="btn two s" data-do="vip">Change VIP</button><button class="btn two s" data-do="role">Change role</button></div>${p.blocked ? '<button class="btn good" data-do="unblock">Unblock user</button>' : '<button class="btn red" data-do="block">Block user</button>'}</div><div class="wide stack"><div class="row">${bal('coins', 'Coins')}${bal('diamonds', 'Diamonds')}${bal('silver', 'Silver')}</div>${tabs([['money', 'Coins and diamonds'], ['gifts', 'Gifts'], ['items', 'Items'], ['payouts', 'Withdraw'], ['logins', 'Logins']], S.ptab, 'ptab')}<div class="card">${list || '<p class="empty">Nothing yet</p>'}</div></div></div>`);
}

let turn = 0;
async function show() { const t = ++turn, before = scrollY; const p = S.page; await pages[p](); if (t === turn) scrollTo(0, before); }

// ------------------------------------------------------------------ popups
function ask(title, body, yes, done, { red = false } = {}) {
  $('#over').innerHTML = `<form class="box" role="dialog" aria-modal="true" aria-label="${esc(title)}"><h2>${esc(title)}</h2>${body}<span class="err" role="alert"></span><div class="two-b"><button type="button" class="btn two" data-do="shut">Cancel</button><button class="btn ${red ? 'red' : ''}">${esc(yes)}</button></div></form>`;
  const f = $('#over form'); ($('input:not([type=file]),textarea,select', f) || $('.two-b .btn:not(.two)', f)).focus();
  f.onsubmit = (e) => { e.preventDefault(); $('.err', f).textContent = ''; run(async () => { await done(f); shut(); await show(); }, $('.two-b .btn:not(.two)', f)); };
  return f;
}
const shut = () => $('#over').innerHTML = '';
const pills = (name, list, on) => `<div class="pills" data-pills="${name}">${list.map(([k, t]) => `<button type="button" data-do="pill" data-k="${esc(k)}" class="${k === on ? 'on' : ''}">${esc(t)}</button>`).join('')}</div>`;
const picked = (f, name) => $(`[data-pills=${name}] .on`, f).dataset.k;
const field = (label, name, value = '', more = '') => `<label class="f">${label}<input name="${name}" value="${esc(value)}" ${more}></label>`;
const whole = (t) => { const x = Number(String(t).replace(/[,\s]/g, '')); if (!Number.isInteger(x) || x < 0) throw new Error('Write a whole number'); return x; };
const drop = (what, title, text, shape = 'round') => `<label class="drop" data-drop="${what}" data-shape="${shape}"><input type="file" accept="${what === 'show' ? '.svga,video/mp4,video/webm,video/quicktime' : 'image/png,image/webp,image/jpeg' + (shape === 'frame' ? ',.svga,video/mp4,video/webm,video/quicktime' : '')}"><b>${title}</b><small>${text}</small></label>`;

// ------------------------------------------------------------------ app look
const lit = (h) => { const [r, g, b] = [1, 3, 5].map((i) => { const x = parseInt(h.slice(i, i + 2), 16) / 255; return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const sameLook = (a, b) => PARTS.every(([k]) => String(a[k] ?? '') === String(b[k] ?? ''));
const draft = () => S.look ??= structuredClone(S.data.c.settings.look ?? {});
function lookCard() {
  return `<div class="card applook"><div class="stack"><div class="head"><h2>App look</h2></div><b>Ready sets</b><div class="sets">${SETS.map(([t], i) => `<button data-do="lookSet" data-k="${i}"><i data-set="${i}"></i>${t}</button>`).join('')}</div>${PARTS.map(([k, t, d, most]) => `<div class="part" data-part="${k}"><span><b>${t}</b><small>${d}</small></span><div class="pills" data-pills="n_${k}">${[['0', 'Automatic'], ['1', 'One colour'], ...(most > 1 ? [['2', 'Gradient']] : [])].map(([v, x]) => `<button type="button" data-do="lookMany" data-k="${v}">${x}</button>`).join('')}</div><span class="wells"><input type="color" data-i="0" aria-label="${t}, colour"><input type="color" data-i="1" aria-label="${t}, second colour"></span></div>`).join('')}<small id="lookwarn" role="status"></small><div class="acts"><button class="btn" data-do="lookSave">Put it in the app</button><button class="btn two" data-do="lookBack">Undo my changes</button></div></div><div class="phone" aria-label="How the app will look"><b>Messages</b><div class="ptabs"><b>Friends</b><span>Fans</span><span>Following</span></div><div class="pcard"><i class="pic1"></i><span><b>Ayesha</b><small>Offline</small></span><em>+ Follow</em></div><div class="pcard"><i class="pic1"></i><span><b>Sana</b><small>In a room</small></span><em>+ Follow</em></div><div class="pbtn">Recharge</div><u>See all</u><div class="pbar"><s></s><s></s><strong>+</strong><s></s><s class="on"></s></div></div></div>`;
}
/// Shows the draft in the small phone and in the controls.
function paintLook() {
  const l = draft(), main = /^#/.test(S.data.c.settings.colour) ? S.data.c.settings.colour : '#E63EA6', get = (k, auto) => l[k] ? [l[k][0], l[k].at(-1)] : auto, icons = get('icons', [main === '#E63EA6' ? '#6A0FA7' : main])[0], btn = get('buttons', [main, main]), create = get('create', [icons, btn[0]]), ground = get('ground', ['#E4CCFF', '#FFF6F4']);
  const words = (lit(btn[0]) + lit(btn[1])) / 2 > 0.5 ? '#281133' : '#FFFFFF', set = (q, k, v) => $$(q).forEach((e) => e.style[k] = v);
  set('.phone', 'background', `linear-gradient(180deg, ${ground[0]}, ${ground[1]} 78%)`); set('.phone em,.pbtn', 'background', `linear-gradient(90deg, ${btn.join()})`); set('.phone em,.pbtn', 'color', words); set('.pbar strong', 'background', `linear-gradient(180deg, ${create.join()})`); set('.phone u,.ptabs b', 'color', icons); const bar = get('bar', ['#FFFFFF', '#FFFFFF']), night = (lit(bar[0]) + lit(bar[1])) / 2 < 0.4; set('.pbar', 'background', `linear-gradient(90deg, ${bar.join()})`); set('.pbar s', 'background', night ? '#FFFFFF99' : '#BDB2C5'); set('.pbar .on', 'background', get('barOn', [night ? '#FFFFFF' : icons])[0]);
  $$('[data-set]').forEach((e) => { const x = SETS[e.dataset.set][1]; e.style.background = `linear-gradient(135deg, ${(x.ground ?? ['#E4CCFF'])[0]} 50%, ${(x.buttons ?? ['#E63EA6'])[0]} 50%, ${(x.buttons ?? ['#E63EA6']).at(-1)})`; });
  $$('[data-set]').forEach((e) => e.parentElement.classList.toggle('on', sameLook(l, SETS[e.dataset.set][1])));
  for (const [k] of PARTS) { const p = $(`[data-part=${k}]`), c = l[k] ?? []; $$('[data-do=lookMany]', p).forEach((b) => b.classList.toggle('on', Number(b.dataset.k) === c.length)); $$('input', p).forEach((e, i) => { e.hidden = i >= c.length; if (c[i]) e.value = c[i].toLowerCase(); e.oninput = () => { l[k][i] = e.value.toUpperCase(); paintLook(); }; }); }
  const dark = l.ground?.some((c) => lit(c) < 0.45), pale = l.icons && lit(l.icons[0]) > 0.4, lost = l.barOn && Math.abs(lit(l.barOn[0]) - (lit(bar[0]) + lit(bar[1])) / 2) < 0.15, hard = l.buttons && lit(l.buttons[0]) > 0.5 !== lit(l.buttons.at(-1)) > 0.5;
  $('#lookwarn').textContent = dark ? 'This background is too dark. The words in the app are dark, so choose a lighter colour.' : pale ? 'This icon colour is too light to see on white. Choose a darker one.' : lost ? 'The open tab has almost the same colour as the bottom bar. Choose another one.' : hard ? 'One button colour is light and the other is dark, so the words may be hard to read.' : '';
  const same = sameLook(l, S.data.c.settings.look ?? {}); $('[data-do=lookSave]').disabled = same || dark || pale || lost; $('[data-do=lookBack]').hidden = same;
}
async function saveLook(look) { await call('look', { look }, LOOK); S.look = null; await show(); }
// What was dropped into the open popup. It goes to the server when saved.
const files = {};
const SHAPE = ['round', 'frame', 'free', 'free', 'room', 'free']; // by kind of Store item
const isMoving = (f) => f.type?.startsWith('video/') || /\.svga$/i.test(f.name || '');
const tidy = (f) => { const t = f.name.replace(/\.\w+$/, '').replace(/[_-]+/g, ' ').trim().slice(0, 30); return t.length < 2 ? 'New item' : t; };

/// Pictures being made ready, with a look at each, a switch and a slider.
async function studio(host, list, shape, names = false) {
  const plain = shape === 'room'; let force = 50, turn = 0;
  const jobs = list.map((src) => ({ src, away: true, blob: null }));
  host.innerHTML = `<div class="studio">${jobs.map((j, i) => `<div class="job"><button type="button" class="look s-${shape}" data-i="${i}" aria-label="Background of picture ${i + 1}">${shape === 'frame' ? '<img src="img/avatar2.jpg" alt="">' : ''}<canvas></canvas></button>${names ? `<input name="n${i}" value="${esc(tidy(j.src))}" maxlength="30" aria-label="Name" required>` : ''}<small></small></div>`).join('')}</div>${plain ? '' : `<label class="f">How much background to remove<input type="range" min="10" max="100" value="50"></label><small>Tap a picture to keep its background, tap again to remove it.</small>`}`;
  const one = async (j, i, my) => {
    const box = $$('.job', host)[i], small = $('small', box);
    try {
      const moving = shape === 'frame' && isMoving(j.src); clearInterval(j.play); if (moving) small.textContent = 'Getting ready…';
      const m = moving ? await Film.frame(j.src, { away: j.away, force }, (p) => small.textContent = `Making the frame, ${p}%`) : await Cut.make(j.src, shape, { away: j.away, force }); if (my !== turn) return;
      const c = $('canvas', box), put = (x) => { const g = c.getContext('2d'); g.clearRect(0, 0, c.width, c.height); g.drawImage(x, 0, 0); }; c.width = m.canvas.width; c.height = m.canvas.height; put(m.canvas); j.blob = await Cut.file(m.canvas); j.show = m.show ?? null;
      if (m.frames) { let k = 0; j.play = setInterval(() => c.isConnected ? put(m.frames[k++ % m.frames.length]) : clearInterval(j.play), m.every); }
      if (moving) { small.textContent = `Moving frame, ${(m.show.size / 1048576).toFixed(1)} MB${m.hole ? '' : '. No opening for the face found, move the slider'}${m.drawn ? '. It has drawn shapes, which the app does not show' : ''}${m.cut ? '. The first 3 seconds are used' : ''}`; return; }
      small.textContent = plain ? 'Size is right' : !j.away ? 'Background kept' : shape === 'frame' && !m.hole ? 'No opening for the face found. Move the slider' : m.gone ? 'Background removed, size is right' : 'No background, size is right';
    } catch (e) { j.blob = null; small.textContent = isMoving(j.src) ? e.message : WHY['not a picture']; }
  };
  const all = async (only) => { const my = ++turn; host.dataset.busy = '1'; for (const [i, j] of jobs.entries()) if (only === undefined || only === i) { await one(j, i, my); if (my !== turn) return; } delete host.dataset.busy; };
  host.onclick = (e) => { const b = e.target.closest('.look'); if (!b || plain) return; const i = Number(b.dataset.i); jobs[i].away = !jobs[i].away; run(() => all(i)); };
  let wait; const range = $('input[type=range]', host); if (range) range.oninput = () => { force = Number(range.value); clearTimeout(wait); host.dataset.busy = '1'; wait = setTimeout(() => run(() => all()), 200); };
  await all(); return jobs;
}

async function take(box, list) {
  const what = box.dataset.drop, small = $('small', box), pictures = list.filter((f) => /^image\/(png|webp|jpeg)$/.test(f.type) || ((what === 'items' ? S.kind === 1 : box.dataset.shape === 'frame') && isMoving(f)));
  if (what === 'items') {
    if (!pictures.length) throw new Error(WHY['not a picture']);
    let jobs = [];
    const f = ask(`Add ${pictures.length} ${pictures.length === 1 ? 'item' : 'items'} to ${KINDS[S.kind].toLowerCase()}`, `<div class="host"></div>${field('Price of each, for 7 days', 'price', '500', 'inputmode="numeric" required')}`, 'Add to the store', async (f) => {
      ready(); const price = whole(f.price.value); let k = 0;
      for (const [i, j] of jobs.entries()) { if (!j.blob || j.done) continue; $('.two-b .btn:not(.two)', f).textContent = `Adding ${++k} of ${jobs.length}`; await call('item', { kind: S.kind, name: f.elements['n' + i].value.trim(), price, picture: await send('picture', j.blob), ...(j.show ? { show: await send('show', j.show) } : {}) }); j.done = true; }
      if (!k) throw new Error(WHY['not a picture']);
      note(`${k} added. The app has ${k === 1 ? 'it' : 'them'} now`);
    });
    jobs = await studio($('.host', f), pictures, SHAPE[S.kind], true); return;
  }
  const f = list[0]; if (!f) return;
  if (what === 'picture') { if (!pictures.length) throw new Error(WHY['not a picture']); files.own = true; const host = $('#over .host'); files.jobs = await studio(host, [f], box.dataset.shape); small.textContent = f.name; $('#over .shots')?.remove(); return; }
  files.show = null; box.dataset.busy = '1'; small.textContent = 'Reading…';
  try {
    let shots = [];
    if (f.type.startsWith('video/')) { const v = await Film.make(f, (p) => small.textContent = `Turning the video into an animation, ${p}%`); files.show = v.file; shots = v.shots; small.textContent = `Ready, ${v.seconds.toFixed(1)} seconds${v.sound ? ' with sound' : ', no sound'}${v.cut ? '. Only the first 8 seconds are used' : ''}`; }
    else { files.show = f; try { shots = await Film.shots(f); } catch (_) { throw new Error(WHY['not an animation']); } small.textContent = f.name; }
    if (files.wantsPicture && !files.own) await fromShots(shots);
  } catch (e) { files.show = null; small.textContent = e.message; throw e; } finally { delete box.dataset.busy; }
}
/// The gift's small picture out of its own animation: five to choose from.
async function fromShots(shots) {
  const host = $('#over .host'), made = []; for (const s of shots) made.push(await Cut.moment(s));
  host.innerHTML = '<div class="shots stack"><b>Picture of the gift, from the animation</b><div class="studio"></div><small>Tap the one you like, or add your own picture above.</small></div>';
  const row = $('.studio', host), pick = async (i) => { $$('.look', row).forEach((x, k) => x.classList.toggle('on', k === i)); files.jobs = [{ blob: await Cut.file(made[i]) }]; };
  made.forEach((c, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = "look s-round"; b.setAttribute('aria-label', `Picture ${i + 1}`); b.append(c); b.onclick = () => pick(i); row.append(b); });
  await pick(2);
}
const fresh = (more = {}) => { for (const k of Object.keys(files)) delete files[k]; Object.assign(files, more); };
const sentPicture = async () => files.jobs?.[0]?.blob ? { picture: await send('picture', files.jobs[0].blob) } : {};
const sentShow = async () => files.show ? { show: await send('show', files.show) } : {};
const ready = () => { if ($('[data-busy]')) throw new Error('Wait until the file is ready'); };

/// Makes an agency, or changes one.
function agForm(g) {
  let blob = null;
  const f = ask(g ? 'Change agency' : 'Create agency', `<label class="drop agpic"><input type="file" accept="image/png,image/webp,image/jpeg"><img src="${esc(pic(g?.avatar ?? 'avatar6.jpg'))}" alt=""><span><b>Picture</b><small>Tap to choose, it is cut to a square</small></span></label>${field('Agency name', 'name', g?.name, 'maxlength="30" required')}<label class="f">Region<select name="country" required>${g?.country ? '' : '<option value="">Choose the region</option>'}${[...new Set([...(g?.country ? [g.country] : []), ...REGIONS])].map((r) => `<option ${r === g?.country ? 'selected' : ''}>${esc(r)}</option>`).join('')}</select></label>${g ? '' : field('ID of the owner', 'person', '', 'inputmode="numeric" maxlength="12" required')}`, g ? 'Save' : 'Create', async (f) => {
    const more = { name: f.elements.name.value.trim(), country: f.elements.country.value, ...(blob ? { avatar: await send('picture', blob) } : {}) };
    await (g ? call('edit', { id: g.id, ...more }, AGENCY) : call('make', { person: f.person.value.trim(), ...more }, AGENCY)); if (!g) S.atab = 'Open'; note(g ? 'Saved' : 'The agency is open. Its owner got a message');
  });
  $('.agpic input', f).onchange = (e) => run(async () => {
    const x = await createImageBitmap(e.target.files[0]).catch(() => { throw new Error(WHY['not a picture']); }), c = document.createElement('canvas'), s = Math.min(x.width, x.height); c.width = c.height = 512;
    c.getContext('2d').drawImage(x, (x.width - s) / 2, (x.height - s) / 2, s, s, 0, 0, 512, 512); $('.agpic img', f).src = c.toDataURL('image/webp', 0.9); blob = await new Promise((r) => c.toBlob(r, 'image/webp', 0.9));
  });
}
/// The people of one agency.
const payList = (g) => g.people.map((p) => `<div class="post">${face(p.avatar)}<span class="grow"><b>${esc(p.name)}</b><small>${p.kind === 'agency' ? 'Owner of the agency' : 'Host'}, ID ${esc(p.id)}. ${n(p.percent)}% of ${n(p.base)}</small></span><b>${money('diamonds', n(p.amount))}</b></div>`).join('');
async function agOne(id) {
  const g = S.ag = { ...S.data.ag.by[id], people: (await call('people', { id }, AGENCY)).people };
  $('#over').innerHTML = `<div class="box agbox" role="dialog" aria-modal="true" aria-label="${esc(g.name)}"><h2>${esc(g.name)}</h2><small>ID ${esc(g.id)}. Last month: ${n(g.last)} diamonds</small><div class="posts">${g.people.map((m) => `<div class="post" data-h="${esc(m.id)}">${face(m.avatar)}<span class="grow"><b>${esc(m.name)}</b><small>${m.role === 'Owner' ? 'Owner' : 'Host'}, ID ${esc(m.id)}. Today ${n(m.today)}, this month ${n(m.month)}</small></span>${m.role === 'Owner' ? '' : '<button class="btn two s" data-do="agOwner">Make owner</button><button class="btn s bad" data-do="agOut">Remove</button>'}</div>`).join('')}</div><div class="two-b ag"><button class="btn" data-do="agAdd">Add host</button><button class="btn two" data-do="agEdit">Change</button><button class="btn red" data-do="agClose">Close agency</button><button class="btn two" data-do="shut">Done</button></div></div>`;
}

const doing = {
  go: (b) => { S.page = b.dataset.k; S.user = null; scrollTo(0, 0); return show(); },
  out: async () => { try { await call('out'); } finally { keep(''); enter(); } },
  fill: (b) => { const i = b.closest('form').v; i.value = b.dataset.k; i.focus(); },
  shut, pill: (b) => $$('button', b.parentElement).forEach((x) => x.classList.toggle('on', x === b)),
  tab: (b) => { S.tab = b.dataset.k; S.at = 0; return show(); }, sort: (b) => { S.sort = b.dataset.k; S.at = 0; return show(); }, page: (b) => { S.at += Number(b.dataset.k); return show(); },
  ptab: (b) => { S.ptab = b.dataset.k; return show(); }, gtab: (b) => { S.gtab = b.dataset.k; return show(); }, kind: (b) => { S.kind = Number(b.dataset.k); return show(); },
  user: (b, id) => { S.page = 'Users'; S.user = id; S.ptab = 'money'; scrollTo(0, 0); return show(); }, back: () => { S.user = null; return show(); },
  readyFrames: async () => {
    const have = S.data.c.items.map((i) => i.name), list = await Promise.all(READY.filter((t) => !have.includes(t)).map(async (t) => { const f = t.toLowerCase().replace(' ', '-'), r = await fetch(`frames/${f}.svga`); if (!r.ok) throw new Error('No internet. Try again'); return new File([await r.blob()], `${t}.svga`); }));
    await take({ dataset: { drop: 'items', shape: 'frame' }, querySelector: () => null }, list);
  },
  menu: () => { S.menu = !S.menu; return show(); },
  mypass: () => { ask('Change my password', field('Password now', 'old', '', 'type="password" autocomplete="current-password"') + field('New password, 8 letters or more', 'pass', '', 'type="password" minlength="8" autocomplete="new-password"'), 'Change password', async (f) => { await call('pass', { old: f.old.value, pass: f.pass.value }); note('Your password is changed'); }); },
  block: (b, id) => { const p = S.data.people[id]; const f = ask(`Block ${p.name}?`, `<small>The user leaves the room right away and cannot log in.</small><b>For how long</b>${pills('days', [['1', '1 day'], ['7', '7 days'], ['30', '30 days'], ['0', 'Until I unblock']], '7')}<b>Why</b>${pills('why', ['Bad language', 'Fake account', 'Cheating coins', 'Wrong video', 'Other'].map((x) => [x, x]), 'Bad language')}<label class="f">Note for yourself, the user does not see it<textarea name="memo" maxlength="300"></textarea></label><div class="line"><span><b>Block this phone too</b><small>No new account from the same phone</small></span>${sw(false, 'flip', 'Block this phone too')}</div>`, 'Block user', async (f) => { await call('block', { id, days: Number(picked(f, 'days')), reason: picked(f, 'why'), note: f.memo.value, device: $('.sw', f).getAttribute('aria-checked') === 'true' }); note(`${p.name} is blocked`, () => doing.unblock(null, id)); }, { red: true }); return f && undefined; },
  flip: (b) => b.setAttribute('aria-checked', b.getAttribute('aria-checked') !== 'true'),
  unblock: async (b, id) => { await call('unblock', { id }); await show(); note(`${S.data.people[id]?.name ?? 'The user'} can use the app again`); },
  money: (b, id) => moneyBox(id), give: (b, id) => coins(b, id, 1), take: (b, id) => coins(b, id, -1),
  vip: (b, id) => { const p = S.data.people[id]; ask(`VIP of ${p.name}`, `${pills('vip', [['0', 'None'], ...[1, 2, 3, 4, 5, 6, 7].map((x) => [String(x), 'VIP ' + x])], String(p.vip))}${field('For how many days', 'days', '30', 'inputmode="numeric"')}`, 'Save VIP', async (f) => { await call('set', { id, vip: Number(picked(f, 'vip')), days: whole(f.days.value) || 30 }); note('VIP changed'); }); },
  role: (b, id) => { const p = S.data.people[id]; ask(`Role of ${p.name}`, pills('role', ['User', 'Host', 'Agency', 'Admin'].map((x) => [x, ROLE(x)]), p.role), 'Save role', async (f) => { await call('set', { id, role: picked(f, 'role') }); note('Role changed'); }); },
  seller: (b, id) => { const on = b.getAttribute('aria-checked') !== 'true', go = () => call('seller', { person: id, on }, AGENCY); if (!on) return go().then(show); ask('Make this user a coin seller?', '<small>The app shows them Coin Seller. They send coins from their own balance to any ID.</small>', 'Make coin seller', go); },
  test: (b, id) => { const on = b.getAttribute('aria-checked') !== 'true'; if (!on) return call('set', { id, unlimited: false }).then(show); ask('Make this a test account?', '<small>Coins, diamonds and silver never run out for this user. Use it only for testing.</small>', 'Make test account', () => call('set', { id, unlimited: true })); },
  ctab: (b) => { S.ctab = b.dataset.k; scrollTo(0, 0); return show(); }, ckind: (b) => { S.ckind = b.dataset.k; scrollTo(0, 0); return show(); },
  careMove: async (b) => { const c = S.data.care[b.closest('[data-c]').dataset.c], old = c.status, k = b.dataset.k, go = (status) => call('answer', { id: c.id, status }, CARE).then(show); await go(k); note(`Complaint #${c.id} is now in ${k}`, () => go(old)); },
  areg: (b) => { S.areg = b.dataset.k; return show(); },
  atab: (b) => { S.atab = b.dataset.k; return show(); },
  amonth: (b) => { S.amonth = b.dataset.k; return show(); },
  agWho: (b) => { const g = S.data.pay.by[b.closest('[data-a]').dataset.a]; $('#over').innerHTML = `<div class="box agbox" role="dialog" aria-modal="true" aria-label="${esc(g.name)}"><h2>${esc(g.name)}</h2><small>${S.data.pay.name}</small><div class="posts">${payList(g)}</div><div class="two-b"><button class="btn two" data-do="shut">Close</button></div></div>`; },
  agPay: (b) => { const g = S.data.pay.by[b.closest('[data-a]').dataset.a], month = S.amonth; ask(`Pay ${g.name}?`, `<small>${n(g.total)} diamonds for ${S.data.pay.name}. This cannot be undone.</small><div class="posts">${payList(g)}</div>`, `Pay ${n(g.total)} diamonds`, async () => { await call('pay', { id: g.id, month, total: g.total }, AGENCY); note('Paid. Everybody got a message'); }); },
  agNew: () => agForm(),
  agEdit: () => agForm(S.ag),
  agYes: (b) => { const g = S.data.ag.by[b.closest('[data-a]').dataset.a]; ask(`Open ${g.name}?`, `<p>${esc(g.asker?.name ?? 'The user')} becomes the owner and gets a message.</p>`, 'Accept', () => call('answer', { id: g.id, yes: true }, AGENCY)); },
  agNo: (b) => { const g = S.data.ag.by[b.closest('[data-a]').dataset.a]; ask(`Refuse ${g.name}?`, '<p>The user gets a message and can ask again.</p>', 'Refuse', () => call('answer', { id: g.id, yes: false }, AGENCY), { red: true }); },
  agOpen: (b) => agOne(b.closest('[data-a]').dataset.a),
  agAdd: () => { const g = S.ag; ask(`Add a host to ${g.name}`, field('ID of the user', 'person', '', 'inputmode="numeric" maxlength="12" required'), 'Add', async (f) => { await call('add', { id: g.id, person: f.person.value.trim() }, AGENCY); note('Added'); }); },
  agOwner: (b) => { const g = S.ag, m = g.people.find((x) => x.id === b.closest('[data-h]').dataset.h); ask(`Make ${m.name} the owner?`, `<p>The owner of ${esc(g.name)} now becomes a host.</p>`, 'Make owner', () => call('owner', { id: g.id, person: m.id }, AGENCY)); },
  agOut: (b) => { const g = S.ag, m = g.people.find((x) => x.id === b.closest('[data-h]').dataset.h); ask(`Remove ${m.name}?`, `<p>Gifts to this user do not count for ${esc(g.name)} any more.</p>`, 'Remove', () => call('remove', { id: g.id, person: m.id }, AGENCY), { red: true }); },
  agClose: () => { const g = S.ag; ask(`Close ${g.name}?`, '<p>All its people leave it and its numbers are deleted, also commission you have not paid yet. This cannot be undone.</p>', 'Close agency', () => call('close', { id: g.id }, AGENCY), { red: true }); },
  agRates: () => {
    const r = S.data.ag.rates, part = (k, name) => `<b>${name}</b>${r[k].map(([a, p], i) => `<div class="two-f">${i ? field('From diamonds', `${k}a${i}`, n(a), 'inputmode="numeric" required') : field('From', `${k}a0`, '0', 'disabled')}${field('Percent', `${k}p${i}`, p, 'inputmode="numeric" required')}</div>`).join('')}`;
    ask('Commission', part('agency', 'Agency owner') + part('host', 'Host'), 'Save', async (f) => { const get = (k) => r[k].map((_, i) => [i ? whole(f[`${k}a${i}`].value) : 0, whole(f[`${k}p${i}`].value)]); await call('rates', { agency: get('agency'), host: get('host') }, AGENCY); note('Saved. The app shows it now'); });
  },
  posts: async () => {
    const id = S.user, l = (await call('posts', { id }, POSTS)).posts || [];
    $('#over').innerHTML = `<div class="box" role="dialog" aria-modal="true" aria-label="Moments"><h2>Moments</h2><div class="posts">${l.map((m) => `<div class="post" data-m="${Number(m.id)}"><small>${when(m.at)}, ${esc(m.who)}</small>${m.text ? `<p>${esc(m.text)}</p>` : ''}${(m.pictures || []).map((x) => `<img src="${esc(pic(x))}" alt="">`).join('')}<button class="btn s bad" data-do="unpost">Delete</button></div>`).join('') || '<p>This user has no Moments.</p>'}</div><div class="two-b"><button type="button" class="btn two" data-do="shut">Close</button></div></div>`;
  },
  unpost: (b) => { const id = Number(b.closest('[data-m]').dataset.m); ask('Delete this Moment?', '<p>It disappears for everybody and the user gets a message about it. This cannot be undone.</p>', 'Delete', () => call('unpost', { id }, POSTS), { red: true }); },
  careDrop: (b) => { const c = S.data.care[b.closest('[data-c]').dataset.c]; ask('Remove this background?', `<p>The room of ${esc(c.about?.name ?? c.about_name)} goes back to a normal background on every phone. The user gets a message about it. This cannot be undone.</p>`, 'Remove background', () => call('drop', { id: c.id }, DROP), { red: true }); },
  careReply: (b) => { const c = S.data.care[b.closest('[data-c]').dataset.c]; ask(`Reply to ${c.from.name}`, `<small>It shows in the app under Message, Activity, Official, and in the complaint.</small><label class="f">Your answer<textarea name="reply" maxlength="300" required></textarea></label><b>After sending</b>${pills('state', [['Working', 'Keep working on it'], ['Solved', 'It is solved']], 'Working')}`, 'Send reply', async (f) => { const t = f.reply.value.trim(); if (!t) throw new Error('Write the answer'); await call('answer', { id: c.id, reply: t, status: picked(f, 'state') }, CARE); note(`Sent to ${c.from.name}`); }); },
  tell: (b, id) => writeTo(id), tellAll: () => writeTo(null), mtab: (b) => { S.mtab = b.dataset.k; return show(); },
  noteChange: (b) => writeTo(null, S.data.notes[b.closest('[data-m]').dataset.m]),
  noteOff: (b) => { const nid = Number(b.closest('[data-m]').dataset.m); ask('Remove this message?', '<small>It goes away from the app too.</small>', 'Remove', async () => { await call('noticeOff', { nid }); note('Removed'); }, { red: true }); },
  reset: (b, id) => { const p = S.data.people[id]; ask(`Reset the password of ${p.name}?`, '<small>The user is logged out on every phone. You get a new password to give to the user.</small>', 'Reset password', async () => { const { pass } = await call('resetPass', { id }); setTimeout(() => { $('#over').innerHTML = `<div class="box" role="dialog"><h2>New password</h2><small>Give this to ${esc(p.name)}. It is shown only once.</small><b class="big pass">${esc(pass)}</b><button class="btn" data-do="shut">Done</button></div>`; }, 0); }, { red: true }); },
  paid: (b, id, w) => { ask('Have you sent the money?', '<small>The user sees Paid. This cannot be undone.</small>', 'Yes, mark as paid', async () => { await call('payout', { id: w, pay: true }); note('Marked as paid'); }); },
  refuse: (b, id, w) => { ask('Refuse this withdraw?', '<small>The diamonds go back to the user.</small>', 'Refuse', async () => { await call('payout', { id: w, pay: false }); note('Refused. The diamonds are back'); }, { red: true }); },
  gift: (b) => {
    const id = Number(b.closest('.tile')?.dataset.id) || 0, g = S.data.c.gifts.find((x) => x.id === id), entry = (g?.kind ?? S.gtab) === 'entry'; fresh({ wantsPicture: !entry });
    ask(g ? g.name : entry ? 'Add a VIP entry' : 'Add a gift', `${field('Name', 'name', g?.name, 'required maxlength="30"')}${entry ? field('From which VIP level, 1 to 7', 'vip', g?.vip || 1, 'inputmode="numeric" required') : field('Price in coins', 'price', g?.price, 'inputmode="numeric" required')}<div class="row">${drop('show', g?.show ? 'New animation' : 'Animation', entry ? 'SVGA or a video' : 'SVGA or a video. Its picture is made by itself')}${entry ? '' : drop('picture', g ? 'New picture' : 'Own picture', 'Only for a gift without animation, or if you want another one')}</div><div class="host"></div><div class="line"><span><b>Play with sound</b></span>${sw(g?.sound ?? true, 'flip', 'Play with sound')}</div>${g && !g.builtin ? '<button type="button" class="btn bad" data-do="removeGift" data-k="' + g.id + '">Remove for good</button>' : ''}`, g ? 'Save' : entry ? 'Add VIP entry' : 'Add gift', async (f) => {
      ready();
      if (!g && !entry && !files.jobs?.[0]?.blob) throw new Error('Add an animation or a picture');
      if (!g && entry && !files.show) throw new Error('Add the animation');
      await call('gift', { ...(g ? { id } : { kind: entry ? 'entry' : 'gift' }), ...(!g || f.name.value.trim() !== g.name ? { name: f.name.value.trim() } : {}), ...(entry ? { vip: whole(f.vip.value) } : { price: whole(f.price.value) }), ...await sentPicture(), ...await sentShow(), sound: $('.sw', f).getAttribute('aria-checked') === 'true' });
      note(g ? 'Saved. The app has it now' : 'Added. The app has it now');
    });
    $('#over form').elements.name.focus();
  },
  removeGift: (b) => { const id = Number(b.dataset.k); ask('Remove this gift for good?', '<small>It goes away from the app and cannot come back. You can switch it off instead.</small>', 'Remove', async () => { await call('remove', { what: 'gift', id }); note('Removed'); }, { red: true }); },
  giftOn: async (b) => { const id = Number(b.closest('.tile').dataset.id), on = b.getAttribute('aria-checked') !== 'true', g = S.data.c.gifts.find((x) => x.id === id), put = async (v) => { await call('gift', { id, active: v }); await show(); }; doing.flip(b); await put(on); note(`${g.name} is ${on ? 'back in' : 'gone from'} the app`, () => put(!on)); },
  item: (b) => { const id = Number(b.closest('.tile').dataset.id), i = S.data.c.items.find((x) => x.id === id); fresh(); ask(i.name, `${field('Name', 'name', i.name, 'required maxlength="30"')}${field('Price for 7 days, in coins', 'price', i.price, 'inputmode="numeric" required')}<small>30 days cost 3 times, forever costs 10 times.</small>${i.kind === 2 ? '' : `${i.picture && i.kind !== 4 && !i.show ? `<button type="button" class="btn two" data-do="refit" data-k="${esc(i.picture)}" data-shape="${SHAPE[i.kind]}">Remove background and fit the size</button>` : ''}${drop('picture', 'New picture', i.kind === 1 ? 'PNG, WebP, SVGA or a video. The background goes by itself' : 'PNG or WebP. The background goes by itself', SHAPE[i.kind])}<div class="host"></div>`}${i.builtin ? '' : '<button type="button" class="btn bad" data-do="removeItem" data-k="' + i.id + '">Remove for good</button>'}`, 'Save', async (f) => { ready(); await call('item', { id, name: f.elements.name.value.trim(), price: whole(f.price.value), ...await sentPicture(), ...(files.jobs?.[0]?.blob ? { show: files.jobs[0].show ? await send('show', files.jobs[0].show) : '' } : {}) }); note('Saved. The app has it now'); }); },
  refit: async (b) => { const r = await fetch(pic(b.dataset.k)); if (!r.ok) throw new Error('The picture did not open. Try again'); files.jobs = await studio($('#over .host'), [await r.blob()], b.dataset.shape); },
  removeItem: (b) => { const id = Number(b.dataset.k); ask('Remove this item for good?', '<small>People who bought it lose it too. You can switch it off instead: then they keep it.</small>', 'Remove', async () => { await call('remove', { what: 'item', id }); note('Removed'); }, { red: true }); },
  itemOn: async (b) => { const id = Number(b.closest('.tile').dataset.id), on = b.getAttribute('aria-checked') !== 'true', i = S.data.c.items.find((x) => x.id === id), put = async (v) => { await call('item', { id, active: v }); await show(); }; doing.flip(b); await put(on); note(`${i.name} is ${on ? 'back in' : 'gone from'} the store`, () => put(!on)); },
  share: () => { ask('How much of a gift does the host get?', field('Percent, as diamonds', 'v', S.data.c.settings.giftShare ?? 50, 'inputmode="numeric"'), 'Save', async (f) => { const v = whole(f.v.value); if (v > 100) throw new Error('100 is the most'); await call('setting', { key: 'giftShare', value: v }); note('Saved'); }); },
  lookSet: (b) => { S.look = structuredClone(SETS[b.dataset.k][1]); paintLook(); },
  lookMany: (b) => { const k = b.closest('[data-part]').dataset.part, l = draft(), start = PARTS.find((p) => p[0] === k)[4], m = Number(b.dataset.k); if (!m) delete l[k]; else l[k] = m === 1 ? [l[k]?.[0] ?? start[0]] : [l[k]?.[0] ?? start[0], l[k]?.[1] ?? start[1]]; paintLook(); },
  lookBack: () => { S.look = null; paintLook(); },
  lookSave: async () => { const old = S.data.c.settings.look ?? {}, was = S.data.c.settings.colour; if (was) await call('setting', { key: 'colour', value: '' }); await saveLook(draft()); note('The new look is in the app', async () => { if (was) await call('setting', { key: 'colour', value: was }); await saveLook(old); }); },
  feature: async (b) => { const k = b.closest('[data-k]').dataset.k, old = S.data.c.settings.features, on = !old[k], t = FEATURES.find((x) => x[0] === k)[1], put = async (v) => { const now = (await call('catalog')).settings.features; await call('setting', { key: 'features', value: { ...now, [k]: v } }); await show(); }; doing.flip(b); await put(on); note(`${t}: ${on ? 'on' : 'off'}`, () => put(!on)); },
  bannerOn: async (b) => { const i = Number(b.closest('[data-i]').dataset.i), list = structuredClone(S.data.c.settings.banners); list[i].on = !list[i].on; if (!list.some((x) => x.on)) throw new Error('One banner has to stay on'); doing.flip(b); await call('setting', { key: 'banners', value: list }); await show(); note(`${list[i].title}: ${list[i].on ? 'on' : 'off'}`); },
  banner: (b) => { const i = Number(b.closest('[data-i]').dataset.i), x = S.data.c.settings.banners[i]; fresh(); ask('Change this banner', `${field('Title', 'title', x.title, 'required maxlength="24"')}${field('Button', 'button', x.button, 'required maxlength="20"')}<label class="f">Ground colour<input type="color" name="ground" value="${esc(x.ground)}"></label>${drop('picture', 'New picture', 'PNG or WebP, wide', 'room')}<div class="host"></div>`, 'Save', async (f) => { ready(); const list = structuredClone(S.data.c.settings.banners); Object.assign(list[i], { title: f.elements.title.value.trim(), button: f.button.value.trim(), ground: f.ground.value }, await sentPicture()); await call('setting', { key: 'banners', value: list }); note('Saved. The app has it now'); }); },
  idPrices: () => idForm('Price by length', LENGTHS.map(([k, t]) => [k, `${t}, in coins`])),
  idLucky: () => idForm('Lucky kinds', LUCKY.map(([k, t, x]) => [k, `${t}, like ${x}: how many times the price`]), 1),
  idAdd: () => specialForm(), idChange: (b) => { const id = b.closest('[data-num]').dataset.num; specialForm(S.data.ids.ids.find((x) => x.id === id)); },
  idOff: (b) => { const id = b.closest('[data-num]').dataset.num; ask(`Remove ${id} from the special ones?`, '<small>It becomes an ordinary number with the ordinary price. Nobody loses an ID.</small>', 'Remove', async () => { await call('idOff', { id }); note(`${id} is an ordinary number again`); }, { red: true }); },
  phoneCode: async () => {
    const { on } = await call('totp');
    if (on) return ask('Switch the phone code off?', `<small>Then only the username and password open the dashboard.</small>${field('Code from your phone', 'code', '', 'inputmode="numeric" maxlength="6" required')}`, 'Switch off', async (f) => { await call('totp', { do: 'off', code: f.code.value.trim() }); note('The phone code is off'); }, { red: true });
    const { secret } = await call('totp', { do: 'start' });
    ask('Ask for a code from my phone', `<small>1. Put the app Google Authenticator on your phone.<br>2. Press +, then Enter a setup key.<br>3. Name it STRAPP and type this key:</small><b class="big pass">${esc(secret.replace(/(.{4})/g, '$1 ').trim())}</b>${field('4. The 6 numbers it shows now', 'code', '', 'inputmode="numeric" maxlength="6" autocomplete="one-time-code" required')}<small>Write the key on paper too. Without it or the phone you cannot come in.</small>`, 'Switch on', async (f) => { await call('totp', { do: 'on', code: f.code.value.trim() }); note('From now on the dashboard asks for the code too'); });
  },
  minBuild: () => { ask('Oldest version allowed', `${field('Build number, 0 lets every version open', 'v', S.data.c.settings.minBuild, 'inputmode="numeric"')}<small>0.12.0 is build 16. Do not write a number that is not online yet, or nobody can open the app.</small>`, 'Save', async (f) => { await call('setting', { key: 'minBuild', value: whole(f.v.value) }); note('Saved'); }); },
};
function coins(b, id, sign) {
  const k = b.closest('[data-k]').dataset.k, p = S.data.people[id], op = `admin-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  ask(`${sign > 0 ? 'Give' : 'Take back'} ${k}`, `<small>${esc(p.name)} has ${n(p[k])} ${k}</small>${field('How many', 'v', '', 'inputmode="numeric" required')}`, sign > 0 ? `Give ${k}` : 'Take back', async (f) => { const v = whole(f.v.value); if (!v) throw new Error('Write how many'); await call('give', { id, kind: k, amount: v * sign, op }); note(`${sign > 0 ? 'Gave' : 'Took back'} ${n(v)} ${k}`); }, { red: sign < 0 });
}

function idForm(title, list, least = 0) {
  const p = S.data.ids.prices;
  ask(title, list.map(([k, t]) => field(t, 'p' + k, p[k], 'inputmode="numeric" required')).join(''), 'Save', async (f) => { const v = { ...p, ...Object.fromEntries(list.map(([k]) => [k, whole(f['p' + k].value)])) }; if (list.some(([k]) => v[k] < least)) throw new Error('1 time is the least'); await call('setting', { key: 'idPrices', value: v }); note('Saved. The app has it now'); });
}
/// Numbers the owner picks out. [old]: change the price of that one.
function specialForm(old) {
  const f = ask(old ? old.id : 'Add special numbers', `${old ? '' : '<label class="f">The numbers, 6 to 9 digits. Many at once: a space between them<textarea name="ids" required></textarea></label>'}${pills('sale', [['1', 'For sale'], ['0', 'Not for sale']], old?.price === null ? '0' : '1')}${field('Price in coins', 'price', old?.price ?? '', 'inputmode="numeric"')}<small>Not for sale: nobody can buy it, you keep it for yourself.</small>`, old ? 'Save' : 'Add', async (f) => {
    const ids = old ? [old.id] : f.ids.value.split(/[\s,]+/).filter(Boolean), sale = picked(f, 'sale') === '1', bad = ids.find((x) => !/^[1-9]\d{5,8}$/.test(x));
    if (bad) throw new Error(`${bad} is not right. 6 to 9 digits, and no 0 in front`);
    if (sale && !f.price.value.trim()) throw new Error('Write the price');
    await call('idSave', { ids, price: sale ? whole(f.price.value) : null }); note(old ? 'Saved. The app has it now' : `${ids.length} added. The app has ${ids.length === 1 ? 'it' : 'them'} now`);
  });
}

/// A message for one user or, without an id, for everyone. [old]: change that one.
function writeTo(id, old) {
  fresh(); const name = id ? S.data.people[id].name : '';
  ask(old ? 'Change this message' : id ? `Message to ${name}` : 'Message to everyone', `<b>Where it shows in Activity</b>${pills('where', FOLDERS, old?.kind ?? (S.page === 'Messages' ? S.mtab : 'Official'))}${field('Title', 'title', old?.title, 'maxlength="40" required')}<label class="f">What they will read<textarea name="body" maxlength="300" required>${esc(old?.body)}</textarea></label>${drop('picture', old?.picture ? 'New picture' : 'Picture, only if you want', 'PNG or WebP, wide', 'room')}<div class="host"></div>`, old ? 'Save' : 'Send message', async (f) => {
    ready(); const where = picked(f, 'where');
    await call('notice', { ...(id ? { id } : {}), ...(old ? { nid: old.id } : {}), kind: where, title: f.elements.title.value.trim(), body: f.body.value, ...await sentPicture() });
    if (S.page === 'Messages') S.mtab = where;
    note(old ? 'Saved. The app has it now' : id ? `Sent to ${name}` : `Sent to everyone, in ${where}`);
  });
}

/// Give or take back, straight from the list.
function moneyBox(id) {
  const p = S.data.people[id], op = `admin-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`, has = (k, t) => `<div class="fact"><span>${t}</span><b>${money(k, p.unlimited ? 'Test' : n(p[k]))}</b></div>`;
  ask(p.name, `<div>${has('coins', 'Coins now')}${has('diamonds', 'Diamonds now')}${has('silver', 'Silver now')}</div>${pills('way', [['1', 'Give'], ['-1', 'Take back']], '1')}${pills('kind', [['coins', 'Coins'], ['diamonds', 'Diamonds'], ['silver', 'Silver']], 'coins')}${field('How many', 'v', '', 'inputmode="numeric" required')}<div class="pills">${[500, 1000, 5000, 20000].map((x) => `<button type="button" data-do="fill" data-k="${x}">${n(x)}</button>`).join('')}</div>`, 'Save', async (f) => {
    const v = whole(f.v.value), sign = Number(picked(f, 'way')), k = picked(f, 'kind'); if (!v) throw new Error('Write how many');
    await call('give', { id, kind: k, amount: v * sign, op }); note(`${sign > 0 ? 'Gave' : 'Took back'} ${n(v)} ${k}: ${p.name}`);
  });
}

document.addEventListener('click', (e) => {
  if (S.menu && !e.target.closest('[data-do=menu]')) { S.menu = false; $('.menu')?.remove(); $('[data-do=menu]')?.setAttribute('aria-expanded', 'false'); }
  const b = e.target.closest('[data-do]'); if (!b) return;
  const id = b.closest('[data-id]')?.dataset.id, w = Number(b.closest('[data-w]')?.dataset.w);
  if (b.dataset.do === 'fill' || b.dataset.do === 'pill' || b.dataset.do === 'flip' || b.dataset.do === 'shut') return doing[b.dataset.do](b);
  run(async () => { await doing[b.dataset.do](b, id, w); }, b);
});
let typing;
document.addEventListener('input', (e) => { if (e.target.id !== 'find') return; clearTimeout(typing); typing = setTimeout(() => { S.q = e.target.value; S.at = 0; run(show); }, 350); });
document.addEventListener('change', (e) => { const d = e.target.closest?.('[data-drop]'); if (d && e.target.type === 'file') { const l = [...e.target.files]; e.target.value = ''; run(() => take(d, l)); } });
for (const ev of ['dragover', 'dragleave', 'drop']) document.addEventListener(ev, (e) => { e.preventDefault(); const d = e.target.closest?.('[data-drop]'); if (!d) return; d.classList.toggle('over', ev === 'dragover'); if (ev === 'drop') run(() => take(d, [...e.dataTransfer.files])); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('[data-busy]')) shut(); });
document.addEventListener('error', (e) => { if (e.target.tagName === 'IMG' && !e.target.src.endsWith('none.svg')) e.target.src = 'img/none.svg'; }, true);
// Fresh numbers by themselves, but never while something is being typed.
setInterval(() => { if (token && !document.hidden && !$('#over').innerHTML && ['Overview', 'Users', 'Rooms', 'Withdraw', 'Complaints'].includes(S.page) && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) show().catch(() => {}); }, 8000);
token ? show().catch((e) => { if (token) { frame('', `<div class="card empty">${esc(e.message)}</div>`); } }) : enter();

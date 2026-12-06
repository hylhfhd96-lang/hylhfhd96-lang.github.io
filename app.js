const flabel=(c)=>/\.html?$/i.test(c.file_path||'')?'عرض تفاعلي HTML':'ملف PDF';
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.47.10/+esm';

// ============ الإعدادات (مفاتيح عامة بطبيعتها؛ الحماية في قواعد قاعدة البيانات) ============
const SUPABASE_URL = 'https://sockgjupsxzmmuijavpk.supabase.co';
const SUPABASE_KEY = 'sb_publishable_8v14AHAvwWOqF-2D7mfiKg_Fh6psc3R';
// الدخول باسم المستخدم: يُربط كل حساب داخليًا بعنوان فرعي من بريد المنصة (لا يراه المتدرب)
const loginEmail = (u) => `hylhfhd96+${u}@gmail.com`;
const sb = createClient(SUPABASE_URL, SUPABASE_KEY);


// ============ أيقونات (خطية، بأسلوب Tabler) ============
const ICONS = {
  users: '<circle cx="9" cy="7" r="4"/><path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/><path d="M21 21v-2a4 4 0 0 0-3-3.85"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  quiz: '<path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="m9 14 2 2 4-4"/>',
  play: '<circle cx="12" cy="12" r="9"/><path d="M10 9l5 3-5 3z"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
  chat: '<path d="M3 20l1.3-3.9A9 8 0 1 1 7.7 19L3 20"/><path d="M8 12h.01M12 12h.01M16 12h.01"/>',
  bank: '<path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3"/>',
  wallet: '<path d="M17 8V5a1 1 0 0 0-1-1H6a2 2 0 0 0 0 4h12a1 1 0 0 1 1 1v3m0 4v3a1 1 0 0 1-1 1H6a2 2 0 0 1-2-2V6"/><path d="M20 12v4h-4a2 2 0 0 1 0-4h4"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  alert: '<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',
  award: '<circle cx="12" cy="9" r="6"/><path d="m9 14.5-1.5 7.5L12 19.5l4.5 2.5L15 14.5"/>',
  cap: '<path d="M22 9 12 5 2 9l10 4 10-4v6"/><path d="M6 10.6V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-5.4"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6.3 6.3l2.8 2.8M14.9 14.9l2.8 2.8M6.3 17.7l2.8-2.8M14.9 9.1l2.8-2.8"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  x: '<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>',
  party: '<path d="M4 20 9 7l8 8z"/><path d="M14 4l1 2M19 9l2-1M17 3l-1 3 3-1"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/>',
  upload: '<path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2M7 9l5-5 5 5M12 4v12"/>',
  download: '<path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2M7 11l5 5 5-5M12 4v12"/>',
  file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
};
const ic = (n, size = 18) => `<svg class="ic" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`;

// ============ أدوات ============
const app = document.getElementById('app');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const sar = (n) => (Number(n) === 0 ? 'مجانية' : `${new Intl.NumberFormat('ar-SA').format(Number(n))} ريال`);
const fdate = (d) => new Intl.DateTimeFormat('ar-SA', { dateStyle: 'long' }).format(new Date(d));
const num = (n) => new Intl.NumberFormat('ar-SA').format(n || 0);
const pub = (bucket, path) => (path ? `${SUPABASE_URL}/storage/v1/object/public/${bucket}/${path}` : null);
const ref6 = (id) => id.slice(0, 6).toUpperCase();
const stars = (v, c) => !v ? '<span class="muted">لا توجد تقييمات بعد</span>'
  : `<span class="stars" aria-label="التقييم ${v} من 5">${'★'.repeat(Math.round(v))}<span class="off">${'★'.repeat(5 - Math.round(v))}</span></span> <b>${v}</b>${c != null ? ` <span class="muted">(${num(c)})</span>` : ''}`;
function toast(msg) { const t = document.getElementById('toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 2600); }
const render = (html) => { app.innerHTML = html; };
const loading = () => render('<p class="loading">جارٍ التحميل…</p>');
const go = (h) => { location.hash = h; };
const errMsg = (e) => {
  const m = String(e?.message || e || '');
  if (m.includes('already_active')) return 'الدورة مفعّلة لك مسبقًا';
  if (m.includes('Invalid login')) return 'اسم المستخدم أو كلمة المرور غير صحيحة. تأكدي منهما وحاولي مرة ثانية.';
  if (m.includes('already registered')) return 'اسم المستخدم هذا محجوز. جرّبي اسمًا آخر.';
  if (m.toLowerCase().includes('email') && m.toLowerCase().includes('confirm')) return 'التسجيل يحتاج تفعيلًا من الإدارة. تواصلي معنا على الواتساب.';
  if (m.includes('Payload too large') || m.includes('exceeded the maximum')) return 'حجم الملف أكبر من المسموح في خطة التخزين الحالية.';
  return 'حدث خطأ غير متوقع. حدّثي الصفحة وحاولي مرة ثانية.';
};

// ============ الجلسة ============
let session = null, profile = null;
async function loadProfile() {
  const { data } = await sb.auth.getSession(); session = data.session;
  profile = null;
  if (session) { const r = await sb.from('profiles').select('*').eq('id', session.user.id).maybeSingle(); profile = r.data; }
  document.querySelectorAll('.auth-only').forEach((e) => (e.hidden = !profile));
  document.querySelectorAll('.guest-only').forEach((e) => (e.hidden = !!profile));
  document.querySelectorAll('.admin-only').forEach((e) => (e.hidden = profile?.role !== 'admin'));
}
document.getElementById('logout').addEventListener('click', async () => { await sb.auth.signOut(); await loadProfile(); go('#/'); toast('تم تسجيل الخروج'); });
const requireLogin = (back) => { if (!profile) { go(`#/login?next=${encodeURIComponent(back)}`); return false; } return true; };
const isAdmin = () => profile?.role === 'admin';

let settingsCache = null;
async function settings() {
  if (!settingsCache) { const { data } = await sb.from('site_settings').select('key,value'); settingsCache = Object.fromEntries((data || []).map((r) => [r.key, r.value])); }
  return settingsCache;
}

// ============ الراوتر ============
const routes = [
  [/^#?\/?$/, viewHome], [/^#\/courses$/, viewCourses], [/^#\/course\/([\w-]+)$/, viewCourse],
  [/^#\/admin\/login$/, () => viewAuth('admin')], [/^#\/login/, () => viewAuth('login')], [/^#\/signup/, () => viewAuth('signup')],
  [/^#\/checkout\/([\w-]+)$/, viewCheckout], [/^#\/my$/, viewMy], [/^#\/learn\/([\w-]+)$/, viewLearn],
  [/^#\/about$/, viewAbout], [/^#\/admin$/, viewAdmin], [/^#\/admin\/course\/([\w-]+)$/, viewEditor], [/^#\/admin\/settings$/, viewSettings],
];
async function router() {
  const h = location.hash || '#/';
  const home = /^#?\/?$/.test(h);
  document.body.classList.toggle('home', home);
  if (!home) { window.scrollTo(0, 0); }
  for (const [re, fn] of routes) { const m = h.split('?')[0].match(re); if (m) { try { await fn(...m.slice(1)); } catch (e) { console.error(e); render(`<div class="card empty"><p>${esc(errMsg(e))}</p></div>`); } if (!home) app.focus({ preventScroll: true }); return; } }
  render('<div class="card empty"><h1>الصفحة غير موجودة</h1><a class="btn" href="#/courses">تصفّح الدورات</a></div>');
}
const params = () => new URLSearchParams((location.hash.split('?')[1]) || '');

// ============ الصفحات العامة ============
function viewHome() { render(''); }

async function viewCourses() {
  loading();
  const [{ data: courses }, { data: stats }] = await Promise.all([
    sb.from('courses').select('id,title,description,price_sar,cover_path,kind,pages,file_path,units(lessons(id))').eq('published', true).order('created_at'),
    sb.rpc('course_stats'),
  ]);
  const st = Object.fromEntries((stats || []).map((s) => [s.course_id, s]));
  render(`<div class="page-head"><p class="eyebrow">الدورات</p><h1 class="page-title">الدورات المتاحة</h1></div>
    ${!courses?.length ? '<div class="card empty"><p>الدورات قادمة قريبًا.</p></div>' : ''}
    <div class="grid">${(courses || []).map((c) => {
      const n = c.units.reduce((a, u) => a + u.lessons.length, 0), s = st[c.id] || {};
      const cover = pub('covers', c.cover_path);
      return `<a href="#/course/${c.id}" class="card course-card">
        <div class="cover" ${cover ? `style="background-image:url('${esc(cover)}')${c.kind === 'file' ? ';background-size:contain;background-repeat:no-repeat;background-color:#f6efe6' : ''}"` : ''} aria-hidden="true">${cover ? '' : ic(c.kind === 'file' ? 'file' : 'cap', 48)}</div>
        <div class="body"><h3>${esc(c.title)}</h3>
          <p class="muted" style="margin:0">${esc(c.description.slice(0, 120))}${c.description.length > 120 ? '…' : ''}</p>
          <div>${stars(s.rating, s.reviews)}</div>
          <p class="muted small" style="margin:0">${ic('users',16)} ${num(s.enrolled)} مشترك · ${ic('eye',16)} ${num(s.views)} زيارة</p>
          <div class="between" style="margin-top:auto"><span class="muted">${c.kind === 'file' ? `${ic('file',16)} ${flabel(c)}${c.pages ? ` · ${num(c.pages)} صفحة` : ''}` : `${num(n)} درس`}</span><span class="price">${sar(c.price_sar)}</span></div></div></a>`;
    }).join('')}</div>`);
}

async function viewCourse(id) {
  loading();
  const { data: c } = await sb.from('courses').select('*, units(id,title,position,quiz_count,lessons(id,title,position,duration_min,is_preview))').eq('id', id).maybeSingle();
  if (!c) return render('<div class="card empty"><p>الدورة غير موجودة.</p><a class="btn" href="#/courses">الدورات</a></div>');
  sb.rpc('track', { kind: 'course_view', cid: id });
  const units = [...c.units].sort((a, b) => a.position - b.position);
  const [{ data: stats }, { data: reviews }, enr, mine] = await Promise.all([
    sb.rpc('course_stats'), sb.rpc('course_reviews', { cid: id }),
    profile ? sb.from('enrollments').select('status').eq('course_id', id).eq('user_id', profile.id).maybeSingle() : { data: null },
    profile ? sb.from('reviews').select('rating,comment').eq('course_id', id).eq('user_id', profile.id).maybeSingle() : { data: null },
  ]);
  const s = (stats || []).find((x) => x.course_id === id) || {};
  const status = enr.data?.status;
  const total = units.reduce((n, u) => n + u.lessons.length, 0), minutes = units.reduce((n, u) => n + u.lessons.reduce((m, l) => m + (l.duration_min || 0), 0), 0);
  let action;
  const isFile = c.kind === 'file';
  if (status === 'active') action = isFile ? `<button class="btn block" data-dl="${id}">${ic('download')} تحميل الملف</button>` : `<a class="btn block" href="#/learn/${id}">متابعة التعلم</a>`;
  else if (status === 'pending') action = `<p class="notice">طلبك بانتظار تأكيد التحويل.</p><a class="btn secondary block" href="#/checkout/${id}">إرسال الإيصال مرة ثانية</a>`;
  else if (!profile) action = `<a class="btn block" href="#/login?next=${encodeURIComponent('#/course/' + id)}">سجّلي الدخول ${isFile ? 'للشراء' : 'للاشتراك'}</a>`;
  else if (Number(c.price_sar) === 0) action = `<button class="btn block" id="free">اشتركي مجانًا</button>`;
  else action = `<a class="btn block" href="#/checkout/${id}">${isFile ? 'اشتري الملف' : 'اشتركي الآن'}</a>`;
  const myR = mine.data;
  render(`<div class="learn"><div>
      <h1 class="page-title">${esc(c.title)}</h1>
      <p class="rowflex">${stars(s.rating, s.reviews)} <span class="muted">${ic('users',16)} ${num(s.enrolled)} مشترك</span> <span class="muted">${ic('eye',16)} ${num(s.views)} زيارة</span></p>
      <p style="white-space:pre-line;max-width:70ch">${esc(c.description)}</p>
      ${isFile ? (pub('covers', c.cover_path) ? `<img src="${esc(pub('covers', c.cover_path))}" alt="غلاف ${esc(c.title)}" style="max-width:320px;width:100%;border-radius:16px;box-shadow:0 10px 30px rgba(0,0,0,.25)">` : '') : `<h2>محتوى الدورة</h2>
      ${units.map((u, i) => `<div class="card" style="margin-bottom:12px"><h3>الوحدة ${i + 1}: ${esc(u.title)}</h3>
        <ol style="margin:0;padding-inline-start:20px">${[...u.lessons].sort((a, b) => a.position - b.position).map((l) => `<li>${esc(l.title)} ${l.duration_min ? `<span class="muted">(${l.duration_min} د)</span>` : ''} ${l.is_preview ? '<span class="badge ok">معاينة مجانية</span>' : ''}</li>`).join('')}</ol>
        ${u.quiz_count ? `<p class="muted" style="margin:8px 0 0">${ic('quiz',16)} اختبار الوحدة: ${u.quiz_count} أسئلة</p>` : ''}</div>`).join('') || '<p class="muted">المحتوى يُضاف قريبًا.</p>'}`}
      <h2 style="margin-top:32px">آراء المتدربين</h2>
      ${(reviews || []).map((r) => `<div class="card" style="margin-bottom:12px"><div class="between"><b>${esc(r.first_name || 'متدربة')}</b>${stars(r.rating)}</div>
        ${r.comment ? `<p style="margin:8px 0 0;white-space:pre-line">${esc(r.comment)}</p>` : ''}<p class="muted small" style="margin:6px 0 0">${fdate(r.created_at)}</p></div>`).join('') || '<p class="muted">لا توجد تعليقات بعد.</p>'}
      ${status === 'active' ? `<form class="card" id="revf" style="margin-top:16px" novalidate><h3>${myR ? 'تعديل تقييمك' : 'قيّمي الدورة'}</h3>
        <div class="pick-stars" role="radiogroup" aria-label="عدد النجوم">${[1, 2, 3, 4, 5].map((n) => `<button type="button" role="radio" aria-checked="${myR?.rating === n}" aria-label="${n} من 5" data-n="${n}" class="${myR && n <= myR.rating ? 'on' : ''}">★</button>`).join('')}</div>
        <div class="field"><label for="rcom">تعليقك (اختياري)</label><textarea id="rcom" maxlength="1000">${esc(myR?.comment || '')}</textarea></div>
        <p class="err" role="alert" id="rerr"></p><button class="btn">حفظ التقييم</button></form>` : ''}
    </div>
    <aside class="card outline"><p class="price" style="font-size:1.75rem;margin:0 0 8px">${sar(c.price_sar)}</p>
      <p class="muted">${isFile ? `${flabel(c)}${c.pages ? ` · ${num(c.pages)} صفحة` : ''} · تحميل مباشر بعد تأكيد الدفع` : `${num(total)} درس · ${num(minutes)} دقيقة`}</p>${action}<p class="err" role="alert" id="aerr"></p></aside></div>`);
  wireDl();
  document.getElementById('free')?.addEventListener('click', async (e) => {
    e.target.disabled = true; const { error } = await sb.rpc('enroll_free', { cid: id });
    if (error) { document.getElementById('aerr').textContent = errMsg(error); e.target.disabled = false; } else { toast('تم الاشتراك'); isFile ? viewCourse(id) : go(`#/learn/${id}`); }
  });
  const f = document.getElementById('revf');
  if (f) {
    let rating = myR?.rating || 0;
    f.querySelector('.pick-stars').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; rating = +b.dataset.n;
      f.querySelectorAll('.pick-stars button').forEach((x) => { x.classList.toggle('on', +x.dataset.n <= rating); x.setAttribute('aria-checked', +x.dataset.n === rating); }); });
    f.addEventListener('submit', async (e) => { e.preventDefault(); const err = document.getElementById('rerr');
      if (!rating) return (err.textContent = 'اختاري عدد النجوم أولًا');
      const { error } = await sb.from('reviews').upsert({ user_id: profile.id, course_id: id, rating, comment: document.getElementById('rcom').value.slice(0, 1000) }, { onConflict: 'user_id,course_id' });
      if (error) err.textContent = errMsg(error); else { toast('شكرًا! تم حفظ تقييمك'); viewCourse(id); } });
  }
}

async function viewAbout() {
  loading();
  const a = (await settings()).about || {};
  render(`<section class="card about-hero" style="padding:clamp(20px,4vw,40px)">
      <div class="portrait">${a.photo ? `<img src="${esc(pub('about', a.photo))}" alt="صورة ${esc(a.name)}">` : '<span class="mono" aria-hidden="true">هـ</span>'}</div>
      <div><p class="muted" style="margin:0;font-weight:700">عن المدربة</p><h1 style="margin:4px 0 8px">${esc(a.name)}</h1>
        <p style="font-size:1.2rem;font-weight:700;color:var(--brown);margin:0 0 12px">${esc(a.headline)}</p>
        <p style="max-width:65ch;white-space:pre-line">${esc(a.bio)}</p><a class="btn" href="#/courses">تصفّح دوراتي</a></div></section>
    <div class="grid" style="margin-top:24px;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));align-items:start">
      <section class="card"><h2>الخبرات</h2><ul class="timeline">${(a.experiences || []).map((e) => `<li><span class="dot" aria-hidden="true">${ic('spark',20)}</span><div><b>${esc(e.title)}</b><br><span class="muted">${esc(e.place || '')}</span></div></li>`).join('')}</ul></section>
      <section class="card"><h2>الشهادات</h2><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,160px),1fr));gap:14px">
        ${(a.certificates || []).map((c) => { const src = c.image ? (/^(\/|https?:)/.test(c.image) ? c.image : pub('about', c.image)) : '';
          return `<${src ? `a href="${esc(src)}" target="_blank" rel="noopener"` : 'div'} class="cert-tile"><div class="ph" ${src ? `style="background-image:url('${esc(src)}');background-size:contain;background-repeat:no-repeat;background-position:center;background-color:#fff"` : ''} aria-hidden="true">${src ? '' : ic('award', 40)}</div><b>${esc(c.title)}</b><span class="muted small">${esc(c.issuer || '')}${src ? ' · اضغطي للعرض' : ''}</span></${src ? 'a' : 'div'}>`; }).join('')}</div></section></div>`);
}

// ============ الدخول والتسجيل ============
function viewAuth(mode) {
  const admin = mode === 'admin';
  if (profile) return go(admin && isAdmin() ? '#/admin' : '#/courses');
  const signup = mode === 'signup'; const next = admin ? '#/admin' : (params().get('next') || '#/courses');
  render(`<div class="card narrow ${admin ? 'admin-gate' : ''}"><h1 style="font-size:1.75rem">${admin ? ic('shield', 26) + ' دخول الإدارة' : signup ? 'إنشاء حساب جديد' : 'تسجيل الدخول'}</h1>${admin ? '<p class="muted">هذا الدخول خاص بإدارة المنصة.</p>' : ''}
    <form id="af" novalidate>
      <div class="field"><label for="un">اسم المستخدم</label><input id="un" autocomplete="username" dir="ltr" autocapitalize="none" spellcheck="false">
        ${signup ? '<p class="hint">حروف إنجليزية صغيرة وأرقام و _ فقط، مثل sara_2025</p>' : ''}</div>
      ${signup ? `<div class="field"><label for="fn">الاسم الكامل</label><input id="fn" autocomplete="name"></div>
        <div class="field"><label for="em">الإيميل (اختياري)</label><input id="em" type="email" inputmode="email" dir="ltr" autocomplete="email"><p class="hint">للتواصل معك بخصوص اشتراكك.</p></div>` : ''}
      <div class="field"><label for="pw">كلمة المرور</label><input id="pw" type="password" dir="ltr" autocomplete="${signup ? 'new-password' : 'current-password'}">${signup ? '<p class="hint">8 أحرف أو أكثر.</p>' : ''}</div>
      <p class="err" role="alert" id="aerr"></p>
      <button class="btn block" id="ab">${signup ? 'إنشاء الحساب' : 'دخول'}</button></form>
    ${admin ? '' : `<p style="margin-top:16px">${signup ? `عندك حساب؟ <a href="#/login?next=${encodeURIComponent(next)}">سجّلي الدخول</a>` : `جديدة هنا؟ <a href="#/signup?next=${encodeURIComponent(next)}">أنشئي حسابًا</a>`}</p>
    ${signup ? '' : '<p class="muted small">نسيتِ كلمة المرور؟ تواصلي معنا على الواتساب.</p>'}`}</div>`);
  document.getElementById('af').addEventListener('submit', async (e) => {
    e.preventDefault(); const err = document.getElementById('aerr'), btn = document.getElementById('ab'); err.textContent = '';
    const u = document.getElementById('un').value.trim().toLowerCase(), pw = document.getElementById('pw').value;
    if (!u || !pw) return (err.textContent = 'اكتبي اسم المستخدم وكلمة المرور');
    btn.disabled = true;
    try {
      if (signup) {
        const fn = document.getElementById('fn').value.trim(), em = document.getElementById('em').value.trim();
        if (!/^[a-z0-9_]{3,20}$/.test(u)) throw new Error('اسم المستخدم: من 3 إلى 20 حرفًا إنجليزيًا صغيرًا أو أرقامًا أو _');
        if (!fn) throw new Error('اكتبي اسمك الكامل');
        if (em && !/^\S+@\S+\.\S+$/.test(em)) throw new Error('اكتبي إيميلًا صحيحًا، أو اتركيه فارغًا');
        if (pw.length < 8) throw new Error('اختاري كلمة مرور من 8 أحرف أو أكثر');
        const { data: ok } = await sb.rpc('username_available', { u });
        if (!ok) throw new Error('اسم المستخدم هذا محجوز. جرّبي اسمًا آخر، مثل إضافة رقم في آخره.');
        const { error: rerr } = await sb.rpc('register_user', { u, pw, fname: fn, cemail: em });
        if (rerr) throw new Error(rerr.message.includes('username_taken') ? 'اسم المستخدم هذا محجوز. جرّبي اسمًا آخر.' : rerr.message);
        const { error } = await sb.auth.signInWithPassword({ email: loginEmail(u), password: pw });
        if (error) throw error;
      } else {
        const { error } = await sb.auth.signInWithPassword({ email: loginEmail(u), password: pw });
        if (error) throw error;
      }
      await loadProfile();
      if (admin && !isAdmin()) { await sb.auth.signOut(); await loadProfile(); throw new Error('هذا الدخول للإدارة فقط. المتدربات يدخلن من «تسجيل الدخول».'); }
      sb.rpc('track', { kind: 'login' });
      toast(signup ? `أهلًا ${profile?.full_name || ''}` : 'تم تسجيل الدخول'); go(next);
    } catch (ex) { err.textContent = /^[؀-ۿ]/.test(ex.message) ? ex.message : errMsg(ex); btn.disabled = false; }
  });
}

// ============ الدفع (تحويل + واتساب) ============
async function viewCheckout(id) {
  if (!requireLogin(`#/checkout/${id}`)) return;
  loading();
  const [{ data: c }, cfg, { data: enr }] = await Promise.all([
    sb.from('courses').select('id,title,price_sar').eq('id', id).maybeSingle(), settings(),
    sb.from('enrollments').select('id,status').eq('course_id', id).eq('user_id', profile.id).maybeSingle()]);
  if (!c) return render('<div class="card empty"><p>الدورة غير موجودة.</p></div>');
  if (enr?.status === 'active') return go(`#/learn/${id}`);
  const p = cfg.payment || {};
  const acc = { rajhi: ['مصرف الراجحي', p.rajhi_holder, 'رقم الآيبان', p.rajhi_iban], barq: ['محفظة برق', p.barq_holder, 'رقم المحفظة في برق', p.barq_number] };
  let tab = 'rajhi', ref = enr?.status === 'pending' ? ref6(enr.id) : '';
  const wa = (r) => `https://wa.me/${p.whatsapp}?text=${encodeURIComponent(`السلام عليكم، هذا إيصال تحويل اشتراكي في دورة «${c.title}»\nالاسم: ${profile.full_name}\nاسم المستخدم: ${profile.username}\nالمبلغ: ${Number(c.price_sar)} ريال\nطريقة الدفع: ${acc[tab][0]}\nرقم الطلب: ${r}\n(مرفق صورة الإيصال)`)}`;
  const draw = () => {
    const a = acc[tab];
    render(`<div class="narrow"><h1 style="font-size:1.75rem">الاشتراك في: ${esc(c.title)}</h1><p class="price" style="font-size:1.5rem">${sar(c.price_sar)}</p>
      <div class="tabs" role="group" aria-label="طريقة الدفع"><button class="btn secondary" data-t="rajhi" aria-pressed="${tab === 'rajhi'}">${ic('bank')} تحويل الراجحي</button><button class="btn secondary" data-t="barq" aria-pressed="${tab === 'barq'}">${ic('wallet')} محفظة برق</button></div>
      <div class="card"><p>حوّلي مبلغ <b class="price">${Number(c.price_sar)} ريال</b> ${tab === 'barq' ? 'من تطبيق برق ' : ''}إلى الحساب التالي:</p>
        <dl class="notice" style="margin:0 0 16px"><dt class="muted">الجهة</dt><dd style="margin:0 0 8px;font-weight:700">${esc(a[0])}</dd>
          <dt class="muted">اسم صاحب الحساب</dt><dd style="margin:0 0 8px;font-weight:700">${esc(a[1])}</dd>
          <dt class="muted">${esc(a[2])}</dt><dd style="margin:0" class="rowflex"><bdi dir="ltr" style="font-weight:700;font-variant-numeric:tabular-nums">${esc(a[3])}</bdi><button type="button" class="btn secondary" id="copy">${ic('copy',16)} نسخ</button></dd></dl>
        <p>بعد التحويل، أرسلي صورة الإيصال على الواتساب. تُفعَّل الدورة بعد التأكد من التحويل.</p>
        <p class="err" role="alert" id="perr"></p>
        ${ref ? `<p class="notice" role="status">طلبك مسجّل برقم <b dir="ltr">${ref}</b>.</p><a class="btn block" id="wa" href="${esc(wa(ref))}" target="_blank" rel="noopener">${ic('chat')} إرسال الإيصال عبر الواتساب</a>`
              : `<button class="btn block" id="send">${ic('chat')} إرسال الإيصال عبر الواتساب</button>`}</div></div>`);
    app.querySelectorAll('[data-t]').forEach((b) => b.addEventListener('click', () => { tab = b.dataset.t; draw(); }));
    document.getElementById('copy').addEventListener('click', () => navigator.clipboard?.writeText(String(a[3]).replace(/\s/g, '')).then(() => toast('تم النسخ')));
    document.getElementById('send')?.addEventListener('click', async (e) => {
      e.target.disabled = true;
      const w = window.open('', '_blank');   // يُفتح مباشرة حتى لا يحجبه المتصفح
      const { data, error } = await sb.rpc('request_enrollment', { cid: id, channel: tab });
      if (error) { w?.close(); document.getElementById('perr').textContent = errMsg(error); e.target.disabled = false; return; }
      ref = data; if (w) w.location = wa(ref); else location.href = wa(ref);
      draw();
    });
  };
  draw();
}

// ============ دوراتي ============
async function viewMy() {
  if (!requireLogin('#/my')) return;
  loading();
  const { data: enr } = await sb.from('enrollments').select('id,status,course:courses(id,title,kind)').eq('user_id', profile.id).order('created_at', { ascending: false });
  const label = { active: ['ok', 'مفعّلة'], pending: ['warn', 'بانتظار تأكيد التحويل'], rejected: ['bad', 'لم يتم تأكيد التحويل'] };
  render(`<div class="page-head"><h1 class="page-title">دوراتي</h1><p class="muted">أهلًا ${esc(profile.full_name)} · <bdi dir="ltr">${esc(profile.username)}</bdi></p></div>
    ${!enr?.length ? '<div class="card empty"><p>ما اشتركتِ في أي دورة بعد.</p><a class="btn" href="#/courses">تصفّح الدورات</a></div>' : ''}
    <div class="grid">${(enr || []).filter((e) => e.course).map((e) => `<div class="card"><h3>${esc(e.course.title)}</h3><p><span class="badge ${label[e.status][0]}">${label[e.status][1]}</span></p>
      ${e.status === 'active' ? (e.course.kind === 'file' ? `<button class="btn" data-dl="${e.course.id}">${ic('download')} تحميل الملف</button>` : `<a class="btn" href="#/learn/${e.course.id}">متابعة التعلم</a>`) : `<a class="btn secondary" href="#/checkout/${e.course.id}">${e.status === 'pending' ? `رقم الطلب ${ref6(e.id)} · الإيصال` : 'إعادة الطلب'}</a>`}</div>`).join('')}</div>`);
  wireDl();
}
function wireDl() {
  app.querySelectorAll('[data-dl]').forEach((b) => b.addEventListener('click', async () => {
    b.disabled = true;
    const { data: c } = await sb.from('courses').select('title,file_path').eq('id', b.dataset.dl).maybeSingle();
    const { data, error } = c?.file_path ? await sb.storage.from('files').createSignedUrl(c.file_path, 300, { download: `${c.title}.${(c.file_path.split('.').pop()||'pdf')}` }) : { error: 1 };
    b.disabled = false;
    if (error) return toast('تعذّر تجهيز الملف. حاولي مرة ثانية.');
    location.href = data.signedUrl; toast('بدأ التحميل');
  }));
}

// ============ التعلم ============
async function viewLearn(id) {
  if (!requireLogin(`#/learn/${id}`)) return;
  loading();
  const { data: c } = await sb.from('courses').select('id,title,kind, units(id,title,position,quiz_count,lessons(id,title,position,duration_min,video_path))').eq('id', id).maybeSingle();
  const { data: enr } = await sb.from('enrollments').select('status').eq('course_id', id).eq('user_id', profile.id).maybeSingle();
  if (!c || c.kind === 'file' || (enr?.status !== 'active' && !isAdmin())) return go(`#/course/${id}`);
  const units = [...c.units].sort((a, b) => a.position - b.position).map((u) => ({ ...u, lessons: [...u.lessons].sort((a, b) => a.position - b.position) }));
  const lessonIds = units.flatMap((u) => u.lessons.map((l) => l.id));
  const [{ data: prog }, { data: att }] = await Promise.all([
    lessonIds.length ? sb.from('lesson_progress').select('lesson_id').eq('user_id', profile.id).in('lesson_id', lessonIds) : { data: [] },
    sb.from('quiz_attempts').select('unit_id,score,passed').eq('user_id', profile.id).in('unit_id', units.map((u) => u.id)),
  ]);
  const done = new Set((prog || []).map((p) => p.lesson_id)); const best = {};
  (att || []).forEach((a) => { if (!best[a.unit_id] || a.score > best[a.unit_id].score) best[a.unit_id] = a; });
  const items = units.flatMap((u) => [...u.lessons.map((l) => ({ kind: 'lesson', l, u })), ...(u.quiz_count ? [{ kind: 'quiz', u }] : [])]);
  const isDone = (it) => (it.kind === 'lesson' ? done.has(it.l.id) : !!best[it.u.id]?.passed);
  let i = Math.max(0, items.findIndex((it) => !isDone(it)));
  if (!items.length) return render(`<div class="card empty"><h1>${esc(c.title)}</h1><p>المحتوى يُضاف قريبًا.</p></div>`);

  const draw = async () => {
    const it = items[i]; const pct = Math.round((items.filter(isDone).length / items.length) * 100);
    render(`<h1 class="page-title" style="font-size:1.75rem">${esc(c.title)}</h1>
      <div class="rowflex" style="margin-bottom:20px"><div class="progress" style="flex:1" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="تقدّمك"><i style="width:${pct}%"></i></div><b>${num(pct)}٪</b></div>
      ${pct === 100 ? `<p class="notice" role="status">${ic('party')} أتممتِ الدورة كاملة!</p>` : ''}
      <div class="learn"><div id="stage"></div>
        <nav class="card outline" aria-label="محتوى الدورة">${units.map((u, ui) => `<div><h3>الوحدة ${ui + 1}: ${esc(u.title)}</h3>${items.map((x, k) => x.u.id !== u.id ? '' : `<button data-k="${k}" aria-current="${k === i}">${isDone(x) ? ic('check') : x.kind === 'quiz' ? ic('quiz') : ic('play')}<span>${x.kind === 'quiz' ? 'اختبار الوحدة' : esc(x.l.title)}${isDone(x) ? '<span class="sr"> (مكتمل)</span>' : ''}</span></button>`).join('')}</div>`).join('')}</nav></div>`);
    app.querySelectorAll('nav [data-k]').forEach((b) => b.addEventListener('click', () => { i = +b.dataset.k; draw(); }));
    const stage = document.getElementById('stage');
    const navBtns = `<div class="between" style="margin-top:16px"><button class="btn secondary" id="prev" ${i === 0 ? 'disabled' : ''}>→ السابق</button><button class="btn secondary" id="next" ${i === items.length - 1 ? 'disabled' : ''}>التالي ←</button></div>`;
    const wireNav = () => { document.getElementById('prev').onclick = () => { i--; draw(); }; document.getElementById('next').onclick = () => { i++; draw(); }; };
    if (it.kind === 'lesson') {
      stage.innerHTML = `<div id="vid" class="card" style="aspect-ratio:16/9;display:grid;place-items:center"><p class="muted">جارٍ تحميل الفيديو…</p></div>
        <h2 style="margin-top:16px">${esc(it.l.title)}</h2><button class="btn ${done.has(it.l.id) ? 'ok' : ''}" id="done" ${done.has(it.l.id) ? 'disabled' : ''}>${done.has(it.l.id) ? ic('check') + ' تم إكمال الدرس' : 'إكمال الدرس'}</button>${navBtns}`;
      wireNav();
      const complete = async () => { if (done.has(it.l.id)) return; const { error } = await sb.from('lesson_progress').insert({ user_id: profile.id, lesson_id: it.l.id });
        if (!error || error.code === '23505') { done.add(it.l.id); toast('أحسنتِ! تم إكمال الدرس'); draw(); } };
      document.getElementById('done').onclick = complete;
      if (!it.l.video_path) document.getElementById('vid').innerHTML = '<p class="muted">فيديو هذا الدرس يُضاف قريبًا.</p>';
      else if (it.l.video_path === 'youtube') { const { data: yid, error } = await sb.rpc('lesson_video_yt', { lid: it.l.id });
        document.getElementById('vid').outerHTML = error || !yid ? '<p class="err">تعذّر تحميل الفيديو. حدّثي الصفحة.</p>'
          : `<div class="player yt" style="position:relative;aspect-ratio:16/9;border-radius:18px;overflow:hidden"><iframe src="https://www.youtube-nocookie.com/embed/${esc(yid)}?rel=0&modestbranding=1&playsinline=1" title="${esc(it.l.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe></div>`; }
      else { const { data, error } = await sb.storage.from('videos').createSignedUrl(it.l.video_path, 7200);
        document.getElementById('vid').outerHTML = error ? '<p class="err">تعذّر تحميل الفيديو. حدّثي الصفحة.</p>'
          : `<video class="player" src="${esc(data.signedUrl)}" controls controlslist="nodownload" playsinline oncontextmenu="return false"></video>`;
        app.querySelector('video.player')?.addEventListener('ended', complete); }
    } else {
      const { data: qs } = await sb.rpc('get_quiz', { uid: it.u.id });
      const b = best[it.u.id];
      stage.innerHTML = `<form class="card quiz" id="qf" novalidate><h2>اختبار الوحدة: ${esc(it.u.title)}</h2>
        <p class="muted">درجة النجاح 70٪، وتقدرين تعيدين الاختبار.${b ? ` أعلى درجة لك: ${num(b.score)}٪` : ''}</p>
        ${(qs || []).map((q, k) => `<fieldset><legend>${k + 1}. ${esc(q.q)}</legend>${q.options.map((o, j) => `<label><input type="radio" name="q${k}" value="${j}">${esc(o)}<span class="m" data-k="${k}" data-j="${j}"></span></label>`).join('')}</fieldset>`).join('')}
        <p class="err" role="alert" id="qerr"></p><div role="status" id="qres"></div><button class="btn">إرسال الإجابات</button></form>${navBtns}`;
      wireNav();
      document.getElementById('qf').addEventListener('submit', async (e) => {
        e.preventDefault(); const f = new FormData(e.target); const ans = (qs || []).map((_, k) => f.get('q' + k));
        if (ans.some((a) => a === null)) return (document.getElementById('qerr').textContent = `أجيبي عن كل الأسئلة (${ans.filter((a) => a === null).length} بدون إجابة)`);
        document.getElementById('qerr').textContent = '';
        const { data: r, error } = await sb.rpc('submit_quiz', { uid: it.u.id, answers: ans.map(Number) });
        if (error) return (document.getElementById('qerr').textContent = errMsg(error));
        e.target.querySelectorAll('.m').forEach((s) => { const k = +s.dataset.k, j = +s.dataset.j;
          if (r.correct[k] === j) { s.className = 'm badge ok'; s.textContent = 'الإجابة الصحيحة'; } else if (+ans[k] === j) { s.className = 'm badge bad'; s.textContent = 'إجابتك'; } });
        document.getElementById('qres').innerHTML = `<p class="notice"><b>${r.passed ? ic('check') + ' ناجحة' : ic('x') + ' لم تجتازي بعد'}</b>: درجتك ${num(r.score)}٪.</p>`;
        if (!best[it.u.id] || r.score > best[it.u.id].score) best[it.u.id] = r;
      });
    }
  };
  draw();
}

// ============ لوحة التحكم ============
async function viewAdmin() {
  if (!requireLogin('#/admin')) return;
  if (!isAdmin()) return render('<div class="card empty"><p>هذه الصفحة للإدارة فقط.</p></div>');
  loading();
  const week = new Date(Date.now() - 7 * 864e5).toISOString();
  const [lg, lg7, st, { data: stats }, { data: enr }, { data: courses }, { data: revs }] = await Promise.all([
    sb.from('site_events').select('*', { count: 'exact', head: true }).eq('type', 'login'),
    sb.from('site_events').select('*', { count: 'exact', head: true }).eq('type', 'login').gte('created_at', week),
    sb.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'student'),
    sb.rpc('course_stats'),
    sb.from('enrollments').select('id,status,method,amount_sar,created_at,user:profiles(full_name,username,email),course:courses(title)').order('created_at', { ascending: false }).limit(200),
    sb.from('courses').select('id,title,price_sar,published,kind').order('created_at'),
    sb.from('reviews').select('id,rating,comment,hidden,user:profiles(full_name),course:courses(title)').order('created_at', { ascending: false }).limit(100),
  ]);
  const s = Object.fromEntries((stats || []).map((x) => [x.course_id, x]));
  const active = (enr || []).filter((e) => e.status === 'active'), pending = (enr || []).filter((e) => e.status === 'pending');
  const revenue = active.reduce((n, e) => n + Number(e.amount_sar), 0);
  const M = { rajhi: 'تحويل الراجحي', barq: 'محفظة برق', free: 'مجانية' };
  render(`<div class="between page-head"><h1 class="page-title" style="margin:0">لوحة التحكم</h1><a class="btn secondary" href="#/admin/settings">${ic('settings')} الصفحة التعريفية وبيانات الدفع</a></div>
    <div class="grid" style="margin-bottom:32px">
      <div class="card"><p class="muted" style="margin:0">مرات الدخول</p><p class="stat">${num(lg.count)}</p><p class="muted small" style="margin:0">${num(lg7.count)} في آخر 7 أيام</p></div>
      <div class="card"><p class="muted" style="margin:0">المتدربون المسجّلون</p><p class="stat">${num(st.count)}</p></div>
      <div class="card"><p class="muted" style="margin:0">الاشتراكات المفعّلة</p><p class="stat">${num(active.length)}</p></div>
      <div class="card"><p class="muted" style="margin:0">الإيرادات</p><p class="stat">${num(revenue)} <small style="font-size:1rem">ريال</small></p></div></div>
    <h2>طلبات بانتظار تأكيد التحويل ${pending.length ? `<span class="badge warn">${num(pending.length)}</span>` : ''}</h2>
    ${!pending.length ? '<p class="muted">لا توجد طلبات معلّقة.</p>' : `<div class="grid">${pending.map((e) => `<div class="card"><h3>${esc(e.user?.full_name)}</h3>
      <p class="muted" style="margin:0"><bdi dir="ltr">${esc(e.user?.username)}</bdi>${e.user?.email ? ` · <bdi dir="ltr">${esc(e.user.email)}</bdi>` : ''}</p>
      <p style="margin:8px 0">${esc(e.course?.title)} · <b class="price">${sar(e.amount_sar)}</b><br><span class="muted">${fdate(e.created_at)}</span></p>
      <p class="muted" style="margin:0 0 8px">رقم الطلب <b dir="ltr">${ref6(e.id)}</b> · ${M[e.method]} · الإيصال على الواتساب</p>
      <div class="rowflex"><button class="btn ok" data-act="approve" data-id="${e.id}">${ic('check')} تفعيل الدورة</button><button class="btn secondary" data-act="reject" data-id="${e.id}">رفض الطلب</button></div></div>`).join('')}</div>`}
    <h2 style="margin-top:32px">الدورات</h2>
    <form class="card rowflex" id="nc" novalidate style="align-items:end"><div style="flex:1;min-width:220px"><label for="nct">دورة أو ملف جديد</label><input id="nct" placeholder="مثال: أساسيات الذكاء الاصطناعي للمعلمات"></div><div><label for="nck">النوع</label><select id="nck"><option value="course">دورة مسجّلة</option><option value="file">ملف تعليمي PDF</option></select></div><button class="btn">${ic('plus')} إنشاء</button></form>
    <div class="card scroll" style="margin-top:12px"><table><thead><tr><th>الدورة</th><th>السعر</th><th>الزيارات</th><th>المشتركون</th><th>التقييم</th><th>الحالة</th><th></th></tr></thead><tbody>
      ${(courses || []).map((c) => `<tr><td>${esc(c.title)}${c.kind === 'file' ? ' <span class="badge">ملف PDF</span>' : ''}</td><td class="price">${sar(c.price_sar)}</td><td>${num(s[c.id]?.views)}</td><td>${num(s[c.id]?.enrolled)}</td><td>${stars(s[c.id]?.rating, s[c.id]?.reviews)}</td>
        <td>${c.published ? '<span class="badge ok">منشورة</span>' : '<span class="badge warn">مسودة</span>'}</td><td><a href="#/admin/course/${c.id}">تعديل المحتوى</a></td></tr>`).join('') || '<tr><td colspan="7" class="muted">لا توجد دورات بعد. أنشئي أول دورة من الأعلى.</td></tr>'}</tbody></table></div>
    <h2 style="margin-top:32px">التقييمات والتعليقات</h2><p class="muted">التعليق المخفي لا يظهر للزوار ولا يُحسب في التقييم.</p>
    <div class="card scroll"><table><thead><tr><th>المتدرب</th><th>الدورة</th><th>التقييم</th><th>التعليق</th><th>الحالة</th><th></th></tr></thead><tbody>
      ${(revs || []).map((r) => `<tr><td>${esc(r.user?.full_name)}</td><td>${esc(r.course?.title)}</td><td>${stars(r.rating)}</td><td style="max-width:320px">${esc(r.comment) || '<span class="muted">بدون تعليق</span>'}</td>
        <td>${r.hidden ? '<span class="badge bad">مخفي</span>' : '<span class="badge ok">ظاهر</span>'}</td>
        <td style="white-space:nowrap"><button class="btn secondary" data-rev="${r.hidden ? 'show' : 'hide'}" data-id="${r.id}">${r.hidden ? 'إظهار' : 'إخفاء'}</button> <button class="btn secondary" data-rev="del" data-id="${r.id}">حذف</button></td></tr>`).join('') || '<tr><td colspan="6" class="muted">لا توجد تعليقات بعد.</td></tr>'}</tbody></table></div>
    <h2 style="margin-top:32px">آخر الاشتراكات</h2>
    <div class="card scroll"><table><thead><tr><th>المتدرب</th><th>الدورة</th><th>الطريقة</th><th>المبلغ</th><th>الحالة</th><th>التاريخ</th></tr></thead><tbody>
      ${(enr || []).slice(0, 50).map((e) => `<tr><td>${esc(e.user?.full_name)}<br><bdi dir="ltr" class="muted small">${esc(e.user?.username)}</bdi></td><td>${esc(e.course?.title)}</td><td>${M[e.method]}</td><td class="price">${sar(e.amount_sar)}</td>
        <td><span class="badge ${e.status === 'active' ? 'ok' : e.status === 'pending' ? 'warn' : 'bad'}">${{ active: 'مفعّل', pending: 'قيد المراجعة', rejected: 'مرفوض' }[e.status]}</span></td><td style="white-space:nowrap">${fdate(e.created_at)}</td></tr>`).join('') || '<tr><td colspan="6" class="muted">لا توجد اشتراكات بعد.</td></tr>'}</tbody></table></div>`);
  app.querySelectorAll('[data-act]').forEach((b) => b.addEventListener('click', async () => {
    let patch = { status: 'active', activated_at: new Date().toISOString() };
    if (b.dataset.act === 'reject') { const note = prompt('سبب الرفض (اختياري):', 'لم يصلنا التحويل، أو المبلغ غير مطابق.'); if (note === null) return; patch = { status: 'rejected', admin_note: note }; }
    b.disabled = true; const { error } = await sb.from('enrollments').update(patch).eq('id', b.dataset.id);
    if (error) { toast(errMsg(error)); b.disabled = false; } else { toast(b.dataset.act === 'approve' ? 'تم تفعيل الدورة' : 'تم رفض الطلب'); viewAdmin(); }
  }));
  app.querySelectorAll('[data-rev]').forEach((b) => b.addEventListener('click', async () => {
    const a = b.dataset.rev; if (a === 'del' && !confirm('حذف هذا التعليق نهائيًا؟')) return;
    const q = a === 'del' ? sb.from('reviews').delete().eq('id', b.dataset.id) : sb.from('reviews').update({ hidden: a === 'hide' }).eq('id', b.dataset.id);
    const { error } = await q; if (error) toast(errMsg(error)); else viewAdmin();
  }));
  document.getElementById('nc').addEventListener('submit', async (e) => {
    e.preventDefault(); const t = document.getElementById('nct').value.trim(); if (!t) return toast('اكتبي اسم الدورة');
    const { data, error } = await sb.from('courses').insert({ title: t, kind: document.getElementById('nck').value }).select('id').single();
    if (error) toast(errMsg(error)); else go(`#/admin/course/${data.id}`);
  });
}

// رفع ملف إلى المخزن مع نسبة التقدم
async function upload(bucket, path, file, onProgress = () => {}) {
  const { data, error } = await sb.storage.from(bucket).createSignedUploadUrl(path, { upsert: true });
  if (error) throw error;
  const url = `${SUPABASE_URL}/storage/v1/object/upload/sign/${bucket}/${path}?token=${data.token}`;
  const body = new FormData(); body.append('cacheControl', '3600'); body.append('', file);
  await new Promise((res, rej) => { const x = new XMLHttpRequest(); x.open('PUT', url); x.setRequestHeader('x-upsert', 'true');
    x.upload.onprogress = (e) => e.lengthComputable && onProgress(Math.round((e.loaded / e.total) * 100));
    x.onload = () => (x.status < 300 ? res() : rej(new Error(x.status === 413 ? 'Payload too large' : 'upload failed')));
    x.onerror = () => rej(new Error('network')); x.send(body); });
  return path;
}
const ext = (f) => (f.name.split('.').pop() || 'bin').toLowerCase().replace(/[^a-z0-9]/g, '');

async function viewEditor(id) {
  if (!requireLogin(`#/admin/course/${id}`) ) return;
  if (!isAdmin()) return render('<div class="card empty"><p>هذه الصفحة للإدارة فقط.</p></div>');
  loading();
  const [{ data: c }, { data: quizzes }] = await Promise.all([
    sb.from('courses').select('*, units(*, lessons(*))').eq('id', id).maybeSingle(),
    sb.from('quizzes').select('unit_id,questions'),
  ]);
  if (!c) return render('<div class="card empty"><p>الدورة غير موجودة.</p></div>');
  const qmap = Object.fromEntries((quizzes || []).map((q) => [q.unit_id, q.questions]));
  c.units.sort((a, b) => a.position - b.position).forEach((u) => u.lessons.sort((a, b) => a.position - b.position));
  const reload = () => viewEditor(id);

  render(`<p><a href="#/admin">→ لوحة التحكم</a></p>
    <div class="between"><h1 class="page-title" style="margin:0">${esc(c.title)}</h1>
      <div class="rowflex">${c.published ? `<a class="btn secondary" href="#/course/${c.id}">معاينة</a>` : ''}<button class="btn ${c.published ? 'secondary' : 'ok'}" id="pubb">${c.published ? 'إخفاء (مسودة)' : 'نشر الدورة'}</button>
      <button class="btn danger" id="delc">حذف الدورة</button></div></div>
    <form class="card" id="cf" style="margin:24px 0" novalidate><h2>بيانات الدورة</h2>
      <div class="field"><label for="ct">اسم الدورة</label><input id="ct" value="${esc(c.title)}"></div>
      <div class="field"><label for="cd">الوصف</label><textarea id="cd" rows="5">${esc(c.description)}</textarea></div>
      <div class="field" style="max-width:220px"><label for="cp">السعر بالريال</label><input id="cp" type="number" min="0" step="1" inputmode="numeric" value="${Number(c.price_sar)}"><p class="hint">اكتبي 0 للدورة المجانية.</p></div>
      <div class="field"><label for="cv">صورة الغلاف</label><input id="cv" type="file" accept="image/*">${c.cover_path ? `<p class="hint">${ic('check',14)} تم رفع غلاف</p>` : ''}</div>
      <button class="btn">حفظ البيانات</button></form>
    ${c.kind === 'file' ? `<section class="card"><h2>${ic('file')} الملف التعليمي</h2>
      <p class="muted">${c.file_path ? `${ic('check',16)} تم رفع الملف${c.pages ? ` (${num(c.pages)} صفحة)` : ''} · تقدرين تستبدلينه` : 'ارفعي ملف PDF. ما يقدر يحمّله إلا اللي اعتمدتي دفعها.'}</p>
      <input id="fpdf" type="file" accept="application/pdf,.html,text/html"><div class="progress" id="fbar" hidden><i style="width:0"></i></div><span class="muted small" id="fpct"></span></section>` : `
    <h2>الوحدات والدروس</h2>
    ${c.units.map((u, k) => `<section class="card" style="margin-bottom:16px" data-unit="${u.id}">
      <div class="rowflex" style="align-items:end"><div style="flex:1;min-width:200px"><label for="u-${u.id}">اسم الوحدة ${k + 1}</label><input id="u-${u.id}" class="uname" value="${esc(u.title)}"></div>
        <button class="btn secondary umove" data-d="-1" ${k === 0 ? 'disabled' : ''} aria-label="تحريك للأعلى">↑</button><button class="btn secondary umove" data-d="1" ${k === c.units.length - 1 ? 'disabled' : ''} aria-label="تحريك للأسفل">↓</button>
        <button class="btn danger udel">حذف الوحدة</button></div>
      <div style="margin-top:12px">${u.lessons.map((l) => `<div class="lesson-row" data-lesson="${l.id}">
        <div><label class="muted small" for="l-${l.id}" style="font-weight:400">عنوان الدرس</label><input id="l-${l.id}" class="lname" value="${esc(l.title)}"></div>
        <div><label class="muted small" for="v-${l.id}" style="font-weight:400">${l.video_path ? `${ic('check',16)} فيديو مرفوع (${l.duration_min} د) · استبدال` : `${ic('alert',16)} لا يوجد فيديو · رفع`}</label>
          <input id="v-${l.id}" class="lvid" type="file" accept="video/*"><div class="progress" hidden><i style="width:0"></i></div><span class="muted small pct"></span>
          <label class="muted small" for="y-${l.id}" style="font-weight:400;margin-top:8px">أو رابط يوتيوب (غير مدرج)${l.video_path === 'youtube' ? ' · ' + ic('check',14) + ' مضاف' : ''}</label>
          <input id="y-${l.id}" class="lyt" type="url" dir="ltr" placeholder="https://youtu.be/..."></div>
        <div class="rowflex"><label style="font-weight:400;display:flex;gap:6px;align-items:center;margin:0"><input type="checkbox" class="lprev" style="width:auto" ${l.is_preview ? 'checked' : ''}> معاينة مجانية</label>
          <button class="btn secondary ldel" aria-label="حذف درس ${esc(l.title)}">حذف</button></div></div>`).join('')}</div>
      <div class="rowflex"><button class="btn secondary ladd">${ic('plus')} إضافة درس</button><button class="btn secondary qtoggle" aria-expanded="false">${ic('quiz')} اختبار الوحدة (${(qmap[u.id] || []).length} أسئلة)</button></div>
      <div class="qbox" hidden></div></section>`).join('')}
    <button class="btn secondary" id="uadd">${ic('plus')} إضافة وحدة</button>`}`);

  // بيانات الدورة
  document.getElementById('cf').addEventListener('submit', async (e) => {
    e.preventDefault(); const t = document.getElementById('ct').value.trim(); if (!t) return toast('اسم الدورة مطلوب');
    const patch = { title: t, description: document.getElementById('cd').value, price_sar: Math.max(0, Number(document.getElementById('cp').value) || 0) };
    const f = document.getElementById('cv').files[0];
    try { if (f) patch.cover_path = await upload('covers', `${id}/${Date.now()}.${ext(f)}`, f);
      const { error } = await sb.from('courses').update(patch).eq('id', id); if (error) throw error; toast('تم الحفظ'); reload(); } catch (ex) { toast(errMsg(ex)); }
  });
  document.getElementById('pubb').addEventListener('click', async () => {
    const lessons = c.units.flatMap((u) => u.lessons);
    if (c.kind === 'file') { if (!c.published && !c.file_path) return toast('ارفعي ملف الـPDF قبل النشر'); }
    else if (!c.published && !lessons.length) return toast('أضيفي دروسًا قبل النشر');
    if (c.kind !== 'file' && !c.published && lessons.some((l) => !l.video_path) && !confirm('فيه دروس بدون فيديو. تنشرين الدورة على كل حال؟')) return;
    const { error } = await sb.from('courses').update({ published: !c.published }).eq('id', id); if (error) toast(errMsg(error)); else { toast(c.published ? 'أصبحت مسودة' : 'تم نشر الدورة'); reload(); }
  });
  document.getElementById('delc').addEventListener('click', async () => {
    if (prompt(`لحذف الدورة نهائيًا مع كل وحداتها ودروسها واشتراكاتها، اكتبي اسمها:\n${c.title}`) !== c.title) return;
    const { error } = await sb.from('courses').delete().eq('id', id); if (error) toast(errMsg(error)); else { toast('تم حذف الدورة'); go('#/admin'); }
  });
  document.getElementById('fpdf')?.addEventListener('change', async (e) => {
    const f = e.target.files[0]; if (!f) return; const fx = /\.html?$/i.test(f.name) ? 'html' : (f.type === 'application/pdf' ? 'pdf' : ''); if (!fx) return toast('اختاري ملف PDF أو HTML');
    const bar = document.getElementById('fbar'), pct = document.getElementById('fpct'); bar.hidden = false; e.target.hidden = true;
    try { const path = await upload('files', `${id}/${Date.now()}.${fx}`, f, (p) => { bar.firstElementChild.style.width = p + '%'; pct.textContent = `${num(p)}٪`; });
      await sb.from('courses').update({ file_path: path }).eq('id', id); toast('تم رفع الملف'); reload(); }
    catch (ex) { toast(errMsg(ex)); bar.hidden = true; e.target.hidden = false; pct.textContent = ''; }
  });
  document.getElementById('uadd')?.addEventListener('click', async () => {
    const { error } = await sb.from('units').insert({ course_id: id, title: `الوحدة ${c.units.length + 1}`, position: c.units.length }); if (error) toast(errMsg(error)); else reload();
  });

  app.querySelectorAll('[data-unit]').forEach((sec) => {
    const uid = sec.dataset.unit, u = c.units.find((x) => x.id === uid), k = c.units.indexOf(u);
    sec.querySelector('.uname').addEventListener('change', async (e) => { const v = e.target.value.trim(); if (!v) return; await sb.from('units').update({ title: v }).eq('id', uid); toast('تم حفظ اسم الوحدة'); });
    sec.querySelectorAll('.umove').forEach((b) => b.addEventListener('click', async () => {
      const j = k + Number(b.dataset.d); const other = c.units[j];
      await Promise.all([sb.from('units').update({ position: j }).eq('id', uid), sb.from('units').update({ position: k }).eq('id', other.id)]); reload(); }));
    sec.querySelector('.udel').addEventListener('click', async () => { if (!confirm(`حذف «${u.title}» وكل دروسها؟ لا يمكن التراجع.`)) return; await sb.from('units').delete().eq('id', uid); reload(); });
    sec.querySelector('.ladd').addEventListener('click', async () => { await sb.from('lessons').insert({ unit_id: uid, title: `درس ${u.lessons.length + 1}`, position: u.lessons.length }); reload(); });
    sec.querySelectorAll('[data-lesson]').forEach((row) => {
      const lid = row.dataset.lesson;
      row.querySelector('.lname').addEventListener('change', async (e) => { const v = e.target.value.trim(); if (!v) return; await sb.from('lessons').update({ title: v }).eq('id', lid); toast('تم حفظ العنوان'); });
      row.querySelector('.lprev').addEventListener('change', async (e) => { await sb.from('lessons').update({ is_preview: e.target.checked }).eq('id', lid); toast('تم الحفظ'); });
      row.querySelector('.ldel').addEventListener('click', async () => { if (!confirm('حذف هذا الدرس؟')) return; await sb.from('lessons').delete().eq('id', lid); reload(); });
      row.querySelector('.lyt').addEventListener('change', async (e) => {
        const m = e.target.value.trim().match(/(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([A-Za-z0-9_-]{11})/); if (!m) return toast('الصقي رابط يوتيوب صحيح');
        const { error } = await sb.from('lesson_youtube').upsert({ lesson_id: lid, youtube_id: m[1] }); if (error) return toast(errMsg(error));
        await sb.from('lessons').update({ video_path: 'youtube' }).eq('id', lid); toast('تم ربط فيديو يوتيوب'); reload(); });
      row.querySelector('.lvid').addEventListener('change', async (e) => {
        const f = e.target.files[0]; if (!f) return; if (!f.type.startsWith('video/')) return toast('اختاري ملف فيديو (mp4 مفضّل)');
        const bar = row.querySelector('.progress'), pct = row.querySelector('.pct'); bar.hidden = false; e.target.hidden = true;
        try {
          const path = await upload('videos', `${id}/${lid}/${Date.now()}.${ext(f)}`, f, (p) => { bar.firstElementChild.style.width = p + '%'; pct.textContent = `${num(p)}٪ — لا تغلقي الصفحة`; });
          const dur = await new Promise((res) => { const v = document.createElement('video'); v.preload = 'metadata'; v.onloadedmetadata = () => { res(Math.max(1, Math.round(v.duration / 60))); URL.revokeObjectURL(v.src); }; v.onerror = () => res(0); v.src = URL.createObjectURL(f); });
          await sb.from('lessons').update({ video_path: path, duration_min: dur }).eq('id', lid); toast('تم رفع الفيديو'); reload();
        } catch (ex) { toast(errMsg(ex)); bar.hidden = true; e.target.hidden = false; pct.textContent = ''; }
      });
    });
    // محرر الاختبار
    const box = sec.querySelector('.qbox'), tog = sec.querySelector('.qtoggle');
    tog.addEventListener('click', () => {
      const open = box.hidden; box.hidden = !open; tog.setAttribute('aria-expanded', open); if (!open) return;
      let qs = (qmap[uid] || []).map((q) => ({ ...q, options: [...q.options] })); if (!qs.length) qs = [{ q: '', options: ['', '', ''], answer: 0 }];
      const draw = () => {
        box.innerHTML = `<div style="margin-top:16px">${qs.map((q, n) => `<fieldset style="border:1px solid rgba(255,246,237,.14);border-radius:12px;margin-bottom:12px"><legend style="font-weight:700">السؤال ${n + 1}</legend>
          <div class="field"><label class="muted" style="font-weight:400" for="q-${uid}-${n}">نص السؤال</label><input id="q-${uid}-${n}" data-q="${n}" value="${esc(q.q)}"></div>
          ${q.options.map((o, j) => `<div class="rowflex" style="margin-bottom:8px;flex-wrap:nowrap"><input type="radio" style="width:auto" name="a-${uid}-${n}" data-a="${n}" value="${j}" ${q.answer === j ? 'checked' : ''} aria-label="الخيار ${j + 1} هو الصحيح"><input data-o="${n}" data-j="${j}" value="${esc(o)}" placeholder="الخيار ${j + 1}" aria-label="الخيار ${j + 1}"></div>`).join('')}
          <p class="hint">اختاري الدائرة بجانب الإجابة الصحيحة.</p><div class="rowflex"><button type="button" class="btn secondary" data-addopt="${n}">+ خيار</button><button type="button" class="btn secondary" data-delq="${n}">حذف السؤال</button></div></fieldset>`).join('')}
          <div class="rowflex"><button type="button" class="btn secondary" data-addq>+ سؤال</button><button type="button" class="btn" data-saveq>حفظ الاختبار</button></div></div>`;
        box.querySelectorAll('[data-q]').forEach((i) => i.oninput = () => { qs[+i.dataset.q].q = i.value; });
        box.querySelectorAll('[data-o]').forEach((i) => i.oninput = () => { qs[+i.dataset.o].options[+i.dataset.j] = i.value; });
        box.querySelectorAll('[data-a]').forEach((i) => i.onchange = () => { qs[+i.dataset.a].answer = +i.value; });
        box.querySelectorAll('[data-addopt]').forEach((b) => b.onclick = () => { qs[+b.dataset.addopt].options.push(''); draw(); });
        box.querySelectorAll('[data-delq]').forEach((b) => b.onclick = () => { qs.splice(+b.dataset.delq, 1); draw(); });
        box.querySelector('[data-addq]').onclick = () => { qs.push({ q: '', options: ['', '', ''], answer: 0 }); draw(); };
        box.querySelector('[data-saveq]').onclick = async () => {
          const clean = qs.map((q) => { const opts = q.options.map((o) => o.trim()); const keep = opts.map((o, j) => [o, j]).filter(([o]) => o);
            return { q: q.q.trim(), options: keep.map(([o]) => o), answer: Math.max(0, keep.findIndex(([, j]) => j === q.answer)) }; });
          const bad = clean.findIndex((q) => !q.q || q.options.length < 2 || !q.options[q.answer]);
          if (bad >= 0) return toast(`السؤال ${bad + 1}: اكتبي السؤال وخيارين على الأقل وحدّدي الصحيح`);
          const { error } = clean.length ? await sb.from('quizzes').upsert({ unit_id: uid, questions: clean }) : await sb.from('quizzes').delete().eq('unit_id', uid);
          if (error) toast(errMsg(error)); else { qmap[uid] = clean; tog.innerHTML = `${ic('quiz')} اختبار الوحدة (${clean.length} أسئلة)`; toast('تم حفظ الاختبار'); }
        };
      };
      draw();
    });
  });
}

// إعدادات: الصفحة التعريفية + بيانات الدفع
async function viewSettings() {
  if (!requireLogin('#/admin/settings')) return;
  if (!isAdmin()) return render('<div class="card empty"><p>هذه الصفحة للإدارة فقط.</p></div>');
  settingsCache = null; const cfg = await settings();
  const a = { experiences: [], certificates: [], ...(cfg.about || {}) }, p = cfg.payment || {};
  const listHtml = (key, fields, items) => items.map((it, i) => `<fieldset style="border:1px solid rgba(255,246,237,.14);border-radius:12px;margin-bottom:10px;display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));align-items:end">
      ${fields.map(([f, l]) => `<div><label class="muted small" style="font-weight:400" for="${key}-${i}-${f}">${l}</label><input id="${key}-${i}-${f}" data-list="${key}" data-i="${i}" data-f="${f}" value="${esc(it[f] || '')}"></div>`).join('')}
      ${key === 'certificates' ? `<div><label class="muted small" style="font-weight:400" for="cimg-${i}">${it.image ? 'صورة مرفوعة · استبدال' : 'صورة الشهادة'}</label><input id="cimg-${i}" type="file" accept="image/*" data-cimg="${i}"></div>` : ''}
      <button type="button" class="btn secondary" data-del="${key}" data-i="${i}">حذف</button></fieldset>`).join('');
  const draw = () => render(`<p><a href="#/admin">→ لوحة التحكم</a></p><div class="between page-head"><h1 class="page-title" style="margin:0">الإعدادات</h1><button class="btn" id="save">حفظ كل التغييرات</button></div>
    <section class="card" style="margin-bottom:20px"><h2>بيانات الدفع</h2>
      <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:12px">
        ${[['whatsapp', 'رقم الواتساب (بصيغة 9665XXXXXXXX)'], ['rajhi_holder', 'اسم صاحب حساب الراجحي'], ['rajhi_iban', 'آيبان الراجحي'], ['barq_holder', 'اسم صاحب محفظة برق'], ['barq_number', 'رقم محفظة برق']]
          .map(([k, l]) => `<div class="field" style="margin:0"><label for="p-${k}">${l}</label><input id="p-${k}" data-pay="${k}" dir="ltr" value="${esc(p[k] || '')}"></div>`).join('')}</div></section>
    <section class="card" style="margin-bottom:20px"><h2>الصفحة التعريفية</h2>
      <div class="field"><label for="an">الاسم</label><input id="an" data-ab="name" value="${esc(a.name || '')}"></div>
      <div class="field"><label for="ah">المسمّى</label><input id="ah" data-ab="headline" value="${esc(a.headline || '')}"></div>
      <div class="field"><label for="abio">النبذة</label><textarea id="abio" data-ab="bio" rows="5">${esc(a.bio || '')}</textarea></div>
      <div class="field"><label for="aph">صورتك الشخصية (اختياري)</label><input id="aph" type="file" accept="image/*">${a.photo ? `<p class="hint">${ic('check',14)} صورة مرفوعة</p>` : ''}</div></section>
    <section class="card" style="margin-bottom:20px"><h2>الخبرات</h2>${listHtml('experiences', [['title', 'المسمّى'], ['place', 'الجهة']], a.experiences)}<button type="button" class="btn secondary" data-add="experiences">+ إضافة</button></section>
    <section class="card"><h2>الشهادات</h2>${listHtml('certificates', [['title', 'اسم الشهادة'], ['issuer', 'الجهة المانحة']], a.certificates)}<button type="button" class="btn secondary" data-add="certificates">+ إضافة</button></section>`);
  const wire = () => {
    app.querySelectorAll('[data-pay]').forEach((i) => i.oninput = () => { p[i.dataset.pay] = i.value.trim(); });
    app.querySelectorAll('[data-ab]').forEach((i) => i.oninput = () => { a[i.dataset.ab] = i.value; });
    app.querySelectorAll('[data-list]').forEach((i) => i.oninput = () => { a[i.dataset.list][+i.dataset.i][i.dataset.f] = i.value; });
    app.querySelectorAll('[data-del]').forEach((b) => b.onclick = () => { a[b.dataset.del].splice(+b.dataset.i, 1); draw(); wire(); });
    app.querySelectorAll('[data-add]').forEach((b) => b.onclick = () => { a[b.dataset.add].push({}); draw(); wire(); });
    app.querySelectorAll('[data-cimg]').forEach((i) => i.onchange = async () => { const f = i.files[0]; if (!f) return;
      try { a.certificates[+i.dataset.cimg].image = await upload('about', `cert-${Date.now()}.${ext(f)}`, f); toast('تم رفع الصورة'); } catch (ex) { toast(errMsg(ex)); } });
    document.getElementById('aph').onchange = async (e) => { const f = e.target.files[0]; if (!f) return;
      try { a.photo = await upload('about', `photo-${Date.now()}.${ext(f)}`, f); toast('تم رفع الصورة'); } catch (ex) { toast(errMsg(ex)); } };
    document.getElementById('save').onclick = async () => {
      if (p.whatsapp && !/^9665\d{8}$/.test(p.whatsapp)) return toast('رقم الواتساب بصيغة 9665XXXXXXXX');
      const now = new Date().toISOString();
      const { error } = await sb.from('site_settings').upsert([{ key: 'about', value: a, updated_at: now }, { key: 'payment', value: p, updated_at: now }]);
      if (error) toast(errMsg(error)); else { settingsCache = null; toast('تم حفظ الإعدادات'); }
    };
  };
  draw(); wire();
}

// ============ التشغيل ============
sb.auth.onAuthStateChange((ev) => { if (ev === 'SIGNED_OUT') { profile = null; } });
window.addEventListener('hashchange', router);
await loadProfile();
router();

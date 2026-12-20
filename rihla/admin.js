// لوحة المعلمة داخل نفس الرابط: #/admin
(function(){
const sName = id => SUBJ.find(s => s.id === id)?.name || id;
const ST = { pending: "بانتظار المراجعة", approved: "منشورة", rejected: "مرفوضة" };
const fmt = d => new Date(d).toLocaleString("ar-SA", {day:"numeric", month:"short", hour:"numeric", minute:"2-digit"});
const here = () => location.href.split("#")[0] + "#/admin";
const onAdmin = () => location.hash.startsWith("#/admin");

let mode = "in", rows = [], f = { status: "pending", subject: "", q: "" };

function loginView(msg){
  app.innerHTML = `<div class="login">
    <h1>${mode === "in" ? "دخول المعلمة" : "إنشاء حساب المعلمة"}</h1>
    <p>${mode === "in" ? "سجّلي الدخول لمتابعة مشاركات الطالبات." : "أنشئي حسابك بالبريد المعتمد، ثم أكّدي بريدك من الرسالة التي تصلك."}</p>
    <form id="lf">
      <div class="field"><label>البريد الإلكتروني</label><input id="em" type="email" autocomplete="email" required></div>
      <div class="field"><label>كلمة المرور</label><input id="pw" type="password" minlength="6" autocomplete="${mode==="in"?"current-password":"new-password"}" required></div>
      <button class="btn pri" style="width:100%">${mode === "in" ? "دخول" : "إنشاء الحساب"}</button>
      <div class="msg ${msg?.err ? "err" : "ok"}" id="lm">${esc(msg?.t || "")}</div>
    </form>
    <button class="switch" id="sw">${mode === "in" ? "أول مرة؟ أنشئي حسابك" : "عندي حساب، أريد الدخول"}</button>
    ${mode === "in" ? `<button class="switch" id="fp" style="display:block">نسيت كلمة المرور</button>` : ""}
    <a class="switch" href="#/" style="display:block">→ العودة للمعرض</a>
  </div>`;
  $("#sw").onclick = () => { mode = mode === "in" ? "up" : "in"; loginView(); };
  if ($("#fp")) $("#fp").onclick = async () => {
    const em = $("#em").value.trim(); if (!em) return loginView({t:"اكتبي بريدك أولًا ثم اضغطي «نسيت كلمة المرور»", err:true});
    const { error } = await sb.auth.resetPasswordForEmail(em, { redirectTo: here() });
    loginView(error ? {t:"تعذّر الإرسال، حاولي لاحقًا", err:true} : {t:"أرسلنا لك رابط تغيير كلمة المرور على بريدك."});
  };
  $("#lf").onsubmit = async e => {
    e.preventDefault();
    const email = $("#em").value.trim(), password = $("#pw").value;
    $("#lm").textContent = "لحظة…";
    if (mode === "up") {
      const { error } = await sb.auth.signUp({ email, password, options: { emailRedirectTo: here() } });
      mode = "in";
      return loginView(error ? {t: error.message, err:true} : {t:"تم إنشاء الحساب. افتحي رسالة التأكيد في بريدك ثم سجّلي الدخول."});
    }
    const { error } = await sb.auth.signInWithPassword({ email, password });
    if (error) return loginView({t: /confirm/i.test(error.message) ? "أكّدي بريدك أولًا من رسالة التأكيد" : "البريد أو كلمة المرور غير صحيحة", err:true});
    start();
  };
}

async function start(){
  app.innerHTML = `<div class="empty" style="margin-top:40px">جاري التحميل…</div>`;
  const { data: { session } } = await sb.auth.getSession();
  if (!onAdmin()) return;
  if (!session) return loginView();
  const { data: isAdmin } = await sb.rpc("is_admin");
  if (!isAdmin) { await sb.auth.signOut(); return loginView({t:"هذا الحساب ليس من حسابات المعلمات المعتمدة.", err:true}); }
  await load(); if (onAdmin()) render();
}
async function load(){
  const { data, error } = await sb.from("submissions").select("*").order("created_at",{ascending:false}).limit(5000);
  if (error) { toast("تعذّر تحميل المشاركات"); return; }
  rows = data || [];
}
function render(){
  const c = k => rows.filter(r => r.status === k).length;
  const students = new Set(rows.map(r => r.student_name.trim())).size;
  let list = rows.filter(r => (!f.status || r.status === f.status) && (!f.subject || r.subject === f.subject));
  if (f.q) { const q = f.q.toLowerCase(); list = list.filter(r => [r.student_name, r.title, r.guardian_name, r.grade].join(" ").toLowerCase().includes(q)); }
  app.innerHTML = `
  <div class="subhead" style="margin-bottom:0">
    <div><div style="color:var(--mut);font-weight:700">لوحة المعلمة</div><h1>متابعة المشاركات</h1></div>
    <div class="actions"><button class="btn ghost sm" id="csvBtn">تصدير Excel</button><button class="btn ghost sm" id="outBtn">تسجيل الخروج</button></div>
  </div>
  <div class="kpis">
    <div class="kpi"><b>${ar(rows.length)}</b><span>كل المشاركات</span></div>
    <div class="kpi"><b style="color:var(--warn)">${ar(c("pending"))}</b><span>بانتظار المراجعة</span></div>
    <div class="kpi"><b style="color:var(--ok)">${ar(c("approved"))}</b><span>منشورة</span></div>
    <div class="kpi"><b style="color:var(--bad)">${ar(c("rejected"))}</b><span>مرفوضة</span></div>
    <div class="kpi"><b style="color:var(--p)">${ar(students)}</b><span>طالبة مشاركة</span></div>
  </div>
  <div class="filters">
    <select id="fs"><option value="">كل الحالات</option>${Object.entries(ST).map(([k,t])=>`<option value="${k}">${t}</option>`).join("")}</select>
    <select id="fsub"><option value="">كل المواد</option>${SUBJ.map(s=>`<option value="${s.id}">${s.name}</option>`).join("")}</select>
    <input id="fq" placeholder="ابحثي باسم الطالبة أو العنوان">
    <button class="btn ghost sm" id="rl">تحديث</button>
  </div>
  ${list.length ? list.map(item).join("") : `<div class="empty"><h3>لا توجد مشاركات هنا</h3><p>جرّبي تغيير الفلتر.</p></div>`}`;
  $("#fs").value = f.status; $("#fsub").value = f.subject; $("#fq").value = f.q;
  $("#fs").onchange = e => { f.status = e.target.value; render(); };
  $("#fsub").onchange = e => { f.subject = e.target.value; render(); };
  $("#fq").oninput = e => { f.q = e.target.value; clearTimeout(window._t); window._t = setTimeout(() => { render(); const i=$("#fq"); i.focus(); i.setSelectionRange(99,99); }, 350); };
  $("#rl").onclick = async () => { await load(); render(); toast("تم التحديث"); };
  $("#outBtn").onclick = async () => { await sb.auth.signOut(); mode = "in"; loginView(); };
  $("#csvBtn").onclick = csv;
}
function item(r){
  const url = pubUrl(r.file_path);
  const th = r.kind === "video" ? `<video src="${url}#t=0.5" muted preload="metadata"></video>` : `<img src="${url}" loading="lazy" alt="">`;
  return `<div class="item" data-id="${r.id}">
    <div class="th" data-view>${th}</div>
    <div>
      <h4>${esc(r.title)} <span class="st ${r.status}">${ST[r.status]}</span></h4>
      <div class="meta">👧 ${esc(r.student_name)}${r.grade ? " · الصف " + esc(r.grade) : ""} · ${sName(r.subject)} · ${r.kind === "video" ? "فيديو" : "صورة"}</div>
      <div class="meta">ولي الأمر: ${esc(r.guardian_name)} ✔︎ وافق · ${fmt(r.created_at)}</div>
      ${r.description ? `<div class="desc">${esc(r.description)}</div>` : ""}
    </div>
    <div class="ops">
      ${r.status !== "approved" ? `<button class="btn ok sm" data-act="approved">نشر ✓</button>` : ""}
      ${r.status === "approved" ? `<button class="btn ghost sm" data-act="pending">إخفاء</button>` : ""}
      ${r.status !== "rejected" ? `<button class="btn bad sm" data-act="rejected">رفض</button>` : ""}
      <button class="btn bad sm" data-act="delete">حذف نهائي</button>
    </div></div>`;
}
app.addEventListener("click", async e => {
  if (!onAdmin()) return;
  const it = e.target.closest(".item"); if (!it) return;
  const r = rows.find(x => x.id === it.dataset.id); if (!r) return;
  if (e.target.closest("[data-view]")) {
    const url = pubUrl(r.file_path);
    $("#vTitle").textContent = r.title; $("#vMeta").textContent = ""; $("#vDesc").textContent = r.description || "";
    $("#vMedia").innerHTML = r.kind === "video" ? `<video src="${url}" controls autoplay></video>` : `<img src="${url}" alt="">`;
    return $("#viewModal").classList.add("open");
  }
  const b = e.target.closest("[data-act]"); if (!b) return;
  const act = b.dataset.act; b.disabled = true;
  if (act === "delete") {
    if (!confirm(`حذف «${r.title}» نهائيًا مع ملفها؟ لا يمكن التراجع.`)) { b.disabled = false; return; }
    await sb.storage.from(C.bucket).remove([r.file_path]);
    const { error } = await sb.from("submissions").delete().eq("id", r.id);
    if (error) { b.disabled = false; return toast("تعذّر الحذف"); }
    rows = rows.filter(x => x.id !== r.id); toast("تم الحذف");
  } else {
    const { error } = await sb.from("submissions").update({ status: act, reviewed_at: new Date().toISOString() }).eq("id", r.id);
    if (error) { b.disabled = false; return toast("تعذّر الحفظ"); }
    r.status = act; toast(act === "approved" ? "نُشرت في المعرض" : act === "rejected" ? "تم الرفض" : "أُخفيت من المعرض");
    if (window.reloadGallery) window.reloadGallery();
  }
  render();
});
function csv(){
  const head = ["التاريخ","اسم الطالبة","الصف","المادة","النوع","العنوان","الوصف","ولي الأمر","الحالة","رابط الملف"];
  const q = v => `"${String(v ?? "").replace(/"/g,'""')}"`;
  const lines = rows.map(r => [new Date(r.created_at).toLocaleString("ar-SA"), r.student_name, r.grade, sName(r.subject), r.kind==="video"?"فيديو":"صورة", r.title, r.description, r.guardian_name, ST[r.status], pubUrl(r.file_path)].map(q).join(","));
  const blob = new Blob(["\ufeff" + [head.map(q).join(","), ...lines].join("\n")], { type: "text/csv;charset=utf-8" });
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "مشاركات-رحلة-الإبداع.csv"; a.click();
}
sb.auth.onAuthStateChange(ev => { if (ev === "PASSWORD_RECOVERY") {
  const np = prompt("اكتبي كلمة المرور الجديدة (٦ أحرف على الأقل)");
  if (np) sb.auth.updateUser({ password: np }).then(({error}) => toast(error ? "تعذّر التغيير" : "تم تغيير كلمة المرور"));
}});
window.adminRoute = start;
})();

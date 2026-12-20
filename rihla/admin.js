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
  if (f.q) { const q = f.q.toLowerCase(); list = list.filter(r => [r.student_name, r.title, r.grade].join(" ").toLowerCase().includes(q)); }
  app.innerHTML = `
  <div class="subhead" style="margin-bottom:0">
    <div><div style="color:var(--mut);font-weight:700">لوحة المعلمة</div><h1>متابعة المشاركات</h1></div>
    <div class="actions"><button class="btn pri sm" id="repBtn">تقرير / طباعة</button><button class="btn ghost sm" id="csvBtn">تصدير Excel</button><button class="btn ghost sm" id="outBtn">تسجيل الخروج</button></div>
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
  $("#repBtn").onclick = report;
}
function item(r){
  const url = pubUrl(r.file_path);
  const th = r.kind === "video" ? `<video src="${url}#t=0.5" muted preload="metadata"></video>` : `<img src="${url}" loading="lazy" alt="">`;
  return `<div class="item" data-id="${r.id}">
    <div class="th" data-view>${th}</div>
    <div>
      <h4>${esc(r.title)} <span class="st ${r.status}">${ST[r.status]}</span></h4>
      <div class="meta">${esc(r.student_name)}${r.grade ? " · الصف " + esc(r.grade) : ""} · ${sName(r.subject)} · ${r.kind === "video" ? "فيديو" : "صورة"}</div>
      <div class="meta">موافقة ولي الأمر/المعلمة ✓ · ${fmt(r.created_at)}</div>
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
async function report(){
  const w = window.open("", "_blank");
  if (!w) return toast("اسمحي بفتح النوافذ المنبثقة لطباعة التقرير");
  w.document.write('<p style="font-family:sans-serif;text-align:center;margin-top:40px">جاري تجهيز التقرير…</p>');
  const base = location.href.split("#")[0].replace(/index\.html.*$/,"").replace(/\?.*$/,"");
  let qr = ""; try { qr = await (await fetch(base + "qr.svg")).text(); } catch(_) {}
  const n = x => ar(x);
  const c = k => rows.filter(r => r.status === k).length;
  const imgs = rows.filter(r => r.kind === "image").length, vids = rows.length - imgs;
  const studentsN = new Set(rows.map(r => r.student_name.trim())).size;
  const hij = o => { try { return new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura", o).format(new Date()); } catch(_) { return ""; } };
  const year = hij({year:"numeric"}).replace(/[^\u0660-\u0669\d]/g,"");
  const today = hij({day:"numeric", month:"long", year:"numeric"});
  const stamp = new Date().toLocaleString("ar-SA",{dateStyle:"short",timeStyle:"short"});
  const dates = rows.map(r => new Date(r.created_at)).sort((x,y)=>x-y);
  const fmtH = d => { try { return new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura",{day:"numeric",month:"long",year:"numeric"}).format(d); } catch(_) { return d.toLocaleDateString("ar-SA"); } };
  const period = dates.length ? (fmtH(dates[0]) === fmtH(dates[dates.length-1]) ? fmtH(dates[0]) : `من ${fmtH(dates[0])} إلى ${fmtH(dates[dates.length-1])}`) : today;
  const max = Math.max(1, ...SUBJ.map(s => rows.filter(r => r.subject === s.id).length));
  const bars = SUBJ.map(s => { const k = rows.filter(r => r.subject === s.id).length;
    return `<div class="bar"><span>${s.name}</span><i><em style="width:${k/max*100}%"></em></i><b>${n(k)}</b></div>`; }).join("");
  const grades = {}; rows.forEach(r => { const g = r.grade || "غير محدد"; grades[g] = (grades[g]||0) + 1; });
  const gmax = Math.max(1, ...Object.values(grades));
  const gbars = Object.entries(grades).map(([g,k]) => `<div class="bar"><span>${g === "غير محدد" ? g : "الصف " + g}</span><i><em style="width:${k/gmax*100}%"></em></i><b>${n(k)}</b></div>`).join("");
  const ok = rows.filter(r => r.status === "approved");
  const pool = ok.length ? ok : rows;
  const samples = pool.filter(r => r.description).slice(0,6).map(r => `<div class="q"><b>${esc(r.title)}</b><small>${esc(r.student_name)} · ${sName(r.subject)}</small><p>${esc(r.description)}</p></div>`).join("");
  const proofs = pool.filter(r => r.kind === "image").slice(0,6).map(r => `<figure><img src="${pubUrl(r.file_path)}" alt=""><figcaption>${esc(r.title)} — ${esc(r.student_name)}</figcaption></figure>`).join("");
  const head = sub => `<div class="hd"><div class="qr">${qr}</div><div class="tt"><small>المدرسة الابتدائية السابعة</small><h1>تقرير تفعيل منصة «رحلة الإبداع الرقمي»</h1><small>${sub}</small></div><img src="${base}logo.png?v=10" alt="شعار وزارة التعليم"></div>`;
  const sec = t => `<div class="sh"><span>${t}</span></div>`;
  w.document.open();
  w.document.write(`<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>تقرير تفعيل منصة رحلة الإبداع الرقمي</title>
<link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@500;700;800;900&display=swap" rel="stylesheet">
<style>
@page{size:A4;margin:12mm 12mm 16mm}
*{box-sizing:border-box}body{font-family:Tajawal,sans-serif;color:#0b1f4d;margin:0;font-size:13px;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{max-width:186mm;margin:auto}
.p2{page-break-before:always}
.hd{display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid #0b2a7a;padding-bottom:8px;margin-bottom:12px}
.hd .qr{width:62px;height:62px}.hd .qr svg{width:100%;height:100%}
.hd img{height:56px}
.tt{text-align:center}.tt h1{margin:2px 0;font-size:21px;font-weight:900;color:#0b2a7a}.tt small{color:#4a5b85;font-weight:700}
.sh{text-align:right;margin:14px 0 0}.sh span{display:inline-block;background:#0b2a7a;color:#fff;font-weight:800;padding:4px 16px;border-radius:10px 10px 0 0;font-size:13px}
.bx{border:1.5px solid #0b2a7a;border-radius:10px 0 10px 10px;border-top-width:3px;padding:10px 14px}
table.info{width:100%;border-collapse:collapse}
table.info td{border:1px solid #cfd8ea;padding:7px 9px;vertical-align:top}
table.info td.l{background:#f6edd3;font-weight:800;width:17%;color:#5a3d06}
ul{margin:0;padding-right:18px;line-height:2}
.k{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:10px}
.k div{background:#f6edd3;border:1px solid #e9d7a4;border-radius:10px;text-align:center;padding:8px}.k b{display:block;font-size:22px;color:#0b2a7a}.k span{font-size:11.5px;font-weight:700;color:#5a3d06}
.bar{display:grid;grid-template-columns:125px 1fr 34px;gap:10px;align-items:center;margin:5px 0;font-weight:700}
.bar i{height:10px;border-radius:99px;background:#efe6cf;overflow:hidden;display:block}.bar em{display:block;height:100%;background:#0b2a7a;border-radius:99px}
.bar b{text-align:left}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.cols h4{margin:0 0 4px;font-size:13px;color:#5a3d06}
.note{color:#64748b;font-size:11px;margin-top:6px}
.qs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.q{border:1px solid #cfd8ea;border-top:3px solid #c99a2e;border-radius:8px;padding:8px;page-break-inside:avoid}.q b{display:block}.q small{color:#64748b;font-weight:700}.q p{margin:4px 0 0;line-height:1.7}
.ph{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
figure{margin:0;page-break-inside:avoid}figure img{width:100%;height:120px;object-fit:cover;border-radius:8px;border:1px solid #cfd8ea}figcaption{font-size:11px;text-align:center;color:#4a5b85;font-weight:700}
.sig{display:flex;justify-content:space-around;margin-top:26px;text-align:center;font-weight:800;page-break-inside:avoid}.sig small{display:block;color:#4a5b85}.sig .ln{margin-top:28px;border-top:1.5px dashed #94a3b8;width:170px}
.ft{position:fixed;bottom:0;left:0;right:0;display:flex;justify-content:space-between;font-size:10px;color:#64748b;border-top:1px solid #cfd8ea;padding-top:3px}
.noprint{position:fixed;top:10px;left:10px;font:800 15px Tajawal;padding:8px 18px;border-radius:10px;border:0;background:#0b2a7a;color:#fff;cursor:pointer;z-index:9}
@media screen{body{background:#e9eef7}.page{background:#fff;padding:14mm;margin:16px auto;box-shadow:0 6px 24px rgba(0,0,0,.12);max-width:210mm}.ft{position:static;max-width:186mm;margin:0 auto 20px}}
@media print{.noprint{display:none}}
</style></head><body>
<button class="noprint" onclick="print()">طباعة / حفظ PDF</button>
<div class="page">
${head("العام الدراسي " + year + "هـ")}
${sec("بيانات المبادرة")}<div class="bx"><table class="info">
<tr><td class="l">اسم المبادرة</td><td>رحلة الإبداع الرقمي — معرض أعمال الطالبات الرقمي</td><td class="l">المدرسة</td><td>المدرسة الابتدائية السابعة</td></tr>
<tr><td class="l">المعلمة المنفذة</td><td>أ. نوره الدعجاني</td><td class="l">مديرة المدرسة</td><td>أ. هند الروقي</td></tr>
<tr><td class="l">فترة التنفيذ</td><td>${period}</td><td class="l">مكان التنفيذ</td><td>المدرسة والمنصة الإلكترونية</td></tr>
<tr><td class="l">الفئة المستهدفة</td><td>طالبات المرحلة الابتدائية</td><td class="l">عدد المشاركات</td><td>${n(rows.length)} مشاركة من ${n(studentsN)} طالبة</td></tr>
</table></div>
${sec("الأهداف")}<div class="bx"><ul>
<li>تنمية مهارات الإبداع الرقمي لدى الطالبات وتوظيف التقنية في التعلم.</li>
<li>إبراز أعمال الطالبات في جميع المواد الدراسية ومشاركتها مع زميلاتهن.</li>
<li>تعزيز ثقة الطالبة بنفسها وتحفيزها على الإنتاج والابتكار.</li>
<li>إشراك الأسرة في دعم إبداع بناتها عبر موافقة ولي الأمر على النشر.</li>
<li>توفير بيئة رقمية آمنة تحفظ خصوصية الطالبات تحت إشراف المدرسة.</li>
</ul></div>
${sec("وصف المبادرة وآلية التنفيذ")}<div class="bx">
<p style="margin:0 0 6px;line-height:1.9">أُطلقت منصة «رحلة الإبداع الرقمي» الإلكترونية لتكون معرضًا رقميًا لأعمال الطالبات في سبع مواد دراسية. ترفع الطالبة صورة أو فيديو لعملها مع عنوان ووصف مختصر، بعد تأكيد موافقة ولي الأمر، ولا تُنشر أي مشاركة إلا بعد مراجعة المعلمة واعتمادها.</p>
<ul><li>نشر الباركود والملصق التعريفي في المدرسة وقنوات التواصل مع أولياء الأمور.</li><li>تخصيص وقت في الحصص لتوجيه الطالبات إلى المشاركة من الأجهزة.</li><li>مراجعة المشاركات يوميًا عبر لوحة المعلمة ونشر المناسب منها.</li></ul></div>
${sec("النتائج بالأرقام")}<div class="bx">
<div class="k"><div><b>${n(rows.length)}</b><span>إجمالي المشاركات</span></div><div><b>${n(c("approved"))}</b><span>منشورة في المعرض</span></div><div><b>${n(imgs)}</b><span>صورة</span></div><div><b>${n(vids)}</b><span>فيديو</span></div></div>
<div class="cols"><div><h4>المشاركات حسب المادة</h4>${bars}</div><div><h4>المشاركات حسب الصف</h4>${gbars || "<p>—</p>"}<h4 style="margin-top:10px">حالة المشاركات</h4>
<div class="bar"><span>منشورة</span><i><em style="width:${rows.length?c("approved")/rows.length*100:0}%"></em></i><b>${n(c("approved"))}</b></div>
<div class="bar"><span>بانتظار المراجعة</span><i><em style="width:${rows.length?c("pending")/rows.length*100:0}%"></em></i><b>${n(c("pending"))}</b></div>
<div class="bar"><span>غير منشورة</span><i><em style="width:${rows.length?c("rejected")/rows.length*100:0}%"></em></i><b>${n(c("rejected"))}</b></div></div></div>
<div class="note">الأرقام محدّثة حتى: ${stamp}</div></div>
</div>
<div class="page p2">
${head("الشواهد والتوصيات")}
${sec("نماذج من مشاركات الطالبات")}<div class="bx">${samples ? `<div class="qs">${samples}</div>` : "<p>لا توجد نماذج بعد.</p>"}</div>
${sec("الشواهد")}<div class="bx">${proofs ? `<div class="ph">${proofs}</div>` : "<p>لا توجد صور منشورة بعد.</p>"}</div>
${sec("التوصيات")}<div class="bx"><ul>
<li>الاستمرار في تفعيل المنصة طوال العام الدراسي وتخصيص مسابقة شهرية لأفضل عمل رقمي.</li>
<li>تشجيع المواد ذات المشاركة الأقل على تكليف الطالبات بمهام رقمية قابلة للنشر.</li>
<li>تكريم الطالبات الأكثر مشاركة وإبداعًا في الإذاعة المدرسية.</li>
<li>مشاركة رابط المعرض مع أولياء الأمور لتعزيز التواصل بين المدرسة والأسرة.</li>
</ul></div>
<div class="sig"><div><small>المعلمة المنفذة</small>نوره الدعجاني<div class="ln"></div></div><div><small>مديرة المدرسة</small>هند الروقي<div class="ln"></div></div></div>
</div>
<div class="ft"><span>منصة رحلة الإبداع الرقمي: ${base}</span><span>تاريخ التقرير: ${today}</span></div>
<script>window.onload=()=>setTimeout(()=>print(),900)<\/script></body></html>`);
  w.document.close();
}
function csv(){
  const head = ["التاريخ","اسم الطالبة","الصف","المادة","النوع","العنوان","الوصف","موافقة ولي الأمر","الحالة","رابط الملف"];
  const q = v => `"${String(v ?? "").replace(/"/g,'""')}"`;
  const lines = rows.map(r => [new Date(r.created_at).toLocaleString("ar-SA"), r.student_name, r.grade, sName(r.subject), r.kind==="video"?"فيديو":"صورة", r.title, r.description, r.guardian_consent ? "نعم" : "لا", ST[r.status], pubUrl(r.file_path)].map(q).join(","));
  const blob = new Blob(["\ufeff" + [head.map(q).join(","), ...lines].join("\n")], { type: "text/csv;charset=utf-8" });
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "مشاركات-رحلة-الإبداع.csv"; a.click();
}
sb.auth.onAuthStateChange(ev => { if (ev === "PASSWORD_RECOVERY") {
  const np = prompt("اكتبي كلمة المرور الجديدة (٦ أحرف على الأقل)");
  if (np) sb.auth.updateUser({ password: np }).then(({error}) => toast(error ? "تعذّر التغيير" : "تم تغيير كلمة المرور"));
}});
window.adminRoute = start;
})();

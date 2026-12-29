/* رسم النشرات والملف والاستبيان على صفحات A4 وتجميعها في PDF */
window.HAQPDF=(()=>{
const W=1240,H=1754,M=80,F='"Baloo Bhaijaan 2",Tahoma,sans-serif',B='"IBM Plex Sans Arabic",Tahoma,sans-serif';
const n=x=>Number(x).toLocaleString('ar-SA',{maximumFractionDigits:0});
const img=async s=>{const m=new Image;m.src=s.startsWith('<svg')?'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s):s;await m.decode();return m};
async function make(info,list){
  await Promise.all(['700 40px '+F,'500 40px '+F,'400 20px '+B,'600 20px '+B].map(f=>document.fonts.load(f,'حقوق'))).catch(()=>{});
  let logo=null;try{logo=await img(info.logo||'logo.png')}catch(_){}
  const parts=[];let pno=0;
  for(const draw of list){
    const c=document.createElement('canvas');c.width=W*1.25;c.height=H*1.25;const x=c.getContext('2d');x.scale(1.25,1.25);x.direction='rtl';x.fillStyle='#fff';x.fillRect(0,0,W,H);pno++;
    const k={x,W,H,M,n,img,logo,info,pno,
      txt(t,X,Y,sz=30,col='#12333f',al='right',f=B,w=400){x.font=`${w} ${sz}px ${f}`;x.fillStyle=col;x.textAlign=al;x.fillText(t,X,Y)},
      wrap(t,w,sz,f=B,wt=400){x.font=`${wt} ${sz}px ${f}`;const o=[];let l='';for(const p of String(t).split(/\s+/)){const q=l?l+' '+p:p;if(l&&x.measureText(q).width>w){o.push(l);l=p}else l=q}o.push(l);return o},
      para(t,X,Y,w,sz,lh,col,al='right',f=B,wt=400){for(const l of k.wrap(t,w,sz,f,wt)){k.txt(l,X,Y,sz,col,al,f,wt);Y+=lh}return Y},
      box(X,Y,w,h,r,col,line){x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath();if(col){x.fillStyle=col;x.fill()}if(line){x.strokeStyle=line;x.lineWidth=3;x.stroke()}},
      async art(s,X,Y,w,h,r=30){const m=await img(s);x.save();k.box(X,Y,w,h,r);x.clip();const z=Math.max(w/m.width,h/m.height);x.drawImage(m,X+(w-m.width*z)/2,Y+(h-m.height*z)/2,m.width*z,m.height*z);x.restore()},
      top(){if(logo){const z=Math.min(130/logo.width,120/logo.height);x.drawImage(logo,W-M-logo.width*z,44,logo.width*z,logo.height*z)}k.txt(info.school,W-M-150,92,28,'#12333f','right',B,600);k.txt('ملف حقوق المتعلمات',W-M-150,130,24,'#4a6670')},
      foot(){x.fillStyle='#d5e3e2';x.fillRect(M,H-104,W-2*M,2);k.txt('الموجهة الطلابية: '+info.name,W-M,H-60,24,'#12333f','right',B,600);k.txt('مديرة المدرسة: '+info.principal,M,H-60,24,'#12333f','left',B,600)}};
    await draw(k);
    const b=await new Promise((ok,no)=>c.toBlob(v=>v?ok(v):no(Error('blob')),'image/jpeg',.9));parts.push({b:new Uint8Array(await b.arrayBuffer()),w:c.width,h:c.height});c.width=c.height=0;
  }
  const enc=new TextEncoder,out=[],off=[];let len=0;const add=d=>{const b=typeof d==='string'?enc.encode(d):d;out.push(b);len+=b.length},obj=(k,d)=>{off[k]=len;add(k+' 0 obj\n'+d)};
  add('%PDF-1.4\n');obj(1,'<</Type/Catalog/Pages 2 0 R>>\nendobj\n');obj(2,`<</Type/Pages/Count ${parts.length}/Kids[${parts.map((_,j)=>3+j*3+' 0 R').join(' ')}]>>\nendobj\n`);
  parts.forEach((p,j)=>{const a=3+j*3,s='q 595 0 0 842 0 0 cm /I Do Q';obj(a,`<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</XObject<</I ${a+2} 0 R>>>>/Contents ${a+1} 0 R>>\nendobj\n`);obj(a+1,`<</Length ${s.length}>>stream\n${s}\nendstream\nendobj\n`);obj(a+2,`<</Type/XObject/Subtype/Image/Width ${p.w}/Height ${p.h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${p.b.length}>>stream\n`);add(p.b);add('\nendstream\nendobj\n')});
  const xr=len,N=off.length;add(`xref\n0 ${N}\n0000000000 65535 f \n`+off.slice(1).map(o=>String(o).padStart(10,'0')+' 00000 n \n').join('')+`trailer<</Size ${N}/Root 1 0 R>>\nstartxref\n${xr}\n%%EOF`);
  return new Blob(out,{type:'application/pdf'});
}
const H_=window.HAQ;
/* نشرة حق واحد */
const flyer=i=>async k=>{const r=H_.R[i],{x}=k;x.fillStyle=r.l;x.fillRect(0,0,W,H);k.box(36,36,W-72,H-72,40,'#fff');k.top();
  let y=258;const tl=k.wrap(r.t,W-2*M,66,F,700);tl.forEach(l=>{k.txt(l,W/2,y,66,r.c,'center',F,700);y+=78});y-=34;
  await k.art(H_.art(i),M+40,y,W-2*M-80,560);y+=640;
  r.p.forEach((p,j)=>{k.box(W-M-58,y-40,54,54,27,r.c);k.txt(n(j+1),W-M-31,y-3,30,'#fff','center',F,700);k.txt(p,W-M-80,y-2,37,'#12333f','right',B,500);y+=76});
  y+=6;const wl=k.wrap(r.w,W-2*M-300,36,B,600),bh=Math.max(100,wl.length*50+50);k.box(M,y-30,W-2*M-230,bh,26,r.l);k.txt('واجبي:',W-M-262,y+32,38,r.c,'right',F,700);wl.forEach((l,j)=>k.txt(l,W-M-390,y+32+j*50,34,'#12333f','right',B,600));
  x.drawImage(await k.img(H_.qr(i+1)),W-M-200,y-34,200,200);k.txt('امسحي وشاهدي العرض',W-M-100,y+190,20,'#4a6670','center');k.txt('المستند: '+r.a+' من نظام التعليم العام',M,y+bh+16,22,'#4a6670','left');k.foot()};
const page=(title,fn,c='#0b8f8c')=>async k=>{k.x.fillStyle='#eef8f6';k.x.fillRect(0,0,W,H);k.box(36,36,W-72,H-72,40,'#fff');k.top();k.txt(title,W/2,262,58,c,'center',F,700);await fn(k,340);k.foot();k.txt(n(k.pno),W/2,H-60,22,'#4a6670','center')};
const coverP=async k=>{const{x}=k,g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#e9f8f6');g.addColorStop(1,'#bfe6e2');x.fillStyle=g;x.fillRect(0,0,W,H);k.box(60,60,W-120,H-120,50,null,'#0b8f8c');
  if(k.logo){const z=Math.min(330/k.logo.width,300/k.logo.height);x.drawImage(k.logo,(W-k.logo.width*z)/2,110,k.logo.width*z,k.logo.height*z)}
  k.txt(k.info.school,W/2,478,36,'#12333f','center',B,600);k.txt('ملف حقوق المتعلمات',W/2,612,96,'#0b7a78','center',F,700);k.txt('المرحلة الابتدائية',W/2,676,38,'#a8650a','center',F,500);
  const m=await k.img(H_.cover());x.drawImage(m,110,730,W-220,(W-220)*380/600);k.box(230,1430,W-460,190,34,'#fff');k.txt('الموجهة الطلابية: '+k.info.name,W/2,1502,36,'#12333f','center',B,600);k.txt('مديرة المدرسة: '+k.info.principal,W/2,1566,36,'#12333f','center',B,600)};
const bullets=(k,y,l,c)=>{l.forEach((t,j)=>{k.box(W-M-54,y-36,48,48,24,c||'#0b8f8c');k.txt(n(j+1),W-M-30,y-3,27,'#fff','center',F,700);y=k.para(t,W-M-76,y,W-2*M-90,31,46,'#12333f')+22});return y};
const intro=page('المقدمة',async(k,y)=>{for(const t of ['الحمد لله رب العالمين، والصلاة والسلام على نبينا محمد وعلى آله وصحبه أجمعين.','عندما تعرف الطالبة حقها تشعر بالأمان، وعندما تعرف واجبها تحترم حق غيرها. لهذا أُعد هذا الملف ليقدم لطالبات المرحلة الابتدائية أحد عشر حقًا بلغة قريبة منهن، ومع كل حق واجب يقابله وموقف يتدربن عليه.','يستند الملف إلى '+H_.LAW+'، المنشور في جريدة أم القرى.'])y=k.para(t,W-M,y,W-2*M,32,54,'#12333f')+22;
  y+=20;k.txt('الأهداف',W-M,y,46,'#0b7a78','right',F,700);y+=72;y=bullets(k,y,['أن تذكر الطالبة حقوقها داخل المدرسة بعبارات بسيطة.','أن تربط كل حق بالواجب الذي يقابله.','أن تعرف إلى من تلجأ إذا احتاجت إلى المساعدة.','أن تتصرف تصرفًا صحيحًا في مواقف من حياتها المدرسية.']);await k.art(H_.art(0),250,y+10,W-500,440)});
const plan=done=>page('الفهرس وخطة التنفيذ',async(k,y)=>{const C=[['م',70],['الحق',560],['المستند',250],['تاريخ التنفيذ',200]];const row=(v,Y,h,bg,col,w)=>{k.x.fillStyle=bg;k.x.fillRect(M,Y,W-2*M,h);let X=W-M-16;v.forEach((t,j)=>{k.txt(t,X,Y+h/2+10,26,col,'right',B,w);X-=C[j][1]})};row(C.map(c=>c[0]),y-20,66,'#15445a','#fff',600);y+=46;H_.R.forEach((r,i)=>{row([n(i+1),r.t,r.a,done[i+1]||'................'],y,72,i%2?'#f1faf8':'#fff','#12333f',400);y+=72});y+=70;k.txt('أدوات كل حق',W-M,y,42,'#0b7a78','right',F,700);y+=66;bullets(k,y,['عرض تفاعلي قصير يُشغَّل على شاشة الفصل.','موقف «ماذا تفعلين؟» للنقاش والتدريب.','نشرة A4 تُعلَّق أو توزَّع، وعليها باركود العرض.'])});
const codes=page('باركودات العروض',async(k,y)=>{for(let i=0;i<12;i++){const X=W-M-250-(i%4)*277,Y=y+Math.floor(i/4)*390,r=H_.R[i-1];k.box(X-6,Y-20,262,370,24,r?r.l:'#e9f6f3');k.x.drawImage(await k.img(H_.qr(i)),X+15,Y,220,220);k.wrap(r?r.t:'كل الحقوق',240,23,B,600).forEach((l,j)=>k.txt(l,X+125,Y+258+j*31,23,r?r.c:'#0b7a78','center',B,600))}});
const form=page('استبيان: أعرف حقوقي',async(k,y)=>{k.txt('التطبيق:   ☐ قبلي    ☐ بعدي',W-M,y,30,'#12333f');k.txt('الصف: ....................',M,y,30,'#12333f','left');y+=50;k.txt('عزيزتي الطالبة، ضعي علامة ✓ في المربع الذي يناسبك.',W-M,y,27,'#4a6670');y+=40;
  const col=[M+290,M+175,M+60];k.x.fillStyle='#7a4fc0';k.x.fillRect(M,y,W-2*M,64);k.txt('العبارة',W-M-90,y+42,28,'#fff','right',B,600);['نعم','أحيانًا','لا'].forEach((t,j)=>k.txt(t,col[j],y+42,27,'#fff','center',B,600));y+=64;
  H_.R.forEach((r,i)=>{k.x.fillStyle=i%2?'#f6f2fd':'#fff';k.x.fillRect(M,y,W-2*M,86);k.txt(n(i+1),W-M-24,y+53,28,'#7a4fc0','right',F,700);k.txt(r.s,W-M-90,y+53,27,'#12333f');col.forEach(X=>k.box(X-19,y+24,38,38,8,'#fff','#7a4fc0'));y+=86});k.txt('شكرًا لك، رأيك يهمنا',W/2,y+80,34,'#7a4fc0','center',F,700)},'#7a4fc0');
const impact=sv=>page('قياس الأثر',async(k,y)=>{const{x}=k,P=sv.pre,Q=sv.post;y=k.para('يُطبَّق الاستبيان نفسه قبل تنفيذ البرنامج وبعده. تُحسب «نعم» بدرجتين و«أحيانًا» بدرجة و«لا» بصفر، ثم تُقسم الدرجات على أعلى مجموع ممكن.',W-M,y,W-2*M,28,46,'#12333f')+30;
  const bx=(X,l,v,s,c)=>{k.box(X,y,346,170,28,'#f1faf8');k.txt(v,X+173,y+84,64,c,'center',F,700);k.txt(l,X+173,y+128,27,'#12333f','center',B,600);k.txt(s,X+173,y+158,20,'#4a6670','center')};bx(W-M-346,'قبل البرنامج',P?n(P.all)+'٪':'—',P?'عدد الطالبات: '+n(P.n):'لم يُدخل','#a8650a');bx(W-M-713,'بعد البرنامج',Q?n(Q.all)+'٪':'—',Q?'عدد الطالبات: '+n(Q.n):'لم يُدخل','#0b8f8c');bx(M,'الفرق',P&&Q?(Q.all>=P.all?'+':'-')+n(Math.abs(Q.all-P.all)):'—','نقطة مئوية','#7a4fc0');y+=230;
  H_.R.forEach((r,i)=>{k.wrap(r.s,400,23).slice(0,2).forEach((l,j)=>k.txt(l,W-M,y+22+j*30,23));[[P,'#e0a03a',0],[Q,'#0da9a6',28]].forEach(([d,c,o])=>{k.box(M+80,y+o,560,22,11,'#e6efee');if(d&&d.v[i]>0)k.box(M+80+560*(1-d.v[i]/100),y+o,Math.max(22,5.6*d.v[i]),22,11,c);k.txt(d?n(d.v[i])+'٪':'—',M,y+o+19,20,'#12333f','left',B,600)});y+=74});
  k.box(W-M-26,y+14,24,24,6,'#e0a03a');k.txt('قبلي',W-M-36,y+34,24);k.box(W-M-146,y+14,24,24,6,'#0da9a6');k.txt('بعدي',W-M-156,y+34,24)});
return{make,flyer,flyers:()=>H_.R.map((_,i)=>flyer(i)),form:()=>[form],all:(done,sv)=>[coverP,intro,plan(done),...H_.R.map((_,i)=>flyer(i)),codes,form,impact(sv)]};
})();

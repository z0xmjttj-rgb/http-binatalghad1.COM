// main.js: الكود الرئيسي لموقع مدرسة بناة الغد (نفس الكود المدمج داخل index.html)

const GR=['الأول','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن','التاسع','العاشر','الحادي عشر','الثاني عشر'];
const CNT=[48,46,45,47,44,42,43,41,40,38,34,32],STAT=['منتظم','متفوق','يحتاج متابعة','مستجد'];
let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647,R=a=>a[Math.floor(rnd()*a.length)];
const E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const SV={home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10l-7-6z" fill="#fff" stroke="none"/><path d="M10 20v-5h4v5z" fill="#a65a3e" stroke="none"/>',users:'<circle cx="9" cy="8" r="3.6" fill="#fff"/><path d="M2 20c0-3.6 3.1-6 7-6s7 2.4 7 6z" fill="#fff"/><path d="M16 4.6a3.5 3.5 0 010 6.8M18 14.4c2.3.7 4 2.5 4 5.6"/>',teach:'<rect x="3" y="4" width="18" height="12" rx="2.5" fill="#fff"/><path d="M12 16v4M8 20h8"/><path d="M7 9h6" stroke="#a65a3e"/>',book:'<path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2z" fill="#fff"/><path d="M9 8h6" stroke="#a65a3e"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="3.5" fill="#fff"/><path d="M8 3v4M16 3v4"/><path d="M3 10h18" stroke="#a65a3e"/>',chk:'<rect x="3" y="3" width="18" height="18" rx="5" fill="#fff"/><path d="M8 12.5l3 3 5-6" stroke="#a65a3e" stroke-width="2.2"/>',out:'<path d="M9 4H5a2 2 0 00-2 2v12a2 2 0 002 2h4M16 8l4 4-4 4M20 12H9"/>',pct:'<circle cx="7" cy="7" r="2.8" fill="#fff"/><circle cx="17" cy="17" r="2.8" fill="#fff"/><path d="M5 19L19 5"/>',inv:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" fill="#fff"/><path d="M9 8h6M9 12h6" stroke="#a65a3e"/>',bot:'<rect x="4" y="7" width="16" height="12" rx="4" fill="#fff"/><path d="M12 7V4"/><path d="M9 13h.01M15 13h.01" stroke="#a65a3e" stroke-width="2.6"/><path d="M9.5 16.5h5" stroke="#a65a3e"/>'};
const LOGO=`<svg viewBox="0 0 250 64" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="شعار مدرسة بناة الغد الخاصة"><g transform="translate(192,4)"><circle cx="28" cy="25" r="12" fill="#e2a43b"/><path d="M3 34c8-4 17-4 25 2 8-6 17-6 25-2v15c-8-4-17-4-25 2-8-6-17-6-25-2z" fill="#a65a3e"/><path d="M28 36v14" stroke="#fff" stroke-width="2"/><path d="M30 27c0-8 6-12 13-12 0 8-5 12-13 12z" fill="#2e8b57"/></g><text x="184" y="31" text-anchor="end" font-family="IBM Plex Sans Arabic,sans-serif" font-size="25" font-weight="700" fill="#7d3f2a">بناة الغد</text><text x="184" y="52" text-anchor="end" font-family="IBM Plex Sans Arabic,sans-serif" font-size="12" font-weight="500" fill="#a65a3e">الخاصة · BINAAT AL-GHAD</text></svg>`;
const ic=n=>`<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${SV[n]}</svg>`;
const ico=n=>`<span class="ico">${ic(n)}</span>`;

/* ===== الأشخاص (توريث) ===== */
const CUR='دينار';const fm=n=>Number(n).toLocaleString('en-US')+' '+CUR;const sumInv=(l,t)=>l.filter(i=>i.type===t).reduce((a,i)=>a+i.total,0);
class Record{constructor(o){Object.assign(this,o)}}
class Invoice extends Record{get total(){return this.items.reduce((a,x)=>a+x[1]*x[2],0)}get paid(){return this.status==='مدفوعة'}}
class Person{constructor(o){Object.assign(this,o)}get role(){return''}}
class Student extends Person{get role(){return'طالب'}get gradeName(){return'الصف '+GR[this.grade]}}
class Teacher extends Person{get role(){return'معلم '+this.subject}}
/* ===== المستخدمون والصلاحيات ===== */
class User{constructor(n,r){this.name=n;this.label=r}can(a){return false}}
class Admin extends User{constructor(){super('مدير المدرسة','مدير')}can(){return true}}
class TeacherUser extends User{constructor(t){super(t.name,'أستاذ')}can(a){return a==='attendance'||a==='status'}}
/* ===== المستودع (البيانات + الحفظ) ===== */
class Repo{
constructor(){this.reset();this.load()}
reset(){const M=['محمد','أحمد','خالد','عمر','يوسف','علي','إبراهيم','حمزة','سامر','طارق','زيد','كريم'],F=['آية','سارة','ليان','رهف','مريم','نور','جنى','هديل','لانا','تالا','دانا','ريم'],L=['الخطيب','حداد','النجار','العبيد','سليمان','القاسم','المصري','الشريف','عيسى','ناصر','الحلبي','بكر'],D=['حي الياسمين','حي الزهور','حي النخيل','حي الأمل','حي الروضة','حي السلام'];
const ph=()=>'07'+Math.floor(1e7+rnd()*9e7);
this.students=[];let n=0;
CNT.forEach((c,g)=>{for(let i=0;i<c;i++){const m=rnd()<.5,f=R(M);this.students.push(new Student({id:1000+n++,name:`${R(m?M:F)} ${f} ${R(L)}`,gender:m?'ذكر':'أنثى',grade:g,section:i%2?'ب':'أ',birth:`${2026-6-g}-${1+Math.floor(rnd()*12)}-${1+Math.floor(rnd()*28)}`,parent:`${f} ${R(L)}`,phone:ph(),address:`${R(D)}، شارع ${1+Math.floor(rnd()*40)}، بناء ${1+Math.floor(rnd()*60)}`,status:R(STAT),avg:60+Math.floor(rnd()*40)}))}});
const T=[['أحمد الخطيب','الرياضيات',1,'بكالوريوس رياضيات، ماجستير طرق تدريس',12],['سناء ياسين','الرياضيات',1,'بكالوريوس رياضيات، دبلوم تربوي',8],['ليلى حداد','اللغة العربية',1,'بكالوريوس لغة عربية، ماجستير أدب',15],['محمود سليم','اللغة العربية',0,'بكالوريوس لغة عربية',6],['رنا عبيد','اللغة العربية',1,'بكالوريوس لغة عربية، دبلوم تربوي',9],['هدى كريم','اللغة الإنجليزية',1,'بكالوريوس لغة إنجليزية، شهادة CELTA',10],['جمال نصر','اللغة الإنجليزية',1,'بكالوريوس أدب إنجليزي',7],['خالد المصري','العلوم',1,'بكالوريوس كيمياء، ماجستير علوم',13],['دعاء فارس','العلوم',1,'بكالوريوس أحياء، دبلوم تربوي',5],['عمر شحادة','التاريخ',1,'بكالوريوس تاريخ، ماجستير دراسات حضارية',11],['مها قاسم','التربية الإسلامية',1,'بكالوريوس شريعة، دبلوم تربوي',14],['ياسر عيسى','الحاسوب',0,'بكالوريوس علوم حاسوب',6],['نور الدين','التربية الفنية',1,'بكالوريوس فنون جميلة',4]];
this.teachers=T.map((t,i)=>new Teacher({id:i+1,name:t[0],subject:t[1],present:t[2],qual:t[3],exp:t[4],birth:`${1975+Math.floor(rnd()*22)}-${1+Math.floor(rnd()*12)}-${1+Math.floor(rnd()*28)}`,phone:ph(),email:`teacher${i+1}@binaat-alghad.edu`,address:`${R(D)}، شارع ${1+Math.floor(rnd()*40)}`}));
this.subjects=[['الرياضيات',6,'منهاج الرياضيات الوطني','وحدة جديدة كل 3 أسابيع ثم اختبار قصير'],['اللغة العربية',6,'منهاج اللغة العربية الوطني','نص قرائي + قواعد + إنشاء أسبوعياً'],['اللغة الإنجليزية',5,'Cambridge Primary / Secondary','مهارات الاستماع والكتابة بالتناوب'],['العلوم',4,'منهاج العلوم مع مختبر شهري','تجربة مخبرية كل شهر'],['التاريخ',2,'التاريخ والجغرافيا','مشروع بحثي نهاية كل فصل'],['التربية الإسلامية',3,'منهاج التربية الإسلامية','حفظ وتفسير مع تقييم شفهي'],['الحاسوب',2,'البرمجة والمهارات الرقمية','نادي البرمجة الأربعاء 4 مساءً'],['التربية الفنية',1,'منهاج الفنون','معرض فني نهاية الفصل']].map(a=>({name:a[0],periods:a[1],cur:a[2],plan:a[3]}));
const W=[['الأحد',['الرياضيات','العربية','الإنجليزية','العلوم','التاريخ','الحاسوب']],['الاثنين',['العربية','الرياضيات','العلوم','الإنجليزية','الإسلامية','الفنية']],['الثلاثاء',['الإنجليزية','الرياضيات','العربية','الإسلامية','العلوم','التاريخ']],['الأربعاء',['العلوم','العربية','الرياضيات','الإنجليزية','الحاسوب','نشاط']],['الخميس',['الرياضيات','الإنجليزية','العربية','الإسلامية','الفنية','نشاط']],['الجمعة',null],['السبت',null]];
this.week=W.map(w=>({d:w[0],p:w[1]}));
this.invoices=[];{const now=new Date(),fee=g=>20+g*2,cnt=(a,b)=>this.students.filter(s=>s.grade>=a&&s.grade<=b).length;let n=1;
for(let k=6;k>=1;k--){const d=new Date(now.getFullYear(),now.getMonth()-k,1),ym=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');
const add=(type,cat,party,items,day)=>this.invoices.push(new Invoice({no:'INV-'+ym.replace('-','')+'-'+String(n++).padStart(3,'0'),date:ym+'-'+String(day).padStart(2,'0'),type,cat,party,status:'مدفوعة',items}));
add('إيراد','أقساط الطلاب','أولياء الأمور',[['أقساط المرحلة الابتدائية',cnt(0,5),fee(2)],['أقساط المرحلة الإعدادية',cnt(6,8),fee(7)],['أقساط المرحلة الثانوية',cnt(9,11),fee(10)]],5);
add('مصروف','رواتب','الهيئة التدريسية والإدارة',[['رواتب المعلمين',this.teachers.length,650],['رواتب الإداريين',5,500]],28);
add('مصروف','كهرباء ومياه','شركة المرافق',[['فاتورة الكهرباء',1,420+Math.floor(rnd()*120)],['فاتورة المياه',1,90+Math.floor(rnd()*40)]],12);
add('مصروف','الإنترنت والاتصالات','مزود الخدمة',[['اشتراك الإنترنت',1,60],['خطوط الهاتف',1,35]],8);
add('مصروف','النقل المدرسي','شركة النقل',[['حافلات مدرسية',4,260]],15);
add('مصروف','النظافة والصيانة','شركة الخدمات',[['خدمات النظافة',1,300],['صيانة دورية',1,150+Math.floor(rnd()*100)]],20);
add('مصروف','القرطاسية','مكتبة المدرسة',[['قرطاسية وأدوات',1,180+Math.floor(rnd()*80)]],10)}
this.invoices.filter(i=>i.cat==='كهرباء ومياه').slice(-1)[0].status='غير مدفوعة'}
this.holidays=['عطلة منتصف الفصل الأول: 5 أيام','عطلة نهاية الفصل الأول: أسبوعان','عيد الفطر: 4 أيام','عيد الأضحى: 5 أيام','العطلة الصيفية: من حزيران إلى آب'];this.att={}}
load(){try{const d=JSON.parse(localStorage.getItem('bng3'));if(d){this.students=d.students.map(o=>new Student(o));this.teachers=d.teachers.map(o=>new Teacher(o));['subjects','week','holidays','att'].forEach(k=>this[k]=d[k]);if(d.invoices)this.invoices=d.invoices.map(o=>new Invoice(o))}}catch(e){}}
save(){try{localStorage.setItem('bng3',JSON.stringify(this))}catch(e){}}
get present(){return this.teachers.filter(t=>t.present).length}}
const db=new Repo();
/* ===== النوافذ ===== */
class Modal{
static open(h){const m=document.getElementById('modal');m.innerHTML=`<div class="sheet">${h}</div>`;m.classList.add('on');m.onclick=e=>{if(e.target===m)Modal.close()}}
static close(){document.getElementById('modal').classList.remove('on')}
static form(title,fields,obj,done){
const row=f=>{const v=obj[f[0]];const o=f[2];return `<label for="f${f[0]}">${f[1]}</label>`+(o?`<select id="f${f[0]}">${o.map(x=>{const a=Array.isArray(x)?x:[x,x];return `<option value="${a[0]}"${String(a[0])===String(v)?' selected':''}>${a[1]}</option>`}).join('')}</select>`:`<input id="f${f[0]}" value="${E(v)}">`)};
Modal.open(`<h3>${title}</h3>${fields.map(row).join('')}<div style="display:flex;gap:10px;margin-top:20px"><button class="btn" id="ms" style="flex:1">حفظ</button><button class="btn g" id="mc">إلغاء</button></div>`);
document.getElementById('mc').onclick=Modal.close;
document.getElementById('ms').onclick=()=>{fields.forEach(f=>{let v=document.getElementById('f'+f[0]).value;if(typeof obj[f[0]]==='number')v=Number(v);obj[f[0]]=v});db.save();Modal.close();done()}}}
/* ===== الصفحات (تجريد + تعدد أشكال) ===== */
class Page{constructor(app){this.app=app}get title(){return''}get icon(){return''}render(){return''}bind(){}act(a){}ok(u){return true}}
class DashboardPage extends Page{
get title(){return'لوحة المعلومات'}get icon(){return'home'}
render(){const today=new Date().toISOString().slice(0,10),r=db.att[today]||{},v=Object.values(r),p=v.filter(x=>x==='p').length,rate=v.length?Math.round(p/v.length*100)+'%':'—';
const card=(i,n,l)=>`<div class="card st">${ico(i)}<div><b>${n}</b><span>${l}</span></div></div>`,mx=Math.max(...CNT);
return `<div class="grid">${card('users',db.students.length,'إجمالي الطلاب')}${card('teach',db.present+' / '+db.teachers.length,'المعلمون الموجودون اليوم')}${card('book',db.subjects.length,'المواد الدراسية')}${card('pct',rate,'نسبة حضور اليوم')}</div>
<div class="card"><b>الطلاب في كل صف</b><table>${CNT.map((c,g)=>`<tr><td style="width:110px">الصف ${GR[g]}</td><td style="width:50px">${db.students.filter(s=>s.grade===g).length}</td><td><div class="bar" style="width:${c/mx*100}%"></div></td></tr>`).join('')}</table></div>
<div class="g2"><div class="ph im1"><span>بيئة تعليمية حديثة</span></div><div class="ph im2"><span>إدارة المدرسة</span></div></div>`}}
class StudentsPage extends Page{
constructor(a){super(a);this.q='';this.g='all'}
get title(){return'الطلاب'}get icon(){return'users'}
list(){const q=this.q.trim(),a=db.students.filter(s=>(this.g==='all'||s.grade==this.g)&&(!q||s.name.includes(q)||String(s.id)===q)),sh=a.slice(0,60);
return `<div style="margin-bottom:8px;color:#6b5d52">النتائج: ${a.length}${a.length>60?' (عرض أول 60، استخدم البحث)':''}</div><table><tr><th>الرقم</th><th>الاسم</th><th>الصف</th><th>الحالة</th><th>المعدل</th></tr>${sh.map(s=>`<tr><td>${s.id}</td><td><button class="lk" data-a="s:${s.id}">${E(s.name)}</button></td><td>${GR[s.grade]} / ${s.section}</td><td><span class="tag">${E(s.status)}</span></td><td>${s.avg}</td></tr>`).join('')}</table>`}
render(){return `<div class="card"><b>إجمالي الطلاب: ${db.students.length}</b><div>${CNT.map((c,g)=>`<span class="chip">${GR[g]}: ${db.students.filter(s=>s.grade===g).length}</span>`).join('')}</div></div>
<div class="card"><div class="tb"><input id="sq" placeholder="ابحث باسم الطالب أو رقمه" value="${E(this.q)}"><select id="sg"><option value="all">كل الصفوف</option>${GR.map((n,i)=>`<option value="${i}"${this.g==i?' selected':''}>الصف ${n}</option>`).join('')}</select></div><div id="sl">${this.list()}</div></div>`}
bind(){const l=()=>document.getElementById('sl').innerHTML=this.list();document.getElementById('sq').oninput=e=>{this.q=e.target.value;l()};document.getElementById('sg').onchange=e=>{this.g=e.target.value;l()}}
act(a){const [t,id]=a.split(':');if(t==='s')this.show(id)}
show(id){const s=db.students.find(x=>x.id==id),u=this.app.user,ed=u.can('edit')||u.can('status');
Modal.open(`<h3>${E(s.name)}</h3><span class="tag">${E(s.status)}</span><div class="kv"><i>رقم الطالب</i><span>${s.id}</span><i>الصف</i><span>${s.gradeName} - شعبة ${s.section}</span><i>الجنس</i><span>${s.gender}</span><i>تاريخ الميلاد</i><span>${s.birth}</span><i>ولي الأمر</i><span>${E(s.parent)}</span><i>هاتف ولي الأمر</i><span>${s.phone}</span><i>العنوان</i><span>${E(s.address)}</span><i>الحالة الدراسية</i><span>${E(s.status)}</span><i>المعدل</i><span>${s.avg}%</span></div><div style="display:flex;gap:10px">${ed?'<button class="btn" id="eb">تعديل</button>':''}<button class="btn g" id="cb">إغلاق</button></div>`);
document.getElementById('cb').onclick=Modal.close;if(ed)document.getElementById('eb').onclick=()=>{const f=u.can('edit')?[['name','الاسم'],['section','الشعبة',['أ','ب']],['birth','تاريخ الميلاد'],['parent','ولي الأمر'],['phone','الهاتف'],['address','العنوان'],['status','الحالة الدراسية',STAT],['avg','المعدل']]:[['status','الحالة الدراسية',STAT],['avg','المعدل']];Modal.form('تعديل بيانات الطالب',f,s,()=>this.app.show(this.app.i))}}}
class TeachersPage extends Page{
get title(){return'المعلمون'}get icon(){return'teach'}
render(){return `<div class="card"><b>الموجودون اليوم: ${db.present} من ${db.teachers.length}</b></div>`+db.subjects.map(s=>{const l=db.teachers.filter(t=>t.subject===s.name);return l.length?`<div class="card"><b>${s.name}</b> <span class="tag">${l.length} معلم · ${l.filter(t=>t.present).length} حاضر</span><div style="margin-top:8px">${l.map(t=>`<button class="chip" data-a="t:${t.id}"><span class="dot ${t.present?'':'x'}"></span>${E(t.name)}</button>`).join('')}</div></div>`:''}).join('')}
act(a){const t=db.teachers.find(x=>x.id==a.split(':')[1]),u=this.app.user;
Modal.open(`<h3>${E(t.name)}</h3><span class="tag">${E(t.role)}</span><div class="kv"><i>الحضور اليوم</i><span>${t.present?'حاضر':'غائب'}</span><i>تاريخ الميلاد</i><span>${t.birth}</span><i>الهاتف</i><span>${t.phone}</span><i>البريد</i><span>${E(t.email)}</span><i>العنوان</i><span>${E(t.address)}</span><i>المؤهلات العلمية</i><span>${E(t.qual)}</span><i>سنوات الخبرة</i><span>${t.exp}</span></div><div style="display:flex;gap:10px">${u.can('edit')?'<button class="btn" id="eb">تعديل</button>':''}<button class="btn g" id="cb">إغلاق</button></div>`);
document.getElementById('cb').onclick=Modal.close;if(u.can('edit'))document.getElementById('eb').onclick=()=>Modal.form('تعديل بيانات المعلم',[['name','الاسم'],['subject','المادة',db.subjects.map(s=>s.name)],['present','الحضور اليوم',[[1,'حاضر'],[0,'غائب']]],['birth','تاريخ الميلاد'],['phone','الهاتف'],['email','البريد'],['address','العنوان'],['qual','المؤهلات العلمية'],['exp','سنوات الخبرة']],t,()=>this.app.show(this.app.i))}}
class CurriculumPage extends Page{
get title(){return'المنهاج والخطة'}get icon(){return'book'}
render(){const ed=this.app.user.can('edit');return `<div class="card"><table><tr><th>المادة</th><th>حصص</th><th>المنهاج</th><th>الخطة الدراسية</th>${ed?'<th></th>':''}</tr>${db.subjects.map((s,i)=>`<tr><td><b>${s.name}</b></td><td>${s.periods}</td><td>${E(s.cur)}</td><td>${E(s.plan)}</td>${ed?`<td><button class="chip" data-a="c:${i}">تعديل</button></td>`:''}</tr>`).join('')}</table></div>`}
act(a){const s=db.subjects[a.split(':')[1]];Modal.form('تعديل '+s.name,[['periods','الحصص أسبوعياً'],['cur','المنهاج'],['plan','الخطة الدراسية']],s,()=>this.app.show(this.app.i))}}
class SchedulePage extends Page{
get title(){return'البرنامج الأسبوعي'}get icon(){return'cal'}
render(){const ed=this.app.user.can('edit');return `<div class="card"><table><tr><th>اليوم</th>${[1,2,3,4,5,6].map(i=>`<th>حصة ${i}</th>`).join('')}</tr>${db.week.map((w,d)=>w.p?`<tr><td><b>${w.d}</b></td>${w.p.map((x,p)=>`<td>${ed?`<button class="cell" data-a="w:${d}:${p}">${E(x)}</button>`:E(x)}</td>`).join('')}</tr>`:`<tr class="off"><td>${w.d}</td><td colspan="6">عطلة أسبوعية</td></tr>`).join('')}</table></div>
<div class="card"><b>العطل الرسمية</b>${db.holidays.map((h,i)=>`<div style="padding:7px 0">${E(h)} ${ed?`<button class="chip" data-a="h:${i}">تعديل</button>`:''}</div>`).join('')}</div>`}
act(a){const [t,x,y]=a.split(':');if(t==='w')Modal.form('تعديل الحصة',[[y,'المادة',[...new Set([...db.week[x].p,'الرياضيات','العربية','الإنجليزية','العلوم','التاريخ','الحاسوب','الإسلامية','الفنية','نشاط'])]]],db.week[x].p,()=>this.app.show(this.app.i));else Modal.form('تعديل العطلة',[[x,'العطلة']],db.holidays,()=>this.app.show(this.app.i))}}
class AttendancePage extends Page{
constructor(a){super(a);this.date=new Date().toISOString().slice(0,10);this.g=0;this.sec='أ'}
get title(){return'تسجيل الحضور'}get icon(){return'chk'}
dsel(){const [y,m,d]=this.date.split('-'),op=(a,b,s)=>`<select data-k="${s}">`+a.map(v=>{const t=String(v).padStart(2,'0');return `<option value="${t}"${t===b?' selected':''}>${v}</option>`}).join('')+'</select>',Y=new Date().getFullYear();return op([...Array(31)].map((_,i)=>i+1),d,'d')+op([...Array(12)].map((_,i)=>i+1),m,'m')+op([Y-1,Y,Y+1],y,'y')}
get rec(){return db.att[this.date]||(db.att[this.date]={})}
stu(){return db.students.filter(s=>s.grade==this.g&&s.section===this.sec)}
list(){const r=this.rec,st=this.stu(),c=k=>st.filter(s=>r[s.id]===k).length;
return `<div class="grid" style="margin-bottom:10px"><div class="card st" style="margin:0"><div><b style="color:var(--ok)">${c('p')}</b><span>حاضر</span></div></div><div class="card st" style="margin:0"><div><b style="color:var(--no)">${c('a')}</b><span>غائب</span></div></div><div class="card st" style="margin:0"><div><b style="color:var(--wr)">${c('l')}</b><span>متأخر</span></div></div><div class="card st" style="margin:0"><div><b>${st.length-c('p')-c('a')-c('l')}</b><span>لم يُسجَّل</span></div></div></div>
<table>${st.map(s=>`<tr><td>${E(s.name)}</td><td style="white-space:nowrap">${[['p','حاضر'],['a','غائب'],['l','متأخر']].map(k=>`<button class="seg ${k[0]}${r[s.id]===k[0]?' on':''}" data-a="a:${s.id}:${k[0]}">${k[1]}</button>`).join('')}</td></tr>`).join('')}</table>`}
render(){return `<div class="card"><div class="tb"><div class="dsel" id="ad">${this.dsel()}</div><select id="ag">${GR.map((n,i)=>`<option value="${i}"${this.g==i?' selected':''}>الصف ${n}</option>`).join('')}</select><select id="as"><option${this.sec==='أ'?' selected':''}>أ</option><option${this.sec==='ب'?' selected':''}>ب</option></select><button class="btn" id="all">الكل حاضر</button></div><div id="al">${this.list()}</div></div>`}
bind(){const l=()=>document.getElementById('al').innerHTML=this.list();document.getElementById('ad').onchange=()=>{const v=k=>document.querySelector('#ad [data-k='+k+']').value;this.date=v('y')+'-'+v('m')+'-'+v('d');l()};document.getElementById('ag').onchange=e=>{this.g=e.target.value;l()};document.getElementById('as').onchange=e=>{this.sec=e.target.value;l()};document.getElementById('all').onclick=()=>{this.stu().forEach(s=>this.rec[s.id]='p');db.save();l()}}
act(a){const [,id,k]=a.split(':');this.rec[id]=k;db.save();document.getElementById('al').innerHTML=this.list()}}
class FinancePage extends Page{
constructor(a){super(a);this.m='all';this.t='all'}
get title(){return'المحاسبة والفواتير'}get icon(){return'inv'}
ok(u){return u.can('finance')}
rows(){return db.invoices.filter(i=>(this.m==='all'||i.date.startsWith(this.m))&&(this.t==='all'||i.type===this.t)).sort((a,b)=>b.date.localeCompare(a.date))}
list(){const l=this.rows(),inc=sumInv(l,'إيراد'),ex=sumInv(l,'مصروف'),un=l.filter(i=>!i.paid).reduce((a,i)=>a+i.total,0);
const c=(t,v,col)=>`<div class="card st" style="margin:0"><div><b style="color:${col};font-size:22px">${fm(v)}</b><span>${t}</span></div></div>`;
const ms=[...new Set(db.invoices.map(i=>i.date.slice(0,7)))].sort(),mx=Math.max(1,...ms.map(m=>Math.max(sumInv(db.invoices.filter(i=>i.date.startsWith(m)),'إيراد'),sumInv(db.invoices.filter(i=>i.date.startsWith(m)),'مصروف'))));
const ch=this.m==='all'?`<div class="card"><b>الإيرادات والمصروفات شهرياً</b><div class="mb" style="margin-top:10px">${ms.map(m=>{const x=db.invoices.filter(i=>i.date.startsWith(m));return `<div title="${m}"><i style="height:${sumInv(x,'إيراد')/mx*100}%;background:#2e8b57"></i><i style="height:${sumInv(x,'مصروف')/mx*100}%;background:#a65a3e"></i></div>`}).join('')}</div><div class="mb" style="height:auto;margin-top:4px;font-size:11px;color:#8a7b6e">${ms.map(m=>`<div style="justify-content:center">${m.slice(5)}</div>`).join('')}</div><div style="font-size:12px;margin-top:6px"><span class="dot" style="display:inline-block"></span> إيرادات &nbsp; <span class="dot" style="display:inline-block;background:#a65a3e"></span> مصروفات</div></div>`:'';
return `<div class="grid" style="margin-bottom:14px">${c('الإيرادات',inc,'#2e8b57')}${c('المصروفات',ex,'#a65a3e')}${c('الصافي',inc-ex,inc-ex>=0?'#2e8b57':'#c0392b')}${c('غير مدفوع',un,'#d98e04')}</div>${ch}
<div class="card"><table><tr><th>الرقم</th><th>التاريخ</th><th>الفئة</th><th>الجهة</th><th>النوع</th><th>المبلغ</th><th>الحالة</th></tr>${l.map(i=>`<tr><td><button class="lk" data-a="i:${i.no}">${i.no}</button></td><td>${i.date}</td><td>${E(i.cat)}</td><td>${E(i.party)}</td><td><span class="tag">${i.type}</span></td><td>${fm(i.total)}</td><td style="color:${i.paid?'var(--ok)':'var(--no)'};font-weight:600">${i.status}</td></tr>`).join('')}</table></div>`}
render(){const ms=[...new Set(db.invoices.map(i=>i.date.slice(0,7)))].sort().reverse();
return `<div class="card"><div class="tb"><select id="fm"><option value="all">كل الأشهر</option>${ms.map(m=>`<option${this.m===m?' selected':''}>${m}</option>`).join('')}</select><select id="ft"><option value="all">الإيرادات والمصروفات</option><option${this.t==='إيراد'?' selected':''}>إيراد</option><option${this.t==='مصروف'?' selected':''}>مصروف</option></select><button class="btn" data-a="new">فاتورة جديدة</button></div></div><div id="fl">${this.list()}</div>`}
bind(){const l=()=>document.getElementById('fl').innerHTML=this.list();document.getElementById('fm').onchange=e=>{this.m=e.target.value;l()};document.getElementById('ft').onchange=e=>{this.t=e.target.value;l()}}
act(a){if(a==='new')return this.add();this.show(a.slice(2))}
add(){const o={type:'مصروف',cat:'',party:'',date:new Date().toISOString().slice(0,10),status:'مدفوعة',d:'',q:1,p:0};
Modal.form('فاتورة جديدة',[['type','النوع',['مصروف','إيراد']],['cat','الفئة'],['party','الجهة'],['date','التاريخ'],['status','الحالة',['مدفوعة','غير مدفوعة']],['d','وصف البند'],['q','الكمية'],['p','السعر']],o,()=>{db.invoices.push(new Invoice({no:'INV-'+o.date.replace(/-/g,'').slice(0,6)+'-'+String(Date.now()).slice(-4),type:o.type,cat:o.cat||'أخرى',party:o.party,date:o.date,status:o.status,items:[[o.d||o.cat||'بند',o.q,o.p]]}));db.save();this.app.show(this.app.i)})}
show(no){const v=db.invoices.find(x=>x.no===no);if(!v)return;const ref=()=>{this.app.show(this.app.i);this.show(no)};
Modal.open(`<div class="inv"><div class="ih"><div><b>مدرسة بناة الغد الخاصة</b><span>فاتورة ${v.type}</span></div><div class="stamp ${v.paid?'ok':'no'}">${v.status}</div></div>
<div class="kv"><i>رقم الفاتورة</i><span>${v.no}</span><i>التاريخ</i><span>${v.date}</span><i>${v.type==='إيراد'?'من':'إلى'}</i><span>${E(v.party)}</span><i>الفئة</i><span>${E(v.cat)}</span></div>
<table><tr><th>البند</th><th>الكمية</th><th>السعر</th><th>المجموع</th><th></th></tr>${v.items.map((x,i)=>`<tr><td>${E(x[0])}</td><td>${x[1]}</td><td>${fm(x[2])}</td><td>${fm(x[1]*x[2])}</td><td><button class="chip le" data-l="${i}">تعديل</button></td></tr>`).join('')}</table>
<div class="tot"><span>الإجمالي</span><b>${fm(v.total)}</b></div></div>
<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px"><button class="btn" id="pr">طباعة</button><button class="btn g" id="st">${v.paid?'جعلها غير مدفوعة':'تأكيد الدفع'}</button><button class="btn g" id="ed">تعديل البيانات</button><button class="btn g" id="dl">حذف</button><button class="btn g" id="cb">إغلاق</button></div>`);
const $=i=>document.getElementById(i);$('cb').onclick=Modal.close;$('pr').onclick=()=>{try{window.print()}catch(e){}};
$('st').onclick=()=>{v.status=v.paid?'غير مدفوعة':'مدفوعة';db.save();ref()};
$('ed').onclick=()=>Modal.form('تعديل الفاتورة',[['date','التاريخ'],['cat','الفئة'],['party','الجهة'],['type','النوع',['مصروف','إيراد']],['status','الحالة',['مدفوعة','غير مدفوعة']]],v,ref);
$('dl').onclick=()=>{db.invoices.splice(db.invoices.indexOf(v),1);db.save();Modal.close();this.app.show(this.app.i)};
document.querySelectorAll('.le').forEach(b=>b.onclick=()=>Modal.form('تعديل البند',[[0,'البند'],[1,'الكمية'],[2,'السعر']],v.items[+b.dataset.l],ref))}}
class AssistantPage extends Page{
constructor(a){super(a);this.h=[];this.busy=false;this.prov=this.ls('bg_prov')||'pol'}
get title(){return'المساعد الذكي'}get icon(){return'bot'}
ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}}
sys(){const u=this.app.user,g=GR.map((n,i)=>n+': '+db.students.filter(s=>s.grade===i).length).join('، ');
let c=`أنت مساعد مدرسة بناة الغد الخاصة. أجب بالعربية وبإيجاز. المستخدم: ${u.name} (${u.label}). الطلاب ${db.students.length} (${g}). المعلمون ${db.teachers.length} والحاضرون اليوم ${db.present}: ${db.teachers.map(t=>t.name+' - '+t.subject).join('، ')}. المواد: ${db.subjects.map(s=>s.name).join('، ')}.`;
if(u.can('finance')){const i=db.invoices;c+=` المحاسبة (آخر 6 أشهر): إيرادات ${fm(sumInv(i,'إيراد'))}، مصروفات ${fm(sumInv(i,'مصروف'))}، فواتير غير مدفوعة ${i.filter(x=>!x.paid).length}.`}return c}
loc(q){const s=db.students,t=db.teachers,i=db.invoices;
if(/فاتور|فواتير|محاسب|مصروف|إيراد|ايراد|دفع/.test(q))return this.app.user.can('finance')?`إيرادات آخر 6 أشهر ${fm(sumInv(i,'إيراد'))}، والمصروفات ${fm(sumInv(i,'مصروف'))}، والصافي ${fm(sumInv(i,'إيراد')-sumInv(i,'مصروف'))}. الفواتير غير المدفوعة: ${i.filter(x=>!x.paid).length}.`:'المحاسبة متاحة لمدير المدرسة فقط.';
if(/طالب|طلاب/.test(q)){const m=GR.findIndex(g=>q.includes(g));return m>=0?`عدد طلاب الصف ${GR[m]}: ${s.filter(x=>x.grade===m).length}.`:`إجمالي الطلاب ${s.length} موزعون على 12 صفاً.`}
if(/معلم|أستاذ|استاذ/.test(q))return `عدد المعلمين ${t.length}، والموجودون اليوم ${db.present}.`;
return 'في الوضع المحلي أجيب عن أعداد الطلاب والمعلمين والفواتير فقط. اختر مزود ذكاء اصطناعي من الإعدادات للأسئلة العامة.'}
msgs(){return this.h.slice(-8)}
async pol(){const r=await fetch('https://text.pollinations.ai/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({model:'openai',messages:[{role:'system',content:this.sys()},...this.msgs().map(m=>({role:m.r==='u'?'user':'assistant',content:m.t}))]})});if(!r.ok)throw 0;return await r.text()}
async gem(){const k=this.ls('bg_key');if(!k)throw 0;const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key='+encodeURIComponent(k),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({systemInstruction:{parts:[{text:this.sys()}]},contents:this.msgs().map(m=>({role:m.r==='u'?'user':'model',parts:[{text:m.t}]}))})});if(!r.ok)throw 0;const j=await r.json();return j.candidates[0].content.parts[0].text}
async ask(q){this.h.push({r:'u',t:q});this.busy=true;this.draw();let a;try{a=this.prov==='pol'?await this.pol():this.prov==='gem'?await this.gem():this.loc(q)}catch(e){a=this.loc(q)+'\n\n(تعذّر الاتصال بالذكاء الاصطناعي، فهذه إجابة محلية من بيانات الموقع.)'}
this.busy=false;this.h.push({r:'a',t:a});this.draw()}
draw(){const c=document.getElementById('ch');if(!c)return;c.innerHTML=(this.h.length?'':'<div class="bub a">مرحباً! اسألني عن الطلاب أو المعلمين أو الفواتير أو أي موضوع عام.</div>')+this.h.map(m=>`<div class="bub ${m.r}">${E(m.t)}</div>`).join('')+(this.busy?'<div class="bub a">...</div>':'');c.scrollTop=c.scrollHeight}
render(){return `<div class="card"><div class="tb"><select id="ap"><option value="pol"${this.prov==='pol'?' selected':''}>ذكاء اصطناعي مجاني (بدون مفتاح)</option><option value="gem"${this.prov==='gem'?' selected':''}>Google Gemini (مفتاحك المجاني)</option><option value="loc"${this.prov==='loc'?' selected':''}>محلي فقط (بدون إنترنت)</option></select><input id="ak" type="password" placeholder="مفتاح Gemini" value="${E(this.ls('bg_key')||'')}" style="display:${this.prov==='gem'?'block':'none'}"></div></div>
<div class="card"><div class="chat" id="ch"></div><div class="tb" style="margin:10px 0 0"><input id="aq" placeholder="اكتب سؤالك هنا"><button class="btn" id="as" style="flex:0 0 90px;min-width:90px">إرسال</button></div></div>`}
bind(){const $=i=>document.getElementById(i),go=()=>{const q=$('aq').value.trim();if(!q||this.busy)return;$('aq').value='';this.ask(q)};
$('ap').onchange=e=>{this.prov=e.target.value;this.ls('bg_prov',this.prov);$('ak').style.display=this.prov==='gem'?'block':'none'};$('ak').onchange=e=>this.ls('bg_key',e.target.value.trim());
$('as').onclick=go;$('aq').onkeydown=e=>{if(e.key==='Enter')go()};this.draw()}}
/* ===== التطبيق ===== */
class App{
constructor(){this.hero=[[3,'مرحباً بك في بناة الغد','إدارة مدرستك في مكان واحد'],[1,'الطلاب','ابحث وتابع بيانات الطلاب وحالتهم الدراسية'],[2,'الهيئة التدريسية','تعرّف على المعلمين ومؤهلاتهم'],[1,'المنهاج والخطة','خطة دراسية واضحة لكل مادة'],[3,'البرنامج الأسبوعي','جدول الحصص والعطل الرسمية'],[1,'تسجيل الحضور','حضور إلكتروني سريع ودقيق'],[2,'المحاسبة والفواتير','سجل الإيرادات والمصروفات والفواتير الشهرية'],[3,'المساعد الذكي','اسأل عن أي شيء يخص المدرسة أو غيرها']];this.pages=[new DashboardPage(this),new StudentsPage(this),new TeachersPage(this),new CurriculumPage(this),new SchedulePage(this),new AttendancePage(this),new FinancePage(this),new AssistantPage(this)];this.i=0}
start(){document.querySelectorAll('.lg').forEach(e=>e.innerHTML=LOGO);const $=q=>document.getElementById(q),go=()=>{const n=$('u').value.trim().toLowerCase(),p=$('p').value.trim();
if(n==='admin'&&p==='1234')this.user=new Admin();else if(n==='teacher'&&p==='1234')this.user=new TeacherUser(db.teachers[0]);else{$('err').textContent='اسم المستخدم أو كلمة المرور غير صحيحة';return}
$('login').style.display='none';$('app').style.display='block';$('who').textContent=this.user.name+' · '+this.user.label;
$('nav').innerHTML=this.pages.map((p,i)=>!p.ok(this.user)?'':`<button class="nav" data-i="${i}">${ico(p.icon)}<span>${p.title}</span></button>`).join('')+`<button class="nav out" id="lo">${ico('out')}<span>تسجيل الخروج</span></button>`;
$('nav').onclick=e=>{const b=e.target.closest('.nav');if(!b)return;if(b.id==='lo')location.reload();else this.show(+b.dataset.i)};
$('content').onclick=e=>{const t=e.target.closest('[data-a]');if(t)this.pages[this.i].act(t.dataset.a)};this.show(0)};
$('lb').onclick=go;$('p').onkeydown=e=>{if(e.key==='Enter')go()}}
show(i){this.i=i;const p=this.pages[i];document.querySelectorAll('.nav[data-i]').forEach(b=>b.classList.toggle('on',+b.dataset.i===i));document.getElementById('title').textContent=p.title;document.getElementById('ti').innerHTML=ic(p.icon);const hr=this.hero[i];document.getElementById('content').innerHTML=`<div class="hero im${hr[0]}"><div class="hg"><b>${hr[1]}</b><span>${hr[2]}</span></div></div>`+p.render();p.bind()}}
new App().start();

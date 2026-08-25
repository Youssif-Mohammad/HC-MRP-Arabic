(() => {
  const KEY = 'hc_mrp_demo_ar_v1';
  const ROLE_KEY = 'hc_mrp_role_ar';
  const PORTABLE = !!window.HC_PORTABLE;

  const seed = {
    products: [
      {id:'FG-1001', name:'مجموعة مصفاة هيدروليكية', type:'finished', uom:'وحدة'},
      {id:'FG-1002', name:'بوابة بنستوك 1200 × 1200', type:'finished', uom:'وحدة'},
      {id:'FG-1003', name:'وصلة أنابيب DN600', type:'finished', uom:'وحدة'},
      {id:'RM-CS10', name:'لوح صلب كربوني 10 مم', type:'raw', uom:'لوح'},
      {id:'RM-SHAFT40', name:'عمود مُشغَّل Ø40', type:'raw', uom:'قطعة'},
      {id:'RM-BEAR6208', name:'رولمان بلي 6208', type:'raw', uom:'قطعة'},
      {id:'RM-MOTOR75', name:'محرك 7.5 كيلوواط', type:'raw', uom:'قطعة'},
      {id:'RM-SEAL80', name:'مانع تسرب ميكانيكي 80 مم', type:'raw', uom:'قطعة'},
      {id:'RM-BOLTM16', name:'طقم مسامير M16', type:'raw', uom:'طقم'},
      {id:'RM-SS06', name:'لوح ستانلس ستيل 6 مم', type:'raw', uom:'لوح'},
      {id:'RM-GUIDE', name:'طقم قضبان توجيه', type:'raw', uom:'طقم'}
    ],
    boms: [
      {productId:'FG-1001', revision:'A', components:[
        {productId:'RM-CS10',qty:8},{productId:'RM-SHAFT40',qty:2},{productId:'RM-BEAR6208',qty:4},
        {productId:'RM-MOTOR75',qty:1},{productId:'RM-SEAL80',qty:6},{productId:'RM-BOLTM16',qty:40}
      ]},
      {productId:'FG-1002', revision:'A', components:[
        {productId:'RM-SS06',qty:5},{productId:'RM-GUIDE',qty:2},{productId:'RM-SEAL80',qty:4},{productId:'RM-BOLTM16',qty:24}
      ]},
      {productId:'FG-1003', revision:'A', components:[
        {productId:'RM-CS10',qty:2},{productId:'RM-SEAL80',qty:2},{productId:'RM-BOLTM16',qty:12}
      ]}
    ],
    inventory: [
      {productId:'RM-CS10',qty:74,min:20,location:'المخزن الرئيسي'},
      {productId:'RM-SHAFT40',qty:22,min:8,location:'المخزن الرئيسي'},
      {productId:'RM-BEAR6208',qty:31,min:12,location:'المخزن الرئيسي'},
      {productId:'RM-MOTOR75',qty:4,min:3,location:'المخزن الرئيسي'},
      {productId:'RM-SEAL80',qty:18,min:10,location:'المخزن الرئيسي'},
      {productId:'RM-BOLTM16',qty:260,min:100,location:'المخزن الرئيسي'},
      {productId:'RM-SS06',qty:14,min:10,location:'المخزن الرئيسي'},
      {productId:'RM-GUIDE',qty:3,min:4,location:'المخزن الرئيسي'},
      {productId:'FG-1001',qty:0,min:0,location:'مخزن المنتجات التامة'},
      {productId:'FG-1002',qty:1,min:0,location:'مخزن المنتجات التامة'},
      {productId:'FG-1003',qty:2,min:0,location:'مخزن المنتجات التامة'}
    ],
    salesOrders: [
      {id:'SO-2026-014',customer:'شركة مياه الإسكندرية',productId:'FG-1001',qty:2,orderDate:'2026-08-24',dueDate:'2026-09-12',status:'Pending Approval',drawingAttached:true,projectRef:'محطة معالجة الإسكندرية – الخط 3',notes:'مجموعة مصفاة مخصصة لقناة الدخول.'},
      {id:'SO-2026-013',customer:'دلتا للمرافق',productId:'FG-1002',qty:1,orderDate:'2026-08-19',dueDate:'2026-09-03',status:'Approved',drawingAttached:true,projectRef:'محطة رفع كفر الشيخ',notes:'حزمة بوابة بنستوك.'},
      {id:'SO-2026-012',customer:'خدمات النيل الصناعية',productId:'FG-1003',qty:4,orderDate:'2026-08-15',dueDate:'2026-08-31',status:'Approved',drawingAttached:true,projectRef:'تطوير مياه التبريد الصناعية',notes:'وصلات DN600.'},
      {id:'SO-2026-011',customer:'هيئة صرف صحي القاهرة',productId:'FG-1001',qty:1,orderDate:'2026-08-11',dueDate:'2026-08-26',status:'Approved',drawingAttached:true,projectRef:'محطة معالجة شرق القاهرة',notes:'أولوية في الإنتاج.'}
    ],
    productionOrders: [
      {id:'MO-2026-009',salesOrderId:'SO-2026-013',productId:'FG-1002',qty:1,status:'Ready',materialsIssued:false,producedQty:0,dueDate:'2026-09-03',received:false},
      {id:'MO-2026-008',salesOrderId:'SO-2026-012',productId:'FG-1003',qty:4,status:'In Production',materialsIssued:true,producedQty:0,dueDate:'2026-08-31',received:false},
      {id:'MO-2026-007',salesOrderId:'SO-2026-011',productId:'FG-1001',qty:1,status:'Completed',materialsIssued:true,producedQty:1,dueDate:'2026-08-26',received:false}
    ],
    movements: [
      {id:'MOV-0048',date:'2026-08-24 16:20',productId:'FG-1001',type:'Production completion',qty:1,reference:'MO-2026-007',actor:'Production Supervisor'},
      {id:'MOV-0047',date:'2026-08-23 09:02',productId:'RM-CS10',type:'Material issue',qty:-8,reference:'MO-2026-008',actor:'Store Keeper'},
      {id:'MOV-0046',date:'2026-08-23 09:02',productId:'RM-SEAL80',type:'Material issue',qty:-8,reference:'MO-2026-008',actor:'Store Keeper'},
      {id:'MOV-0045',date:'2026-08-22 13:40',productId:'RM-MOTOR75',type:'Stock receipt',qty:2,reference:'GRN-2026-031',actor:'Store Keeper'},
      {id:'MOV-0044',date:'2026-08-20 08:25',productId:'RM-BEAR6208',type:'Material issue',qty:-4,reference:'MO-2026-007',actor:'Store Keeper'}
    ],
    activity: [
      {time:'24 أغسطس، 16:20',title:'اكتمل الإنتاج',desc:'تم إكمال MO-2026-007 لمجموعة المصفاة الهيدروليكية.',type:'MO'},
      {time:'24 أغسطس، 10:45',title:'تم إرسال أمر البيع',desc:'تم إرسال SO-2026-014 لاعتماد المدير.',type:'SO'},
      {time:'23 أغسطس، 09:10',title:'بدأ الإنتاج',desc:'تم نقل MO-2026-008 إلى حالة قيد الإنتاج.',type:'MO'},
      {time:'22 أغسطس، 13:40',title:'تم تحديث المخزون',desc:'تم استلام 2 × محرك 7.5 كيلوواط في المخزن الرئيسي.',type:'INV'}
    ]
  };

  const roles = ['Manager','Salesperson','Production Supervisor','Store Keeper'];
  const roleLabels = {
    'Manager':'المدير',
    'Salesperson':'مسؤول المبيعات',
    'Production Supervisor':'مشرف الإنتاج',
    'Store Keeper':'أمين المخزن'
  };
  const perms = {
    Manager:['approve'],
    Salesperson:['create'],
    'Production Supervisor':['start','complete'],
    'Store Keeper':['issue','receive','adjust']
  };
  const statusLabels = {
    'Pending Approval':'بانتظار الموافقة',
    'Approved':'معتمد',
    'Ready':'جاهز',
    'In Production':'قيد الإنتاج',
    'Completed':'مكتمل',
    'Received':'تم الاستلام',
    'Blocked':'متوقف'
  };
  const movementLabels = {
    'Material issue':'صرف مواد للإنتاج',
    'Production completion':'إتمام الإنتاج',
    'Stock receipt':'استلام مخزني',
    'Finished goods receipt':'استلام منتج تام'
  };
  const pageFiles = {
    dashboard:'index.html', sales:'sales-orders.html', production:'production-orders.html',
    bom:'bom.html', inventory:'inventory.html', reports:'reports.html'
  };
  const pageTitles = {
    dashboard:'لوحة التحكم', sales:'أوامر البيع', production:'أوامر الإنتاج',
    bom:'قوائم المواد BOM', inventory:'المخزون', reports:'التقارير'
  };

  let state = load();
  let role = localStorage.getItem(ROLE_KEY) || 'Manager';
  let activeBom = 'FG-1001';

  function cloneSeed(){ return JSON.parse(JSON.stringify(seed)); }
  function load(){ try { return JSON.parse(localStorage.getItem(KEY)) || cloneSeed(); } catch { return cloneSeed(); } }
  function save(){ localStorage.setItem(KEY, JSON.stringify(state)); }
  function can(permission){ return (perms[role] || []).includes(permission); }
  function p(id){ return state.products.find(x => x.id === id) || {id,name:id,uom:''}; }
  function inv(id){ return state.inventory.find(x => x.productId === id); }
  function bom(id){ return state.boms.find(x => x.productId === id); }
  function so(id){ return state.salesOrders.find(x => x.id === id); }
  function mo(id){ return state.productionOrders.find(x => x.id === id); }
  function esc(v){ return String(v ?? '').replace(/[&<>'"]/g,c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c])); }
  function sc(s){ return String(s).toLowerCase().replace(/\s+/g,'-'); }
  function status(s){ return statusLabels[s] || s; }
  function movementName(s){
    if (movementLabels[s]) return movementLabels[s];
    if (s.startsWith('Stock adjustment · ')) return 'تسوية مخزون · ' + s.slice('Stock adjustment · '.length);
    return s;
  }
  function roleName(s){ return roleLabels[s] || s; }
  function df(s){ if(!s) return '—'; return new Date(s+'T00:00:00').toLocaleDateString('ar-EG',{day:'2-digit',month:'short',year:'numeric'}); }
  function next(prefix,arr){ const n=Math.max(0,...arr.map(x => +(x.id.match(/(\d+)$/)||[])[1]||0)); return prefix+String(n+1).padStart(3,'0'); }
  function now(){ return new Date().toLocaleString('sv-SE').slice(0,16); }
  function movement(pid,type,qty,ref){
    const n=Math.max(0,...state.movements.map(x => +(x.id.match(/(\d+)$/)||[])[1]||0));
    state.movements.unshift({id:'MOV-'+String(n+1).padStart(4,'0'),date:now(),productId:pid,type,qty,reference:ref,actor:role});
  }
  function activity(title,desc,type){ state.activity.unshift({time:'الآن',title,desc,type}); state.activity=state.activity.slice(0,8); }
  function req(m){ const b=bom(m.productId); return b ? b.components.map(c => ({...c,required:c.qty*m.qty,available:(inv(c.productId)||{qty:0}).qty})) : []; }
  function ready(m){ const r=req(m); return r.length && r.every(x => x.available >= x.required); }
  function lows(){ return state.inventory.filter(x => p(x.productId).type==='raw' && x.qty < x.min).length; }
  function pageKey(){
    if (PORTABLE) return (location.hash.replace('#','') || 'dashboard');
    return document.body.dataset.page || 'dashboard';
  }
  function href(page){ return PORTABLE ? '#'+page : pageFiles[page]; }

  function shell(){
    const page=pageKey();
    const content=document.getElementById('page-content').innerHTML;
    document.body.innerHTML=`
      <div class="app-shell">
        <aside class="sidebar" id="sidebar">
          <a class="brand" href="${href('dashboard')}">
            <div class="brand-mark">HC</div>
            <div><div class="brand-name">Hydraulic Construction</div><div class="brand-sub">MRP · نموذج أولي MVP</div></div>
          </a>
          <nav class="nav">
            <div class="nav-label">مساحة العمل</div>
            ${nav('dashboard','D','لوحة التحكم',page)}
            ${nav('sales','S','أوامر البيع',page)}
            ${nav('production','P','أوامر الإنتاج',page)}
            ${nav('bom','B','قوائم المواد BOM',page)}
            ${nav('inventory','I','المخزون',page)}
            ${nav('reports','R','التقارير',page)}
            <div class="nav-label">وحدات مستقبلية</div>
            ${disabled('↗','المشتريات')}${disabled('✓','الجودة')}${disabled('▦','المشروعات')}${disabled('$','الحسابات')}${disabled('C','إدارة العملاء CRM')}
          </nav>
          <div class="sidebar-foot"><div class="scope-card"><strong>نطاق النموذج الأولي</strong><small>أوامر البيع والإنتاج، قوائم المواد، حركات المخزون والتقارير التشغيلية.</small></div></div>
        </aside>
        <div class="main">
          <header class="topbar">
            <button class="icon-btn mobile-menu" id="mobile-menu" aria-label="القائمة">☰</button>
            <div class="topbar-title"><h1 id="page-title">${pageTitles[page]}</h1><p>مركز التحكم في التصنيع</p></div>
            <div class="topbar-actions">
              <select class="role-select" id="role-select" aria-label="الدور الحالي">
                ${roles.map(r => `<option value="${r}" ${r===role?'selected':''}>${roleName(r)}</option>`).join('')}
              </select>
              <button class="icon-btn" id="reset" title="إعادة بيانات العرض">↻</button>
              <div class="user-chip"><div class="avatar">${roleName(role).slice(0,2)}</div><div class="user-meta"><strong id="role-name">${roleName(role)}</strong><span>الدور الحالي</span></div></div>
            </div>
          </header>
          <main class="content"><div id="page-content">${content}</div><div class="footer-note">نموذج HC MRP MVP · HTML / CSS / JavaScript · يعمل محلياً داخل المتصفح</div></main>
        </div>
      </div>
      <div class="drawer-backdrop" id="drawer-backdrop"></div><aside class="drawer" id="drawer"></aside>
      <div class="modal-backdrop" id="modal-backdrop"></div><div class="modal" id="modal"></div>
      <div class="toast-wrap" id="toast-wrap"></div>`;

    document.getElementById('mobile-menu').onclick=()=>document.getElementById('sidebar').classList.toggle('open');
    document.getElementById('role-select').onchange=e=>{
      role=e.target.value; localStorage.setItem(ROLE_KEY,role); render();
      const rn=document.getElementById('role-name'); if(rn) rn.textContent=roleName(role);
      toast('تم تغيير الدور',`أنت الآن تستخدم النظام بصلاحيات ${roleName(role)}.`,'success');
    };
    document.getElementById('reset').onclick=()=>{
      if(confirm('هل تريد إعادة جميع بيانات العرض إلى حالتها الأصلية؟')){
        state=cloneSeed(); save(); render(); toast('تمت إعادة البيانات','تم استرجاع بيانات العرض التجريبية.','success');
      }
    };
    document.getElementById('drawer-backdrop').onclick=closeDrawer;
    document.getElementById('modal-backdrop').onclick=closeModal;
    if(PORTABLE){
      window.addEventListener('hashchange',()=>{ closeDrawer(); closeModal(); updateNav(); render(); });
    }
  }
  function nav(k,i,l,pge){ return `<a class="nav-item ${pge===k?'active':''}" data-nav="${k}" href="${href(k)}"><span class="nav-icon">${i}</span><span class="nav-text">${l}</span></a>`; }
  function disabled(i,l){ return `<div class="nav-item disabled"><span class="nav-icon">${i}</span><span class="nav-text">${l}</span><span class="nav-badge">لاحقاً</span></div>`; }
  function updateNav(){
    const page=pageKey();
    document.querySelectorAll('[data-nav]').forEach(a=>a.classList.toggle('active',a.dataset.nav===page));
    const t=document.getElementById('page-title'); if(t) t.textContent=pageTitles[page]||'HC MRP';
    document.getElementById('sidebar')?.classList.remove('open');
  }
  function toast(t,m,type=''){
    const w=document.getElementById('toast-wrap'); if(!w) return;
    const d=document.createElement('div'); d.className='toast '+type;
    d.innerHTML=`<div>●</div><div><strong>${esc(t)}</strong><span>${esc(m)}</span></div>`;
    w.appendChild(d); setTimeout(()=>d.remove(),3200);
  }
  function openDrawer(h){ const d=document.getElementById('drawer'); d.innerHTML=h; d.classList.add('open'); document.getElementById('drawer-backdrop').classList.add('open'); }
  function closeDrawer(){ document.getElementById('drawer')?.classList.remove('open'); document.getElementById('drawer-backdrop')?.classList.remove('open'); }
  function openModal(h){ const m=document.getElementById('modal'); m.innerHTML=h; m.classList.add('open'); document.getElementById('modal-backdrop').classList.add('open'); }
  function closeModal(){ document.getElementById('modal')?.classList.remove('open'); document.getElementById('modal-backdrop')?.classList.remove('open'); }
  function metric(l,v,i,s,w='up'){ return `<section class="card metric-card"><div class="metric-label">${l}</div><div class="metric-value">${v}</div><div class="metric-sub"><span class="trend-${w}">${w==='warn'?'●':'↑'}</span>${s}</div><div class="metric-icon">${i}</div></section>`; }
  function progress(m){
    const x=m.status==='Received'?100:m.status==='Completed'?90:m.status==='In Production'?60:m.materialsIssued?35:15;
    return `<div class="progress-label"><span>${x}%</span><span>${m.materialsIssued?'تم صرف المواد':'المواد لم تُصرف بعد'}</span></div><div class="progress"><span style="width:${x}%"></span></div>`;
  }
  function render(){
    const page=pageKey(), el=document.getElementById('page-content');
    updateNav();
    if(page==='dashboard') dashboard(el);
    else if(page==='sales') sales(el);
    else if(page==='production') production(el);
    else if(page==='bom') boms(el);
    else if(page==='inventory') inventory(el);
    else if(page==='reports') reports(el);
    else { if(PORTABLE) location.hash='dashboard'; else dashboard(el); }
  }

  function dashboard(el){
    const pending=state.salesOrders.filter(x=>x.status==='Pending Approval').length;
    const open=state.productionOrders.filter(x=>x.status!=='Received').length;
    const inprod=state.productionOrders.filter(x=>x.status==='In Production').length;
    const fgQty=state.inventory.filter(x=>p(x.productId).type==='finished').reduce((a,b)=>a+b.qty,0);
    el.innerHTML=`
      <section class="page-head"><div class="page-head-text"><div class="eyebrow">MRP / MVP</div><h2>نظرة عامة على التصنيع اليوم</h2><p>متابعة أوامر العملاء وتنفيذ الإنتاج وجاهزية المواد وحركات المخزون من شاشة تشغيلية واحدة.</p></div><div class="page-actions"><a class="btn btn-secondary" href="${href('reports')}">▥ فتح التقارير</a><button class="btn btn-primary" id="dash-new">＋ أمر بيع جديد</button></div></section>
      <div class="grid grid-4">
        ${metric('موافقات معلّقة',pending,'SO','قائمة انتظار المدير',pending?'warn':'up')}
        ${metric('أوامر إنتاج مفتوحة',open,'MO',`${inprod} قيد الإنتاج`)}
        ${metric('تنبيهات المواد الخام',lows(),'RM',lows()?'أقل من الحد الأدنى':'كل المستويات سليمة',lows()?'warn':'up')}
        ${metric('منتجات تامة بالمخزون',fgQty,'FG','عبر 3 منتجات')}
      </div>
      <div class="grid grid-3" style="margin-top:16px">
        <section class="card span-2"><div class="card-head"><div><h3>التحكم في الإنتاج</h3><p>أوامر التصنيع الحالية ومرحلة التنفيذ</p></div><div class="head-right"><a class="btn btn-sm btn-secondary" href="${href('production')}">عرض الكل</a></div></div><div class="table-wrap"><table><thead><tr><th>أمر الإنتاج</th><th>المنتج</th><th>تاريخ الاستحقاق</th><th>الحالة</th><th>التقدم</th></tr></thead><tbody>${state.productionOrders.map(m=>`<tr><td><div class="table-title code-ltr">${m.id}</div><div class="table-sub code-ltr">${m.salesOrderId}</div></td><td>${esc(p(m.productId).name)}</td><td>${df(m.dueDate)}</td><td><span class="status ${sc(m.status)}">${status(m.status)}</span></td><td style="min-width:150px">${progress(m)}</td></tr>`).join('')}</tbody></table></div></section>
        <section class="card"><div class="card-head"><div><h3>جاهزية المواد</h3><p>الأوامر المنتظرة لبدء الإنتاج</p></div></div><div class="card-pad"><div class="kpi-list">${state.productionOrders.filter(m=>m.status==='Ready').map(m=>`<div class="kpi-row"><div class="kpi-symbol">${ready(m)?'✓':'!'}</div><div class="kpi-main"><strong class="code-ltr">${m.id}</strong><span>${esc(p(m.productId).name)}</span></div><span class="status ${ready(m)?'ready':'shortage'}">${ready(m)?'جاهز':'عجز'}</span></div>`).join('') || '<div class="empty-state">لا توجد أوامر منتظرة</div>'}</div></div></section>
      </div>
      <div class="grid grid-2" style="margin-top:16px"><section class="card"><div class="card-head"><div><h3>يحتاج إلى متابعة</h3><p>استثناءات من قواعد عمل الـ MVP</p></div></div><div class="card-pad"><div class="alert-list">${alerts()}</div></div></section><section class="card"><div class="card-head"><div><h3>آخر النشاطات</h3><p>إجراءات قابلة للتتبع</p></div></div><div class="card-pad"><div class="timeline">${state.activity.slice(0,5).map(a=>`<div class="timeline-item"><div class="timeline-dot">${a.type}</div><div class="timeline-copy"><strong>${esc(a.title)}</strong><span>${esc(a.desc)}</span></div><div class="timeline-time">${a.time}</div></div>`).join('')}</div></div></section></div>`;
    document.getElementById('dash-new').onclick=newSO;
  }

  function alerts(){
    const a=[];
    state.inventory.filter(i=>p(i.productId).type==='raw'&&i.qty<i.min).forEach(i=>a.push(`<div class="alert-item"><div class="alert-icon danger">!</div><div class="alert-body"><strong>${esc(p(i.productId).name)} أقل من الحد الأدنى</strong><span>المتاح ${i.qty} ${p(i.productId).uom}؛ الحد الأدنى ${i.min}.</span></div></div>`));
    state.salesOrders.filter(s=>s.status==='Pending Approval').forEach(s=>a.push(`<div class="alert-item"><div class="alert-icon warn">A</div><div class="alert-body"><strong class="code-ltr">${s.id} بانتظار الموافقة</strong><span>${esc(s.customer)} · ${esc(p(s.productId).name)} × ${s.qty}</span></div></div>`));
    state.productionOrders.filter(m=>m.status==='Completed'&&!m.received).forEach(m=>a.push(`<div class="alert-item"><div class="alert-icon info">FG</div><div class="alert-body"><strong class="code-ltr">${m.id} جاهز للاستلام</strong><span>يجب على أمين المخزن استلام ${m.producedQty} ${p(m.productId).uom} إلى المخزون.</span></div></div>`));
    return a.slice(0,5).join('') || '<div class="empty-state"><strong>لا توجد استثناءات حرجة</strong></div>';
  }

  function sales(el){
    el.innerHTML=`
      <section class="page-head"><div class="page-head-text"><div class="eyebrow">المبيعات</div><h2>أوامر تصنيع العملاء</h2><p>إنشاء أوامر بيع حسب الطلب، إرسالها لاعتماد المدير، ثم إنشاء أمر إنتاج تلقائياً بعد الموافقة.</p></div><div class="page-actions"><button class="btn btn-primary" id="new-so">＋ أمر بيع جديد</button></div></section>
      <div class="toolbar"><div class="search-box"><span>⌕</span><input id="s-search" placeholder="بحث برقم الأمر أو العميل أو المنتج"></div><select class="select" id="s-filter"><option value="all">كل الحالات</option><option value="Pending Approval">بانتظار الموافقة</option><option value="Approved">معتمد</option></select><button class="btn btn-secondary" id="s-export">⇩ تصدير CSV</button></div>
      <section class="card"><div class="table-wrap"><table><thead><tr><th>أمر البيع</th><th>العميل / المشروع</th><th>المنتج</th><th>الكمية</th><th>التسليم</th><th>الرسم الهندسي</th><th>الحالة</th><th></th></tr></thead><tbody id="sales-body"></tbody></table></div></section>`;
    salesRows();
    document.getElementById('new-so').onclick=newSO;
    document.getElementById('s-search').oninput=salesRows;
    document.getElementById('s-filter').onchange=salesRows;
    document.getElementById('s-export').onclick=()=>csv('sales-orders-ar.csv',state.salesOrders.map(s=>({'أمر البيع':s.id,'العميل':s.customer,'المنتج':p(s.productId).name,'الكمية':s.qty,'التسليم':s.dueDate,'الحالة':status(s.status)})));
  }
  function salesRows(){
    const b=document.getElementById('sales-body');
    const q=(document.getElementById('s-search')?.value||'').toLowerCase();
    const f=document.getElementById('s-filter')?.value||'all';
    const rows=state.salesOrders.filter(s=>(f==='all'||s.status===f)&&[s.id,s.customer,s.projectRef,p(s.productId).name].join(' ').toLowerCase().includes(q));
    b.innerHTML=rows.map(s=>`<tr><td><div class="table-title code-ltr">${s.id}</div><div class="table-sub">${df(s.orderDate)}</div></td><td><div class="table-title">${esc(s.customer)}</div><div class="table-sub">${esc(s.projectRef)}</div></td><td>${esc(p(s.productId).name)}</td><td>${s.qty}</td><td>${df(s.dueDate)}</td><td><span class="status ${s.drawingAttached?'approved':'shortage'}">${s.drawingAttached?'مرفق':'مفقود'}</span></td><td><span class="status ${sc(s.status)}">${status(s.status)}</span></td><td><div class="row-actions"><button class="btn btn-sm btn-secondary" data-vs="${s.id}">عرض</button>${s.status==='Pending Approval'?`<button class="btn btn-sm btn-success" data-as="${s.id}" ${can('approve')?'':'disabled'}>اعتماد</button>`:''}</div></td></tr>`).join('');
    b.querySelectorAll('[data-vs]').forEach(x=>x.onclick=()=>showSO(x.dataset.vs));
    b.querySelectorAll('[data-as]').forEach(x=>x.onclick=()=>approve(x.dataset.as));
  }
  function newSO(){
    if(!can('create')) return toast('صلاحيات الدور','اختر دور مسؤول المبيعات لإنشاء أمر بيع.','error');
    const fg=state.products.filter(x=>x.type==='finished');
    openModal(`<div class="modal-head"><div><h3>إنشاء أمر بيع</h3><div class="table-sub">طلب عميل بنظام التصنيع حسب الطلب</div></div><button class="modal-close" id="mx">×</button></div><form id="sof"><div class="modal-body"><div class="form-grid"><div class="form-field"><label>العميل</label><input required name="customer"></div><div class="form-field"><label>مرجع المشروع</label><input required name="projectRef"></div><div class="form-field"><label>المنتج المُصنَّع</label><select name="productId">${fg.map(x=>`<option value="${x.id}">${x.id} · ${esc(x.name)}</option>`).join('')}</select></div><div class="form-field"><label>الكمية</label><input type="number" min="1" value="1" name="qty"></div><div class="form-field"><label>تاريخ الطلب</label><input type="date" value="2026-08-25" name="orderDate"></div><div class="form-field"><label>تاريخ التسليم المطلوب</label><input type="date" value="2026-09-20" name="dueDate"></div><div class="form-field full"><label>ملاحظات</label><textarea name="notes"></textarea></div><div class="form-field full"><label class="checkbox"><input type="checkbox" name="drawing" checked> الرسم الهندسي مرفق وتمت مراجعته للاعتماد</label><div class="form-hint">النطاق الأشمل لـ HC يشترط مراجعة الرسم الهندسي قبل تأكيد أمر البيع.</div></div></div></div><div class="modal-foot"><button type="button" class="btn btn-secondary" id="mc">إلغاء</button><button class="btn btn-primary">إنشاء وإرسال للاعتماد</button></div></form>`);
    document.getElementById('mx').onclick=closeModal; document.getElementById('mc').onclick=closeModal;
    document.getElementById('sof').onsubmit=e=>{
      e.preventDefault(); const f=new FormData(e.target), id=next('SO-2026-',state.salesOrders);
      state.salesOrders.unshift({id,customer:f.get('customer'),productId:f.get('productId'),qty:+f.get('qty'),orderDate:f.get('orderDate'),dueDate:f.get('dueDate'),status:'Pending Approval',drawingAttached:f.get('drawing')==='on',projectRef:f.get('projectRef'),notes:f.get('notes')});
      activity('تم إرسال أمر البيع',`${id} تم إرساله لاعتماد المدير.`,'SO'); save(); closeModal(); render(); toast('تم إنشاء أمر البيع',`${id} بانتظار الموافقة.`,'success');
    };
  }
  function approve(id){
    if(!can('approve')) return toast('صلاحيات الدور','اختر دور المدير لاعتماد الأوامر.','error');
    const s=so(id); if(!s||s.status!=='Pending Approval') return;
    if(!s.drawingAttached) return toast('تعذر الاعتماد','يجب إرفاق الرسم الهندسي ومراجعته أولاً.','error');
    s.status='Approved';
    if(!state.productionOrders.some(m=>m.salesOrderId===id)){
      const mid=next('MO-2026-',state.productionOrders);
      state.productionOrders.unshift({id:mid,salesOrderId:id,productId:s.productId,qty:s.qty,status:'Ready',materialsIssued:false,producedQty:0,dueDate:s.dueDate,received:false});
      activity('تم إنشاء أمر إنتاج',`${mid} تم إنشاؤه تلقائياً من ${id}.`,'MO');
    }
    save(); render(); toast('تم اعتماد الأمر',`${id} تم اعتماده وإنشاء أمر الإنتاج.`,'success');
  }
  function showSO(id){
    const s=so(id), linked=state.productionOrders.find(m=>m.salesOrderId===id);
    openDrawer(`<div class="drawer-head"><div><h3 class="code-ltr">${s.id}</h3><p>${esc(s.customer)} · ${esc(s.projectRef)}</p></div><button class="modal-close" id="dx">×</button></div><div class="drawer-body"><div class="detail-section"><div class="workflow"><div class="workflow-step done">1 · تم الإنشاء</div><span class="workflow-arrow">‹</span><div class="workflow-step ${s.status==='Approved'?'done':'active'}">2 · الاعتماد</div><span class="workflow-arrow">‹</span><div class="workflow-step ${linked?'done':''}">3 · أمر الإنتاج</div></div></div><div class="detail-section"><h4>تفاصيل الطلب</h4><div class="detail-grid"><div class="detail-field"><label>المنتج</label><strong>${esc(p(s.productId).name)}</strong></div><div class="detail-field"><label>الكمية</label><strong>${s.qty}</strong></div><div class="detail-field"><label>تاريخ التسليم</label><strong>${df(s.dueDate)}</strong></div><div class="detail-field"><label>الحالة</label><strong><span class="status ${sc(s.status)}">${status(s.status)}</span></strong></div></div></div><div class="detail-section"><h4>الربط بالإنتاج</h4>${linked?`<div class="callout"><div class="call-icon">MO</div><div><strong class="code-ltr">${linked.id}</strong><span>${status(linked.status)} · التسليم ${df(linked.dueDate)}</span></div></div>`:'<div class="callout"><div class="call-icon">i</div><div><strong>لم يتم إنشاء أمر إنتاج بعد</strong><span>يتم إنشاؤه تلقائياً بعد اعتماد المدير.</span></div></div>'}</div>${s.status==='Pending Approval'?`<div class="detail-section"><button class="btn btn-success" style="width:100%" id="da" ${can('approve')?'':'disabled'}>اعتماد الأمر</button></div>`:''}</div>`);
    document.getElementById('dx').onclick=closeDrawer;
    document.getElementById('da')?.addEventListener('click',()=>{closeDrawer();approve(id);});
  }

  function production(el){
    el.innerHTML=`<section class="page-head"><div class="page-head-text"><div class="eyebrow">التصنيع</div><h2>تنفيذ أوامر الإنتاج</h2><p>يتم احتساب احتياجات المواد من قائمة المواد لكل منتج. يجب صرف المواد قبل بدء الإنتاج، ولا يمكن استلام المنتج التام إلا بعد اكتمال الإنتاج.</p></div><div class="page-actions"><a class="btn btn-secondary" href="${href('bom')}">إعداد BOM</a><a class="btn btn-secondary" href="${href('inventory')}">المخزون</a></div></section><section class="card"><div class="table-wrap"><table><thead><tr><th>أمر الإنتاج</th><th>المصدر</th><th>المنتج</th><th>الكمية</th><th>المواد</th><th>التسليم</th><th>الحالة</th><th></th></tr></thead><tbody>${state.productionOrders.map(m=>`<tr><td><div class="table-title code-ltr">${m.id}</div></td><td class="code-ltr">${m.salesOrderId}</td><td>${esc(p(m.productId).name)}</td><td>${m.qty}</td><td>${m.materialsIssued?'<span class="status issued">تم الصرف</span>':`<span class="status ${ready(m)?'ready':'shortage'}">${ready(m)?'متاحة':'عجز'}</span>`}</td><td>${df(m.dueDate)}</td><td><span class="status ${sc(m.status)}">${status(m.status)}</span></td><td><button class="btn btn-sm btn-secondary" data-vm="${m.id}">فتح</button></td></tr>`).join('')}</tbody></table></div></section>`;
    document.querySelectorAll('[data-vm]').forEach(x=>x.onclick=()=>showMO(x.dataset.vm));
  }
  function showMO(id){
    const m=mo(id), r=req(m), ok=ready(m), acts=[];
    if(!m.materialsIssued&&['Ready','Blocked'].includes(m.status)) acts.push(`<button class="btn btn-primary" id="mi" ${can('issue')?'':'disabled'}>صرف المواد</button>`);
    if(m.materialsIssued&&m.status==='Ready') acts.push(`<button class="btn btn-primary" id="ms" ${can('start')?'':'disabled'}>بدء الإنتاج</button>`);
    if(m.status==='In Production') acts.push(`<button class="btn btn-success" id="mcpl" ${can('complete')?'':'disabled'}>إتمام الإنتاج</button>`);
    if(m.status==='Completed'&&!m.received) acts.push(`<button class="btn btn-success" id="mrec" ${can('receive')?'':'disabled'}>استلام المنتج التام</button>`);
    openDrawer(`<div class="drawer-head"><div><h3 class="code-ltr">${m.id}</h3><p><span class="code-ltr">${m.salesOrderId}</span> · ${esc(p(m.productId).name)}</p></div><button class="modal-close" id="dx">×</button></div><div class="drawer-body"><div class="detail-section"><div class="workflow"><div class="workflow-step done">أمر بيع معتمد</div><span class="workflow-arrow">‹</span><div class="workflow-step ${m.materialsIssued?'done':'active'}">صرف المواد</div><span class="workflow-arrow">‹</span><div class="workflow-step ${m.status==='In Production'?'active':['Completed','Received'].includes(m.status)?'done':''}">الإنتاج</div><span class="workflow-arrow">‹</span><div class="workflow-step ${m.status==='Received'?'done':m.status==='Completed'?'active':''}">استلام التام</div></div></div><div class="detail-section"><h4>احتياجات المواد</h4><div class="material-list">${r.map(x=>`<div class="material-row"><div><strong>${esc(p(x.productId).name)}</strong><span><span class="code-ltr">${x.productId}</span> · المتاح ${x.available}</span></div><div class="qty-pill ${x.available<x.required?'short':''}">المطلوب ${x.required}</div></div>`).join('')}</div>${!ok&&!m.materialsIssued?'<div class="callout" style="margin-top:10px"><div class="call-icon">!</div><div><strong>عجز المواد يمنع بدء الإنتاج</strong><span>قم بزيادة المخزون قبل صرف المواد.</span></div></div>':''}</div><div class="detail-section"><h4>التنفيذ</h4>${progress(m)}<div style="display:grid;gap:8px;margin-top:14px">${acts.join('')||'<div class="table-sub">لا توجد إجراءات إضافية مطلوبة.</div>'}</div></div></div>`);
    document.getElementById('dx').onclick=closeDrawer;
    document.getElementById('mi')?.addEventListener('click',()=>issue(id));
    document.getElementById('ms')?.addEventListener('click',()=>start(id));
    document.getElementById('mcpl')?.addEventListener('click',()=>complete(id));
    document.getElementById('mrec')?.addEventListener('click',()=>receive(id));
  }
  function issue(id){
    if(!can('issue')) return toast('صلاحيات الدور','اختر دور أمين المخزن.','error');
    const m=mo(id), r=req(m), sh=r.filter(x=>x.available<x.required);
    if(sh.length){ m.status='Blocked'; save(); showMO(id); return toast('عجز في المواد',`يوجد عجز في ${sh.length} مكوّن/مكونات.`,'error'); }
    r.forEach(x=>{inv(x.productId).qty-=x.required;movement(x.productId,'Material issue',-x.required,m.id);});
    m.materialsIssued=true; m.status='Ready'; activity('تم صرف المواد',`تم صرف المواد إلى ${m.id}.`,'INV'); save(); showMO(id); toast('تم صرف المواد',`${m.id} جاهز لبدء الإنتاج.`,'success');
  }
  function start(id){
    if(!can('start')) return toast('صلاحيات الدور','اختر دور مشرف الإنتاج.','error');
    const m=mo(id); if(!m.materialsIssued) return toast('الإجراء متوقف','يجب صرف المواد أولاً.','error');
    m.status='In Production'; activity('بدأ الإنتاج',`${m.id} انتقل إلى حالة قيد الإنتاج.`,'MO'); save(); showMO(id); toast('بدأ الإنتاج',m.id,'success');
  }
  function complete(id){
    if(!can('complete')) return toast('صلاحيات الدور','اختر دور مشرف الإنتاج.','error');
    const m=mo(id); if(m.status!=='In Production') return;
    m.status='Completed'; m.producedQty=m.qty; movement(m.productId,'Production completion',m.qty,m.id); activity('اكتمل الإنتاج',`${m.id} تم إكماله.`,'MO'); save(); showMO(id); toast('اكتمل الإنتاج','جاهز لاستلام المنتج التام في المخزون.','success');
  }
  function receive(id){
    if(!can('receive')) return toast('صلاحيات الدور','اختر دور أمين المخزن.','error');
    const m=mo(id); if(m.status!=='Completed') return toast('تعذر الاستلام','يجب إتمام الإنتاج أولاً.','error');
    inv(m.productId).qty+=m.producedQty; m.received=true; m.status='Received'; movement(m.productId,'Finished goods receipt',m.producedQty,m.id); activity('تم استلام المنتج التام',`تم استلام ${m.producedQty} × ${p(m.productId).name}.`,'INV'); save(); showMO(id); toast('تم استلام المنتج التام','تم تحديث المخزون وسجل التدقيق.','success');
  }

  function boms(el){
    const fg=state.products.filter(x=>x.type==='finished');
    el.innerHTML=`<section class="page-head"><div class="page-head-text"><div class="eyebrow">البيانات الهندسية</div><h2>قوائم المواد BOM</h2><p>إدارة قائمة المكونات أحادية المستوى المستخدمة لحساب احتياجات المواد الخام لكل أمر إنتاج.</p></div><div class="page-actions"><button class="btn btn-primary" id="edit-bom">تعديل قائمة المواد المحددة</button></div></section><div class="grid grid-3"><section class="card"><div class="card-head"><div><h3>المنتجات المُصنَّعة</h3><p>اختر منتجاً</p></div></div><div class="card-pad"><div class="kpi-list">${fg.map(x=>`<button data-bp="${x.id}" class="kpi-row" style="width:100%;border-left:0;border-right:0;border-top:0;background:transparent;text-align:right;cursor:pointer"><div class="kpi-symbol">FG</div><div class="kpi-main"><strong>${esc(x.name)}</strong><span class="code-ltr">${x.id}</span></div><div class="kpi-value">‹</div></button>`).join('')}</div></div></section><section class="card span-2" id="bd"></section></div>`;
    bomDetail();
    document.querySelectorAll('[data-bp]').forEach(x=>x.onclick=()=>{activeBom=x.dataset.bp;bomDetail();});
    document.getElementById('edit-bom').onclick=editBom;
  }
  function bomDetail(){
    const e=document.getElementById('bd'), b=bom(activeBom), pp=p(activeBom);
    e.innerHTML=`<div class="card-head"><div class="bom-header" style="width:100%"><div class="product-tile">FG</div><div class="bom-title"><h3>${esc(pp.name)}</h3><p><span class="code-ltr">${pp.id}</span> · قائمة مواد تصنيع أحادية المستوى</p></div><div class="bom-meta"><strong>المراجعة ${b.revision}</strong><span>${b.components.length} مكوّنات</span></div></div></div><div class="table-wrap"><table><thead><tr><th>المكوّن</th><th>الكود</th><th>الكمية / وحدة</th><th>وحدة القياس</th><th>المتاح</th><th>الحد الأدنى</th></tr></thead><tbody>${b.components.map(c=>`<tr><td><div class="table-title">${esc(p(c.productId).name)}</div></td><td class="code-ltr">${c.productId}</td><td>${c.qty}</td><td>${p(c.productId).uom}</td><td>${inv(c.productId).qty}</td><td>${inv(c.productId).min}</td></tr>`).join('')}</tbody></table></div><div class="detail-section"><div class="callout"><div class="call-icon">i</div><div><strong>قاعدة تصميم الـ MVP</strong><span>يدعم الإصدار الحالي BOM أحادي المستوى فقط. الـ BOM متعدد المستويات ومراجعات المنتجات ضمن مراحل مستقبلية.</span></div></div></div>`;
  }
  function editBom(){
    const b=bom(activeBom), raw=state.products.filter(x=>x.type==='raw');
    openModal(`<div class="modal-head"><div><h3>تعديل BOM · <span class="code-ltr">${activeBom}</span></h3><div class="table-sub">${esc(p(activeBom).name)}</div></div><button class="modal-close" id="mx">×</button></div><form id="bf"><div class="modal-body"><div id="ber" style="display:grid;gap:9px">${b.components.map(c=>row(c,raw)).join('')}</div><button type="button" class="btn btn-secondary" id="addc" style="margin-top:12px">＋ إضافة مكوّن</button></div><div class="modal-foot"><button type="button" class="btn btn-secondary" id="mc">إلغاء</button><button class="btn btn-primary">حفظ BOM</button></div></form>`);
    document.getElementById('mx').onclick=closeModal; document.getElementById('mc').onclick=closeModal;
    document.getElementById('addc').onclick=()=>{document.getElementById('ber').insertAdjacentHTML('beforeend',row({productId:raw[0].id,qty:1},raw));bindRm();};
    bindRm();
    document.getElementById('bf').onsubmit=e=>{e.preventDefault();b.components=[...e.target.querySelectorAll('.berow')].map(r=>({productId:r.querySelector('[name=component]').value,qty:+r.querySelector('[name=qty]').value})).filter(x=>x.qty>0);save();closeModal();bomDetail();toast('تم تحديث BOM','سيتم استخدام الكميات الجديدة عند حساب الاحتياجات.','success');};
  }
  function row(c,raw){ return `<div class="berow" style="display:grid;grid-template-columns:1fr 95px 34px;gap:8px"><select class="select" name="component">${raw.map(x=>`<option value="${x.id}" ${x.id===c.productId?'selected':''}>${x.id} · ${esc(x.name)}</option>`).join('')}</select><input class="select" type="number" min=".01" step=".01" name="qty" value="${c.qty}"><button type="button" class="modal-close rmrow">×</button></div>`; }
  function bindRm(){ document.querySelectorAll('.rmrow').forEach(x=>x.onclick=()=>{if(document.querySelectorAll('.berow').length>1)x.closest('.berow').remove();}); }

  function inventory(el){
    const raw=state.inventory.filter(i=>p(i.productId).type==='raw');
    el.innerHTML=`<section class="page-head"><div class="page-head-text"><div class="eyebrow">المخزن</div><h2>التحكم في المخزون</h2><p>الحفاظ على الأرصدة، تسجيل صرف المواد واستلام المنتجات التامة، مع سجل حركات قابل للتتبع والمراجعة.</p></div><div class="page-actions"><button class="btn btn-primary" id="adj">± تسوية مخزون</button></div></section><div class="grid grid-4">${metric('أصناف مواد خام',raw.length,'RM','متابعة في المخزن الرئيسي')}${metric('أقل من الحد الأدنى',lows(),'!','يتطلب متابعة',lows()?'warn':'up')}${metric('أنواع منتجات تامة',3,'FG','تصنيع حسب الطلب')}${metric('حركات مسجلة',state.movements.length,'MV','معاملات قابلة للتدقيق')}</div><div class="grid grid-2" style="margin-top:16px"><section class="card"><div class="card-head"><div><h3>أرصدة المخزون</h3><p>الكمية المتاحة حسب الصنف والموقع</p></div></div><div class="table-wrap"><table><thead><tr><th>المنتج</th><th>الموقع</th><th>المتاح</th><th>الحد الأدنى</th><th>الحالة</th></tr></thead><tbody>${state.inventory.map(i=>`<tr><td><div class="table-title">${esc(p(i.productId).name)}</div><div class="table-sub code-ltr">${i.productId}</div></td><td>${i.location}</td><td>${i.qty} ${p(i.productId).uom}</td><td>${i.min}</td><td>${p(i.productId).type==='finished'?'<span class="status approved">منتج تام</span>':`<span class="status ${i.qty<i.min?'shortage':'ready'}">${i.qty<i.min?'مخزون منخفض':'سليم'}</span>`}</td></tr>`).join('')}</tbody></table></div></section><section class="card"><div class="card-head"><div><h3>سجل الحركات</h3><p>أحدث معاملات المخزون</p></div><div class="head-right"><button class="btn btn-sm btn-secondary" id="mex">تصدير</button></div></div><div class="table-wrap"><table style="min-width:620px"><thead><tr><th>الحركة</th><th>المنتج</th><th>الكمية</th><th>المرجع</th><th>الوقت</th></tr></thead><tbody>${state.movements.slice(0,12).map(m=>`<tr><td><div class="table-title">${esc(movementName(m.type))}</div><div class="table-sub code-ltr">${m.id}</div></td><td>${esc(p(m.productId).name)}</td><td><strong style="color:${m.qty<0?'var(--danger)':'var(--success)'}">${m.qty>0?'+':''}${m.qty}</strong></td><td class="code-ltr">${m.reference}</td><td>${m.date}</td></tr>`).join('')}</tbody></table></div></section></div>`;
    document.getElementById('adj').onclick=adjust;
    document.getElementById('mex').onclick=()=>csv('inventory-movements-ar.csv',state.movements.map(m=>({'رقم الحركة':m.id,'التاريخ':m.date,'الصنف':p(m.productId).name,'نوع الحركة':movementName(m.type),'الكمية':m.qty,'المرجع':m.reference,'المستخدم':roleName(m.actor)})));
  }
  function adjust(){
    if(!can('adjust')) return toast('صلاحيات الدور','اختر دور أمين المخزن.','error');
    const raw=state.products.filter(x=>x.type==='raw');
    openModal(`<div class="modal-head"><div><h3>تسوية مخزون</h3><div class="table-sub">ينشئ حركة مخزون قابلة للتدقيق</div></div><button class="modal-close" id="mx">×</button></div><form id="af"><div class="modal-body"><div class="form-grid"><div class="form-field full"><label>المنتج</label><select name="productId">${raw.map(x=>`<option value="${x.id}">${x.id} · ${esc(x.name)}</option>`).join('')}</select></div><div class="form-field"><label>كمية التسوية</label><input type="number" step=".01" name="qty" required></div><div class="form-field"><label>المرجع</label><input name="reference" required></div><div class="form-field full"><label>السبب</label><input name="reason" required></div></div></div><div class="modal-foot"><button type="button" class="btn btn-secondary" id="mc">إلغاء</button><button class="btn btn-primary">ترحيل التسوية</button></div></form>`);
    document.getElementById('mx').onclick=closeModal; document.getElementById('mc').onclick=closeModal;
    document.getElementById('af').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),q=+f.get('qty'),pid=f.get('productId');inv(pid).qty+=q;movement(pid,`Stock adjustment · ${f.get('reason')}`,q,f.get('reference'));activity('تمت تسوية المخزون',`${p(pid).name}: ${q>0?'+':''}${q}.`,'INV');save();closeModal();render();toast('تم تحديث المخزون','تم تحديث الرصيد وسجل الحركات.','success');};
  }

  function reports(el){
    const st={}; state.productionOrders.forEach(m=>st[m.status]=(st[m.status]||0)+1);
    const cons={}; state.movements.filter(m=>m.type.startsWith('Material issue')).forEach(m=>cons[m.productId]=(cons[m.productId]||0)+Math.abs(m.qty));
    const mx=Math.max(...state.inventory.map(i=>i.qty),1);
    const pct=Math.round(state.productionOrders.filter(m=>['Completed','Received'].includes(m.status)).length/state.productionOrders.length*100);
    el.innerHTML=`<section class="page-head"><div class="page-head-text"><div class="eyebrow">التقارير</div><h2>التقارير التشغيلية</h2><p>يغطي نطاق تقارير الـ MVP توافر المخزون وحالة أوامر الإنتاج واستهلاك المواد.</p></div><div class="page-actions"><button class="btn btn-secondary" id="rex">⇩ تصدير لقطة البيانات</button></div></section><div class="grid grid-3"><section class="card card-pad"><div class="metric-label">توافر المخزون</div><div class="metric-value">${state.inventory.reduce((a,b)=>a+b.qty,0)}</div><div class="metric-sub">إجمالي الكمية عبر الأصناف المتابعة</div></section><section class="card card-pad"><div class="metric-label">إكمال الإنتاج</div><div class="metric-value">${pct}%</div><div class="metric-sub">أوامر مكتملة أو مستلمة</div></section><section class="card card-pad"><div class="metric-label">المواد المستهلكة</div><div class="metric-value">${Object.values(cons).reduce((a,b)=>a+b,0)}</div><div class="metric-sub">وحدات تم صرفها إلى الإنتاج</div></section></div><div class="grid grid-2" style="margin-top:16px"><section class="card"><div class="card-head"><div><h3>توافر المخزون</h3><p>الرصيد الحالي لكل صنف</p></div></div><div class="card-pad"><div class="bar-chart">${state.inventory.map(i=>`<div class="bar-row"><div class="bar-label">${esc(p(i.productId).name)}</div><div class="bar-track"><div class="bar-fill" style="width:${Math.max(2,i.qty/mx*100)}%"></div></div><div class="bar-value">${i.qty}</div></div>`).join('')}</div></div></section><section class="card"><div class="card-head"><div><h3>حالة الإنتاج</h3><p>مسار أوامر التصنيع</p></div></div><div class="card-pad"><div class="kpi-list">${Object.entries(st).map(([k,v])=>`<div class="kpi-row"><div class="kpi-symbol">MO</div><div class="kpi-main"><strong>${status(k)}</strong><span>${v} أمر</span></div><div class="kpi-value">${v}</div></div>`).join('')}</div></div></section></div><section class="card" style="margin-top:16px"><div class="card-head"><div><h3>استهلاك المواد</h3><p>الكميات المصروفة من حركات المخزون</p></div></div><div class="table-wrap"><table><thead><tr><th>المادة</th><th>الكود</th><th>المستهلك</th><th>وحدة القياس</th><th>الرصيد الحالي</th><th>الحد الأدنى</th></tr></thead><tbody>${Object.entries(cons).map(([pid,q])=>`<tr><td><div class="table-title">${esc(p(pid).name)}</div></td><td class="code-ltr">${pid}</td><td>${q}</td><td>${p(pid).uom}</td><td>${inv(pid).qty}</td><td>${inv(pid).min}</td></tr>`).join('')}</tbody></table></div></section>`;
    document.getElementById('rex').onclick=()=>csv('mrp-report-snapshot-ar.csv',state.inventory.map(i=>({'الكود':i.productId,'الاسم':p(i.productId).name,'النوع':p(i.productId).type==='raw'?'مادة خام':'منتج تام','الرصيد':i.qty,'الحد الأدنى':i.min,'الموقع':i.location})));
  }

  function csv(name,rows){
    if(!rows.length) return;
    const cols=Object.keys(rows[0]);
    const body=[cols.join(','),...rows.map(r=>cols.map(c=>`"${String(r[c]??'').replace(/"/g,'""')}"`).join(','))].join('\n');
    const csvText='\uFEFF'+body;
    const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([csvText],{type:'text/csv;charset=utf-8'})); a.download=name; a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),1000);
    toast('التصدير جاهز',name,'success');
  }

  document.addEventListener('DOMContentLoaded',()=>{ shell(); render(); });
})();

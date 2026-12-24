/* Nova engine v3 - kit. NOVA() expands short [en, ar] content into the full site + CRM shape. KIT.feat() builds an interactive feature. */
const P = a => a ? (Array.isArray(a) ? { en: a[0], ar: a[1] ?? a[0] } : a) : undefined;
const G = m => typeof m === 'number' ? { img: 'media/g' + m + '.webp' } : /\.(jpg|png)$/.test(m) ? { img: 'media/' + m } : { v: m };
function NOVA(o) {
 const X = o.crm, tr = { en: {}, ar: {} }, ctr = { en: {}, ar: {} };
 const put = (t, k, v) => { t.en[k] = v[0]; t.ar[k] = v[1] ?? v[0]; };
 Object.entries(o.t).forEach(([k, v]) => put(tr, k, v));
 put(tr, 'demoNote', o.note || [`A private demo by Nova Digital Foundry for ${o.name[0]}. Photos come from the business's public Google profile (enhanced), videos are free Pexels clips for display only, and reviews are real Google reviews.`, `نموذج تجريبي خاص من Nova Digital Foundry لصالح ${o.name[1]}. الصور من صفحة النشاط العامة على جوجل (بعد تحسينها)، ومقاطع الفيديو لقطات مجانية من Pexels للعرض فقط، والتقييمات حقيقية من جوجل.`]);
 Object.entries(X.w || {}).forEach(([k, v]) => put(ctr, k, v));
 const opt = a => a.map(x => ({ v: x[0], en: x[1], ar: x[2] ?? x[1] }));
 const TY = { s: 'select', n: 'number', d: 'date', t: 'text', a: 'textarea', h: 'times' };
 const fld = f => { const [k, ty, n, e = {}] = f, r = Object.assign({ k, type: TY[ty] }, P(n), e); if (ty === 's') r.opts = opt(e.opts); if (ty === 't') delete r.type; if (e.ph) r.ph = P(e.ph); return r; };
 const fill = (s, j, h) => s.replace(/\{(\w+)\}/g, (_, k) => k === 'name' ? j.name.split(' ')[0] : k === 'date' ? h.fmtD(j.date) : k === 'time' ? (j.time || '').replace(/^2([4-9])/, (_, n) => '0' + (n - 4)) : k === 'svc' ? h.svN(j) : k === 'id' ? j.id : k === 'left' ? h.money((+j.total || 0) - (+j.paid || 0)) : (h.fv(j, k) || '')).replace(/ +([,.،])/g, '$1');
 const L = h => h.lang === 'ar' ? 1 : 0;
 return {
  key: o.key, lang: 'en', name: P(o.name), sub: P(o.sub), title: P(o.title), look: o.look || {}, order: o.order,
  phone: o.phone, phoneShow: o.phone.replace(/^(\d{3})(\d{4})(\d{4})$/, '$1 $2 $3'), wa: '2' + o.phone,
  soc: o.soc, rating: o.rating, ratingTxt: { en: o.count + ' Google reviews', ar: o.count + ' تقييمًا على جوجل' },
  stats: o.stats.map(s => ({ v: s[0], va: ARV[s[0]] || s[0], en: s[1], ar: s[2] })), marquee: { en: o.marquee[0].split('|'), ar: o.marquee[1].split('|') },
  hero: Object.assign({ mode: 'cine' }, o.hero), big: o.big,
  cats: o.cats.map(c => Object.assign({ id: c[0] }, P(c[1]))),
  services: o.services.map(s => Object.assign({ id: s[0], cat: s[1] }, G(s[2]), P(s[3]), { dEn: s[4][0], dAr: s[4][1], meta: s[5] ? [P(s[5])] : null, incEn: s[6][0].split('|'), incAr: s[6][1].split('|') })),
  works: o.works.map(w => Object.assign({ v: w[0] }, P(w[1]), { sEn: w[2][0], sAr: w[2][1] })),
  wall: o.wall.map(w => Array.isArray(w) ? Object.assign(G(w[0]), P(w[1])) : G(w)),
  why: o.why.map(w => Object.assign(P(w[0]), { dEn: w[1][0], dAr: w[1][1] })),
  reviews: o.reviews.map(r => ({ n: r[0], en: r[1], ar: r[2] })),
  visit: { addr: P(o.visit.addr), hours: P(o.visit.hours), note: P(o.visit.note), q: o.visit.q, map: 'https://www.google.com/maps/search/?api=1&query=' + (o.visit.mapq ? encodeURIComponent(o.visit.mapq) : o.visit.q) },
  form: { svcLabel: P(o.form.label), svcReq: o.form.req, fields: o.form.fields.map(fld) },
  T: tr,
  crm: {
   prefix: X.prefix, start: X.start, money: X.money !== false, item: P(X.item), flow: X.flow.map(f => ({ id: f[0], en: f[1], ar: f[2] })), doneId: X.done, lostId: 'lost', lost: P(X.lost || ['Cancelled', 'ملغي']),
   kpi: X.kpi, kpiExtra: X.extra ? (I, h) => X.extra.map(([l, f]) => [l[L(h)], f(I)]) : null,
   sources: X.sources.split(' '), fields: X.fields.map(fld), blank: X.blank || {}, custCol: X.custCol,
   line: (j, h) => X.line ? X.line.map(k => k === 'svc' ? h.svN(j) : h.fv(j, k)).filter(Boolean).join(' · ') : h.svN(j),
   msgs: (j, h) => X.msgs.map(m => Object.assign({}, P(m[0]), { text: fill(m[1 + L(h)], j, h) })),
   follow: Object.assign({ days: X.follow[0] }, P(X.follow[1]), { msg: (j, h) => fill(X.follow[2 + L(h)], j, h) }),
   print: P(X.print), T: ctr,
   seed: X.seed.map(s => Object.assign({ name: s[0], phone: s[1], services: s[2].split('|').filter(Boolean), d: s[3], time: s[4], status: s[5], source: s[6], total: s[8] || 0, paid: s[9] || 0 }, s[7]))
  }
 };
}
const ARV = {"24 h": "24 ساعة", "A/C": "مكيّفة", "By hand": "يدوي", "1 of 1": "قطعة واحدة", "Eng. Yasser": "م. ياسر", "1870s": "1870", "Zamalek": "الزمالك", "Your name": "اسمك", "One": "واحد", "On": "التزام", "Two brothers": "شقيقان", "Open air": "هواء طلق", "One team": "فريق واحد", "Made": "تفصيل", "Villa 152": "فيلا 152", "Family": "عائلة", "Korba": "الكوربة", "Vet": "بيطري", "Dog cab": "تاكسي", "Private": "خاص", "Dokki": "الدقي", "Fri": "الجمعة", "Ahmed Orabi": "أحمد عرابي", "18K": "عيار 18", "9 PM": "9 م", "2 AM": "2 ص", "11 PM": "11 م", "12–11 PM": "12–11 م", "10 AM": "10 ص", "3 AM": "3 ص", "2–10 PM": "2–10 م", "12 AM": "12 ص", "4–9 PM": "4–9 م", "8 AM": "8 ص"};
const KIT = {
 feat(F) {
  const st = F.st || {};
  const mk = ctx => {
   const i = ctx.lang === 'ar' ? 1 : 0, tx = a => Array.isArray(a) ? (a[i] ?? a[0]) : a;
   const on = (k, v) => Array.isArray(st[k]) ? st[k].includes(v) : String(st[k]) === String(v);
   return { ctx, st, i, tx, $: ctx.$, $$: ctx.$$,
    lab: a => `<p class="k-l">${tx(a)}</p>`,
    seg: (k, opts) => `<div class="k-seg" role="group">${opts.map(o => `<button type="button" data-k="${k}" data-v="${o[0]}" class="${on(k, o[0]) ? 'on' : ''}" aria-pressed="${on(k, o[0])}">${tx(o[1])}</button>`).join('')}</div>`,
    thumbs: (k, opts, cls = '') => `<div class="k-th ${cls}" role="group">${opts.map(o => `<button type="button" data-k="${k}" data-v="${o[0]}" class="${on(k, o[0]) ? 'on' : ''}" aria-pressed="${on(k, o[0])}"><img src="media/${o[2]}" alt="" loading="lazy"><span>${tx(o[1])}</span></button>`).join('')}</div>`,
    sw: (k, opts) => `<div class="k-sw" role="group">${opts.map(o => `<button type="button" data-k="${k}" data-v="${o[0]}" class="${on(k, o[0]) ? 'on' : ''}" aria-pressed="${on(k, o[0])}" title="${tx(o[1])}"><i style="background:${o[2]}"></i><span>${tx(o[1])}</span></button>`).join('')}</div>`,
    num: (k, min, max, step = 1) => `<div class="k-num" data-num="${k}" data-min="${min}" data-max="${max}" data-step="${step}"><button type="button" data-d="-1" aria-label="-">−</button><b>${st[k]}</b><button type="button" data-d="1" aria-label="+">+</button></div>`,
    form: o => `<div class="k-form"><div class="k-2"><label><span>${tx(['Name', 'الاسم'])}</span><input id="kN" autocomplete="name"></label><label><span>${tx(['WhatsApp', 'واتساب'])}</span><input id="kP" dir="ltr" inputmode="tel" autocomplete="tel"></label></div>
     ${o.day !== false ? `<div class="k-2"><label><span>${tx(o.day || ['Day', 'اليوم'])}</span><input id="kD" type="date" min="${ctx.DB.off(0)}" value="${ctx.DB.off(o.def ?? 1)}"></label>${o.times ? `<label><span>${tx(['Time', 'الساعة'])}</span><select id="kT">${o.times.map(x => `<option>${x}</option>`).join('')}</select></label>` : ''}</div>` : ''}
     <button type="button" class="btn pri wide" id="kB">${tx(o.btn)}</button><p class="err" id="kE" hidden>${tx(['Please add your name and number.', 'يرجى كتابة الاسم ورقم الهاتف.'])}</p><div class="k-ok" id="kO" hidden></div></div>`
   };
  };
  return {
   render(ctx) { const k = mk(ctx); return `<div class="feat"><div class="head"><p class="kick">${k.tx(F.head[0])}</p><h2>${k.tx(F.head[1])}</h2><p class="lead">${k.tx(F.head[2])}</p></div>${F.html(k)}</div>`; },
   after(ctx) {
    const k = mk(ctx), root = ctx.$('#feature'), $ = ctx.$;
    const mark = key => ctx.$$('[data-k="' + key + '"]', root).forEach(b => { const v = b.dataset.v, y = Array.isArray(st[key]) ? st[key].includes(v) : String(st[key]) === v; b.classList.toggle('on', y); b.setAttribute('aria-pressed', y); });
    const draw = key => { F.draw && F.draw(k, key); };
    k.draw = draw; k.mark = mark;
    root.onclick = e => {
     const b = e.target.closest('[data-k]'), n = e.target.closest('[data-num] [data-d]');
     if (b) { const key = b.dataset.k, v = b.dataset.v; if (Array.isArray(st[key])) st[key] = st[key].includes(v) ? st[key].filter(x => x !== v) : [...st[key], v].slice(-(F.max?.[key] || 99)); else st[key] = v; mark(key); draw(key); }
     if (n) { const w = n.parentNode, key = w.dataset.num; st[key] = Math.max(+w.dataset.min, Math.min(+w.dataset.max, st[key] + n.dataset.d * w.dataset.step)); w.querySelector('b').textContent = st[key]; draw(key); }
    };
    F.bind && F.bind(k); draw();
    ctx.watch(root);
    const B = $('#kB'); if (B) B.onclick = () => {
     const n = $('#kN').value.trim(), ph = $('#kP').value.replace(/\D/g, ''), okN = n.length > 1, okP = ph.length >= 8;
     $('#kN').classList.toggle('bad', !okN); $('#kP').classList.toggle('bad', !okP); $('#kE').hidden = okN && okP; if (!okN || !okP) return;
     const it = ctx.DB.add(Object.assign({ name: n, phone: ph, date: $('#kD')?.value || ctx.DB.off(0), time: $('#kT')?.value || '', status: C.crm.flow[0].id, source: 'website' }, F.rec(k)));
     const m = `${k.tx(C.name.en ? [C.name.en, C.name.ar] : '')} · ${it.id}\n${n}\n${F.msg(k)}${$('#kD') ? '\n' + it.date + (it.time ? ' ' + it.time : '') : ''}`;
     $('#kO').hidden = false; $('#kO').innerHTML = `<b>✓ ${k.tx(['Received. Your reference is', 'تم الاستلام. رقم الطلب'])} <bdi>${it.id}</bdi></b><a class="btn ghost sm" target="_blank" rel="noopener" href="${ctx.wa(m)}">${k.tx(['Send on WhatsApp', 'إرسال على واتساب'])}</a>`;
    };
   }
  };
 }
};
/* Nova Lux: the short data shape for the bespoke sites */
const LX = o => Object.assign(NOVA(Object.assign({ stats: [], marquee: ['', ''], cats: [], works: [], wall: [], why: [], reviews: [], soc: [], t: {}, big: null }, o, { services: o.services.map(s => [s[0], 'x', 'x.webp', s[1], ['', ''], null, ['', '']]) })), { say: o.say });
const lxSay = (c, o) => { o.services.forEach((s, i) => { if (s[2]) c.services[i].say = P(s[2]); }); return c; };

;const O = {
 key: 'ar', name: ['Artilya Egypt', 'أرتيليا إيجيبت'], sub: ['Interior design and finishing', 'تصميم داخلي وتشطيب'], title: ['Artilya Egypt | Interior design and finishing', 'أرتيليا إيجيبت | تصميم داخلي وتشطيب'], phone: '01007373688', rating: 5, count: 32,
 services: [['flat', ['Apartment', 'شقة']], ['villa', ['Villa', 'فيلا']], ['shop', ['Shop or restaurant', 'محل أو مطعم']], ['office', ['Office', 'مكتب']]],
 visit: { addr: ['Al Mariouteya Axis, Al Haram, Giza', 'محور المريوطية، الهرم، الجيزة'], hours: ['12 to 8 PM, closed Friday', 'من 12 ظهرًا إلى 8 مساءً، والجمعة إجازة'], note: ['', ''], q: '29.9843211,31.1533077', mapq: 'Artilya Egypt Interior Design Decoration Giza' },
 form: { label: ['', ''], req: false, fields: [] },
 crm: {
  prefix: 'AR', start: 130, item: ['project', 'مشروع'], done: 'done', kpi: ['new', 'visit', 'draw', 'build'], flow: [['new', 'New request', 'طلب جديد'], ['visit', 'Site visit', 'معاينة'], ['draw', 'Drawing', 'التصميم'], ['build', 'On site', 'قيد التنفيذ'], ['done', 'Handed over', 'تم التسليم']],
  sources: 'website facebook instagram referral google repeat', custCol: 'place', line: ['svc', 'area'],
  fields: [['area', 'n', ['Size, m²', 'المساحة م²'], { card: 1 }], ['state', 's', ['Condition', 'الحالة'], { card: 1, opts: [['', '—'], ['bare', 'Bare concrete', 'على المحارة'], ['half', 'Half finished', 'نصف تشطيب'], ['old', 'To renovate', 'تجديد']] }], ['place', 't', ['Address', 'العنوان']], ['eng', 's', ['Engineer', 'المهندس'], { card: 1, opts: [['', '—'], ['1', 'Site engineer one', 'مهندس الموقع الأول'], ['2', 'Site engineer two', 'مهندس الموقع الثاني']] }], ['hand', 'd', ['Handover', 'موعد التسليم']]],
  w: { newItem: ['+ New project', '+ مشروع جديد'], v_board: ['Projects', 'المشروعات'], v_agenda: ['Site visits', 'المعاينات'], v_cust: ['Clients', 'العملاء'] },
  msgs: [[['Confirm the site visit', 'تأكيد المعاينة'], 'Hello {name}, our engineer will visit you {date} at {time} to measure the place.', 'أهلًا {name}، سيزورك المهندس {date} الساعة {time} لرفع مقاسات المكان.'], [['Drawings are ready', 'التصميمات جاهزة'], 'Hello {name}, the first drawings are ready. When would you like to go through them together?', 'أهلًا {name}، أول تصميمات جاهزة. متى تحب أن نراجعها معًا؟']],
  follow: [90, ['Check on the place', 'الاطمئنان بعد التسليم'], 'Hello {name}, three months since we handed over the keys. Is everything as you like it?', 'أهلًا {name}، مرت ثلاثة أشهر على التسليم. هل كل شيء كما تحب؟'], print: ['Project sheet', 'بيان المشروع'],
  seed: [['Tamer Hosny Ali', '01055503601', 'flat', 1, '14:00', 'visit', 'facebook', { area: 165, state: 'bare', place: 'Maadi', eng: '1' }, 0, 0], ['Rasha Kamel', '01055503602', 'villa', 3, '13:00', 'new', 'website', { area: 420, state: 'half', place: 'Sheikh Zayed' }, 0, 0], ['Mr. Fady Naguib', '01055503603', 'shop', -8, '16:00', 'draw', 'referral', { area: 210, state: 'old', place: 'New Cairo', eng: '2' }, 240000, 60000], ['Ola Shaheen', '01055503604', 'flat', -40, '15:00', 'build', 'instagram', { area: 190, state: 'bare', place: '6th of October', eng: '1', hand: 45 }, 780000, 420000], ['Walid Sabry', '01055503605', 'office', -95, '12:00', 'done', 'google', { area: 130, state: 'half', place: 'Dokki', eng: '2' }, 390000, 390000], ['Hanan Lotfy', '01055503606', 'flat', 2, '18:00', 'new', 'website', { area: 140, state: 'old', place: 'Haram' }, 0, 0]]
 }
};
const C = LX(O);
C.crm.seed.forEach(s => { if (s.hand) { const x = new Date(Date.now() + s.hand * 864e5); s.hand = new Date(x - x.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); } });
C.links = [['ig', 'https://www.instagram.com/artilya.egypt/', '@artilya.egypt'], ['fb', 'https://www.facebook.com/artilya.egypt', '']];
C.book = {
 title: ['A site visit from Artilya', 'معاينة من أرتيليا'], img: 'hallway', imgEnd: 'facade', mins: 60, okT: ['We will be there with the tape measure.', 'سنكون هناك ومعنا شريط القياس.'], okP: ['An engineer confirms on WhatsApp. The site visit costs nothing in this example.', 'يؤكد المهندس الموعد على واتساب. المعاينة مجانية في هذا المثال.'],
 kinds: [{ v: 'flat', n: ['Apartment', 'شقة'], a: ['An apartment', 'شقة'], img: 'hallway' }, { v: 'villa', n: ['Villa', 'فيلا'], a: ['A villa', 'فيلا'], img: 'living-p' }, { v: 'shop', n: ['Shop or restaurant', 'محل أو مطعم'], a: ['A shop or restaurant', 'محل أو مطعم'], img: 'facade' }, { v: 'office', n: ['Office', 'مكتب'], a: ['An office', 'مكتب'], img: 'lounge' }],
 states: [{ v: 'bare', n: ['Bare concrete', 'على المحارة'], a: ['still bare concrete', 'ما زالت على المحارة'] }, { v: 'half', n: ['Half finished', 'نصف تشطيب'], a: ['half finished', 'نصف تشطيب'] }, { v: 'old', n: ['To renovate', 'تجديد'], a: ['ready to be renewed', 'تحتاج إلى تجديد'] }],
 start: () => ({ m: 180, state: 'bare' }),
 steps: [
  { k: 'svc', type: 'tiles', t: ['What are we finishing?', 'ماذا سنشطّب؟'], get opts() { return C.book.kinds; } },
  { k: 'size', type: 'custom', t: ['How big, and in what state?', 'ما المساحة والحالة؟'], img: 'hallway-line', sum: (v, a) => { const s = C.book.states.find(o => o.v === v.state); return [`${v.m} m², ${s.n[0].toLowerCase()}`, `${v.m} م²، ${s.n[1]}`]; },
   html: (v, a) => `<div class="szb"><span id="szn">${v.m}</span> <small>${a.tx(['m²', 'م²'])}</small></div><input class="sl" id="szr" type="range" min="40" max="800" step="10" value="${v.m}" aria-label="${a.tx(['Size', 'المساحة'])}"><p class="szs">${a.tx(['As it is today', 'حالته اليوم'])}</p><div class="szo">${C.book.states.map(o => `<button type="button" data-z="${o.v}" class="${o.v === v.state ? 'on' : ''}">${a.tx(o.n)}</button>`).join('')}</div>`,
   bind: (el, v, a) => { el.querySelector('#szr').oninput = e => { v.m = +e.target.value; el.querySelector('#szn').textContent = v.m; a.sync(); }; el.onclick = e => { const b = e.target.closest('[data-z]'); if (b) { v.state = b.dataset.z; a.redraw(); } }; } },
  { k: 'when', type: 'when', t: ['When can we come and measure?', 'متى نأتي للقياس؟'], img: 'bath-line', open: [12, 20], every: 60, closed: [5], days: 45, cap: 1, notice: 180 },
  { type: 'me', t: ['Who opens the door?', 'من سيستقبلنا؟'], img: 'bath', extra: [{ k: 'place', n: ['Address of the place', 'عنوان المكان'], wide: 1 }] }],
 rec: v => ({ area: v.m, state: v.state, place: v.place || '' }),
 pass: (it, a) => `<div class="sheet"><div class="dr"><img src="media/hallway-line-m.webp" alt=""></div><dl><div class="lgx">${document.querySelector('.foot svg').outerHTML}</div><div><dt>${a.tx(['Client', 'العميل'])}</dt><dd>${a.esc(it.name)}</dd></div><div><dt>${a.tx(['Site visit', 'المعاينة'])}</dt><dd>${a.dShort(it.date)}, ${a.tm(it.time)}</dd></div><div><dt>${a.tx(['Place', 'المكان'])}</dt><dd>${a.tx(C.book.kinds.find(o => o.v === it.services[0])?.n || '')}</dd></div><div><dt>${a.tx(['Size', 'المساحة'])}</dt><dd>${it.area} ${a.tx(['m²', 'م²'])}</dd></div></dl></div>`
};

;/* Nova engine v2 - demo store in the browser (localStorage). Website requests land in the CRM at once. */
const DB = (() => {
 const K = (C.key || 'demo') + '2_', day = 864e5;
 const iso = d => { const x = new Date(d); return new Date(x.getTime() - x.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };
 const off = n => iso(Date.now() + n * day);
 const get = k => { try { return JSON.parse(localStorage.getItem(K + k)) || []; } catch (e) { return []; } };
 const put = (k, v) => localStorage.setItem(K + k, JSON.stringify(v));
 const P = C.crm.prefix || 'B', N0 = C.crm.start || 1200;
 function seed() {
  if (localStorage.getItem(K + 'seeded')) return;
  const items = (C.crm.seed || []).map((r, i) => {
   const o = Object.assign({ services: [], status: C.crm.flow[0].id, source: 'walkin', notes: '', total: 0, paid: 0, time: '' }, r);
   o.id = P + (N0 + i); o.date = off(r.d || 0); o.created = off((r.d || 0) - (r.c ?? 2)); delete o.d; delete o.c;
   if (o.status === C.crm.doneId) o.doneOn = o.date;
   if (r.fu) { o.followed = o.date; delete o.fu; }
   return o;
  });
  put('items', items); localStorage.setItem(K + 'seeded', '1');
 }
 seed();
 return {
  iso, off,
  items: () => get('items'),
  save: v => put('items', v),
  add(o) { const a = get('items'); const n = Object.assign({ id: P + (N0 + a.length + 40 + Math.floor(Math.random() * 50)), created: iso(Date.now()), status: C.crm.flow[0].id, total: 0, paid: 0, notes: '', services: [] }, o); a.unshift(n); put('items', a); return n; },
  reset() { Object.keys(localStorage).filter(k => k.startsWith(K)).forEach(k => localStorage.removeItem(k)); seed(); }
 };
})();

;/* Nova Lux 2 core. Page text is English in the HTML with its Arabic beside it in data-ar. Booking lives in book.js. */
document.documentElement.classList.add('js');
const LUX = (() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const H = document.documentElement, LK = C.key + '_lang', still = matchMedia('(prefers-reduced-motion:reduce)').matches;
let lang = new URLSearchParams(location.search).get('lang') || localStorage.getItem(LK) || 'en'; if (lang !== 'ar') lang = 'en';
const hooks = [], scenes = [], tx = a => Array.isArray(a) ? a[lang === 'ar' ? 1 : 0] : a, nm = o => o ? (lang === 'ar' ? o.ar ?? o.en : o.en) : '';
const wa = m => `https://wa.me/${C.wa}?text=${encodeURIComponent(m)}`;
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/* dates and times in both languages */
const loc = () => lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB';
const day = (d, o = { weekday: 'long', day: 'numeric', month: 'long' }) => d === DB.off(0) && !o.plain ? tx(['today', 'اليوم']) : d === DB.off(1) && !o.plain ? tx(['tomorrow', 'غدًا']) : new Date(d + 'T12:00').toLocaleDateString(loc(), o.plain ? { weekday: 'long', day: 'numeric', month: 'long' } : o);
const tm = t => { if (!t) return ''; let [h, m] = t.split(':').map(Number); h %= 24; return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? tx(['AM', 'ص']) : tx(['PM', 'م'])}`; };

/* the brand's real social pages, wherever the page asks for them */
const IC = {
 ig: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r=".9" fill="currentColor" stroke="none"/>',
 fb: '<path d="M14.5 21v-7.6h2.7l.5-3.2h-3.2V8.300c0-1 .4-1.700 1.800-1.700h1.500V3.800c-.4 0-1.300-.1-2.300-.1-2.400 0-3.900 1.400-3.900 4v2.500H9v3.200h2.600V21"/>',
 tt: '<path d="M14 3v11.800a3.600 3.600 0 1 1-3.600-3.600M14 3c.3 2.700 2.200 4.600 5 4.800"/>',
 wa: '<path d="M3.600 20.400l1.200-4.300a8.400 8.400 0 1 1 3.200 3.100z"/><path d="M8.900 8.200c.3-.6.6-.6.9-.6h.6c.2 0 .4.1.6.5l.7 1.600c.1.3 0 .5-.2.7l-.5.6c.7 1.300 1.700 2.200 3.100 2.800l.7-.8c.2-.2.4-.3.7-.2l1.600.8c.3.2.4.3.4.6 0 1-.9 1.900-1.900 1.900-3 0-7-3.600-7-6.600 0-.5.1-.9.3-1.300z" fill="currentColor" stroke="none"/>',
 map: '<path d="M12 21.200c4.400-4.600 6.600-8.200 6.600-11.100A6.600 6.600 0 0 0 5.400 10.100c0 2.900 2.200 6.500 6.600 11.100z"/><circle cx="12" cy="10" r="2.400"/>'
};
const SN = { ig: ['Instagram', 'إنستجرام'], fb: ['Facebook', 'فيسبوك'], tt: ['TikTok', 'تيك توك'], wa: ['WhatsApp', 'واتساب'], map: ['Google Maps', 'خرائط جوجل'] };
const social = () => $$('[data-soc]').forEach(e => { const L = [...C.links, ['wa', wa(tx(['Hello, I have a question.', 'السلام عليكم، لدي سؤال.']))], ['map', C.visit.map]]; e.innerHTML = L.map(([k, u, h]) => `<a href="${u}" target="_blank" rel="noopener" aria-label="${tx(SN[k])}${h ? ' ' + h : ''}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg><span>${tx(SN[k])}</span></a>`).join(''); });

/* language */
function split(el) {
 let i = 0; const walk = n => { [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(w => { if (!w) return; if (/^\s+$/.test(w)) { f.append(' '); return; } const s = document.createElement('span'), t = document.createElement('i'); s.className = 'w'; t.style.setProperty('--i', i++); t.textContent = w; s.append(t); f.append(s); }); c.replaceWith(f); } else if (c.nodeType === 1 && c.tagName !== 'SVG') walk(c); }); };
 walk(el);
}
function setLang(l) {
 lang = l; H.lang = l; H.dir = l === 'ar' ? 'rtl' : 'ltr'; localStorage.setItem(LK, l);
 $$('[data-ar]').forEach(e => { if (e._en === undefined) e._en = e.innerHTML; e.innerHTML = l === 'ar' ? e.dataset.ar : e._en; if (e.hasAttribute('data-split')) split(e); });
 [['alt', 'arAlt'], ['aria-label', 'arLabel'], ['placeholder', 'arPh']].forEach(([a, d]) => $$(`[data-${d.replace(/[A-Z]/g, c => '-' + c.toLowerCase())}]`).forEach(e => { const k = '_' + d; if (e[k] === undefined) e[k] = e.getAttribute(a) || ''; e.setAttribute(a, l === 'ar' ? e.dataset[d] : e[k]); }));
 $$('[data-lang]').forEach(b => { b.textContent = l === 'ar' ? 'English' : 'العربية'; b.lang = l === 'ar' ? 'en' : 'ar'; });
 document.title = nm(C.title); $$('[data-crm]').forEach(a => a.href = 'crm.html?lang=' + l); $$('[data-wa]').forEach(a => a.href = wa(tx(a.dataset.wa ? JSON.parse(a.dataset.wa) : ['Hello, I have a question.', 'السلام عليكم، لدي سؤال.'])));
 social(); hooks.forEach(f => f(l)); requestAnimationFrame(tick);
}

/* reveals and films */
const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } }), { rootMargin: '0px 0px -9% 0px', threshold: .05 });
const watch = (r = document) => $$('[data-rv],[data-split],[data-img],[data-line]', r).forEach(e => seen.observe(e));
const film = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) { if (!v.src && v.dataset.src) v.src = innerWidth < 900 ? v.dataset.src.replace('.mp4', '-m.mp4') : v.dataset.src; if (!still) v.play().catch(() => {}); } else v.pause(); }), { rootMargin: '220px 0px' });
const films = (r = document) => $$('video[data-src]', r).forEach(v => { v.muted = true; v.loop = true; v.playsInline = true; film.observe(v); });

/* scroll scenes: smoothed progress, no hijacked scrolling */
function scene(el, fn, { pin = true } = {}) { if (typeof el === 'string') el = $(el); if (!el) return; scenes.push({ el, fn, pin, p: -1 }); }
let run = false, lastY = -1;
const goal = s => { const r = s.el.getBoundingClientRect(), v = innerHeight; return s.pin ? Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - v))) : Math.min(1, Math.max(0, (v - r.top) / (v + r.height))); };
function tick() {
 let busy = false; for (const s of scenes) { const g = goal(s); if (s.p < 0 || still) s.p = g; else { const d = g - s.p; if (Math.abs(d) > .0004) { s.p += d * .11; busy = true; } else s.p = g; } if (s.l !== s.p) { s.l = s.p; s.fn(s.p); } }
 run = busy; if (busy) requestAnimationFrame(tick);
}
const kick = () => { if (!run) { run = true; requestAnimationFrame(tick); } };
$$('[data-par]').forEach(e => scene(e.parentElement, p => { e.style.transform = `translate3d(0,${((p - .5) * -100 * e.dataset.par).toFixed(2)}%,0) scale(${1 + Math.abs(e.dataset.par)})`; }, { pin: false }));
const top = $('.top'), bar = $('.pbar');
const nearBook = () => { const b = $('#book'); if (!b) return false; const r = b.getBoundingClientRect(); return r.top < innerHeight * .75 && r.bottom > 120; };
addEventListener('scroll', () => { const y = scrollY; if (top) { top.classList.toggle('solid', y > innerHeight * .7); top.classList.toggle('hide', y > lastY + 4 && y > 300 && !H.classList.contains('menu-on')); if (y < lastY - 4) top.classList.remove('hide'); } if (bar) bar.classList.toggle('on', y > innerHeight * .6 && !nearBook()); lastY = y; kick(); }, { passive: true });
addEventListener('resize', () => { scenes.forEach(s => s.l = undefined); kick(); });
const to = s => { const e = typeof s === 'string' ? $(s) : s; if (e) e.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' }); };

/* menu, links, language and every booking button */
const mb = $('#menuBtn'), setMenu = o => { H.classList.toggle('menu-on', o); mb.setAttribute('aria-expanded', o); };
if (mb) { mb.onclick = () => setMenu(!H.classList.contains('menu-on')); $$('.menu nav a').forEach((a, i) => a.style.setProperty('--n', i)); }
document.addEventListener('click', e => {
 const bk = e.target.closest('[data-book]'); if (bk) { e.preventDefault(); if (mb) setMenu(false); BK.open(bk.dataset.book ? JSON.parse(bk.dataset.book) : {}); return; }
 const a = e.target.closest('a[href^="#"]'); if (a && a.getAttribute('href').length > 1) { e.preventDefault(); if (mb) setMenu(false); to(a.getAttribute('href')); }
 const l = e.target.closest('[data-lang]'); if (l) { setLang(lang === 'ar' ? 'en' : 'ar'); watch(); }
 const v = e.target.closest('[data-view]'); if (v) openView(v);
});

/* photo viewer */
let V, set = [], at = 0;
function openView(el) {
 if (!V) { V = document.createElement('div'); V.className = 'view'; V.setAttribute('role', 'dialog'); V.innerHTML = '<img alt=""><p></p><button class="x" aria-label="Close">×</button><button class="p" aria-label="Previous">←</button><button class="n" aria-label="Next">→</button>'; document.body.append(V); V.onclick = e => { const c = e.target.className; if (c === 'p') show(-1); else if (c === 'n') show(1); else if (e.target.tagName !== 'IMG') V.classList.remove('on'); }; let sx = 0; V.addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true }); V.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 50) show((d < 0 ? 1 : -1) * (lang === 'ar' ? -1 : 1)); }); }
 set = $$(`[data-view="${el.dataset.view}"]`); at = set.indexOf(el); V.classList.add('on'); show(0);
}
function show(d) { at = (at + d + set.length) % set.length; const e = set[at], im = e.tagName === 'IMG' ? e : $('img', e), i = $('img', V); i.classList.add('sw'); setTimeout(() => { i.src = e.dataset.full || im.currentSrc || im.src; i.alt = im.alt; $('p', V).textContent = im.alt; i.onload = () => i.classList.remove('sw'); }, d ? 260 : 0); }
addEventListener('keydown', e => { if (e.key === 'Escape') { V?.classList.remove('on'); if (mb) setMenu(false); } if (V?.classList.contains('on')) { if (e.key === 'ArrowRight') show(lang === 'ar' ? -1 : 1); if (e.key === 'ArrowLeft') show(lang === 'ar' ? 1 : -1); } });

/* map waits until it is near, then fades in */
const mp = $('.map iframe'); if (mp) new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); mp.onload = () => mp.classList.add('on'); mp.src = `https://www.google.com/maps?q=${C.visit.q}&z=16&output=embed&hl=${lang}`; } }, { rootMargin: '400px' }).observe(mp);

function start() {
 setLang(lang); films();
 const first = !H.classList.contains('seen'), hold = first && !still ? 1500 : 0; try { sessionStorage.setItem(C.key + '_in', 1); } catch {}
 let gone = false; const go = () => { if (gone) return; gone = true; H.classList.add('ready'); watch(); tick(); };
 if (!first) return go();
 /* the intro stays until the first photograph is ready, but never longer than about three seconds */
 const im = $('main img'), later = () => setTimeout(go, Math.max(0, hold - performance.now())); (im?.decode ? im.decode() : Promise.resolve()).then(later, later); setTimeout(go, Math.max(hold - performance.now(), 3000));
}
return { $, $$, day, tm, loc, tx, nm, wa, esc, scene, hooks, to, watch, films, start, still, tick: kick, get lang() { return lang; } };
})();

;/* Nova Concierge: a full-screen, step by step booking. Each site describes its own steps in C.book; times taken in the dashboard are never offered twice. */
const BK = (() => {
const { $, $$, tx, tm, loc, nm, wa, esc, still } = LUX, B = C.book, MY = C.key + '_my';
const T = {
 next: ['Continue', 'متابعة'], send: ['Confirm booking', 'تأكيد الحجز'], back: ['Back', 'رجوع'], close: ['Close booking', 'إغلاق الحجز'], step: ['Step', 'خطوة'], of: ['of', 'من'],
 name: ['Your name', 'الاسم'], phone: ['WhatsApp number', 'رقم واتساب'], note: ['Anything we should know? (optional)', 'هل هناك ما نحتاج أن نعرفه؟ (اختياري)'], bad: ['Please add your name and a number we can reach.', 'من فضلك اكتب اسمك ورقمًا نصل إليك عليه.'],
 parts: [['Morning', 'صباحًا'], ['Afternoon', 'بعد الظهر'], ['Evening', 'مساءً'], ['Late', 'ليلًا']], pickD: ['Choose a day', 'اختر اليوم'], none: ['No times left on this day. Please choose another.', 'لا توجد مواعيد متاحة في هذا اليوم. اختر يومًا آخر.'],
 inn: ['Arrive', 'الوصول'], out: ['Leave', 'المغادرة'], nights: [n => n === 1 ? '1 night' : n + ' nights', n => n === 1 ? 'ليلة واحدة' : n === 2 ? 'ليلتان' : n <= 10 ? n + ' ليالٍ' : n + ' ليلة'], min: [n => `The shortest stay is ${n} nights.`, n => `أقل مدة إقامة ${n === 2 ? 'ليلتان' : n + ' ليالٍ'}.`],
 okW: ['Send on WhatsApp', 'إرسال على واتساب'], ics: ['Add to calendar', 'إضافة إلى التقويم'], dir: ['Directions', 'الاتجاهات'], ref: ['Reference', 'رقم الحجز'], hello: ['Hello, a new booking from the website', 'السلام عليكم، حجز جديد من الموقع'],
 mine: ['Your booking', 'حجزك'], change: ['Change the time', 'تغيير الموعد'], cancel: ['Cancel booking', 'إلغاء الحجز'], sure: ['Tap again to cancel it', 'اضغط مرة أخرى للإلغاء'], gone: ['Your booking has been cancelled.', 'تم إلغاء حجزك.'], again: ['Book again', 'حجز جديد'],
 okT: B.okT || ['It is yours.', 'تم الحجز.'], okP: B.okP || ['We will confirm on WhatsApp shortly. Nothing is paid online.', 'سنؤكد الموعد على واتساب قريبًا. لا يوجد دفع إلكتروني.']
};
let R, v = {}, i = 0, S = [], last, editing = null, mon = null, isOpen = false;
const iso = d => { const x = new Date(d); return new Date(x - x.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); }, add = (s, n) => iso(new Date(s + 'T12:00').getTime() + n * 864e5), today = () => DB.off(0);
const dLong = d => new Date(d + 'T12:00').toLocaleDateString(loc(), { weekday: 'long', day: 'numeric', month: 'long' }), dShort = d => new Date(d + 'T12:00').toLocaleDateString(loc(), { weekday: 'short', day: 'numeric', month: 'short' });
const steps = () => (typeof B.steps === 'function' ? B.steps(v) : B.steps).filter(s => !s.when || s.when(v));
const opts = s => typeof s.opts === 'function' ? s.opts(v) : s.opts, opt = (s, x) => opts(s).find(o => o.v === x);
const clean = o => { const { v: a, id, status, created, followed, doneOn, source, services, total, paid, ...r } = o; return r; };
/* the visitor's own answers come first; the saved record only fills the gaps */
const back = it => ({ ...clean(it), ...(it.v || {}), date: it.date, time: it.time, out: it.out, name: it.name, phone: it.phone, notes: it.notes, svc: it.v?.svc ?? it.services?.[0] });

/* ---------- free times ---------- */
const mm = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; }, hh = x => `${String(Math.floor(x / 60)).padStart(2, '0')}:${String(x % 60).padStart(2, '0')}`;
function slots(s, d) {
 const dow = new Date(d + 'T12:00').getDay(); if (!d || (s.closed || []).includes(dow) || d < today()) return [];
 let L; if (s.list) L = typeof s.list === 'function' ? s.list(v, d, dow) : s.list; else { const [a, b] = typeof s.open === 'function' ? s.open(dow, v) : s.open; L = []; for (let x = a * 60; x < b * 60; x += s.every || 30) L.push(hh(x)); }
 const now = new Date(), nowM = d === today() ? now.getHours() * 60 + now.getMinutes() + (s.notice ?? 45) : -1, items = DB.items();
 return L.filter(t => mm(t) > nowM).map(t => ({ t, free: items.filter(j => j.date === d && j.time === t && j.status !== 'lost' && j.id !== editing && (!s.same || s.same(j, v))).length < (s.cap || 1) }));
}
const nightsTaken = s => { const set = new Set(); DB.items().filter(j => j.status !== 'lost' && j.out && j.id !== editing && (!s.same || s.same(j, v))).forEach(j => { for (let d = j.date; d < j.out; d = add(d, 1)) set.add(d); }); return set; };

/* ---------- step bodies ---------- */
const tile = (s, o, n) => { const on = s.multi ? (v[s.k] || []).includes(o.v) : v[s.k] === o.v; return `<button type="button" class="bk-o ${on ? 'on' : ''}" data-o="${o.v}" aria-pressed="${on}" style="--n:${n}">${o.img && s.type === 'tiles' ? `<span class="bk-oi"><img src="media/${o.img}-m.webp" alt="" loading="lazy"></span>` : ''}<span class="bk-ot"><b>${tx(o.n)}</b>${o.d ? `<small>${tx(o.d)}</small>` : ''}</span>${o.tag ? `<em>${tx(o.tag)}</em>` : '<i aria-hidden="true"></i>'}</button>`; };
function month(m, cell) {
 const a = new Date(m + 'T12:00'), first = (a.getDay() + 1) % 7, n = new Date(a.getFullYear(), a.getMonth() + 1, 0).getDate();
 return `<div class="bk-m"><p>${a.toLocaleDateString(loc(), { month: 'long', year: 'numeric' })}</p><div class="bk-w">${[6, 0, 1, 2, 3, 4, 5].map(k => `<span>${new Date(2026, 0, 4 + k).toLocaleDateString(loc(), { weekday: 'short' })}</span>`).join('')}</div><div class="bk-d">${'<i></i>'.repeat(first)}${Array.from({ length: n }, (_, k) => cell(m.slice(0, 8) + String(k + 1).padStart(2, '0'), k + 1)).join('')}</div></div>`;
}
const nav = max => `<div class="bk-nav"><button type="button" data-mv="-1" aria-label="${tx(T.back)}" ${mon.slice(0, 7) <= today().slice(0, 7) ? 'disabled' : ''}>←</button><button type="button" data-mv="1" aria-label="${tx(T.next)}" ${mon.slice(0, 7) >= max.slice(0, 7) ? 'disabled' : ''}>→</button></div>`;
const body = {
 list: s => `<div class="bk-l ${s.type}">${opts(s).map((o, n) => tile(s, o, n)).join('')}</div>`,
 when(s) {
  const max = add(today(), s.days || 60);
  if (!v.date) for (let d = today(); d <= max; d = add(d, 1)) if (slots(s, d).some(x => x.free)) { v.date = d; break; }
  if (!mon) mon = (v.date || today()).slice(0, 7) + '-01';
  const L = slots(s, v.date), G = [[], [], [], []]; L.forEach(x => { const h = +x.t.split(':')[0]; G[h < 12 ? 0 : h < 17 ? 1 : h < 21 ? 2 : 3].push(x); });
  const cell = (d, k) => { const free = d <= max && slots(s, d).some(x => x.free); return `<button type="button" data-d="${d}" ${free ? '' : 'disabled'} class="${d === v.date ? 'on' : ''} ${d === today() ? 'td' : ''}" ${d === v.date ? 'aria-current="date"' : ''} aria-label="${dLong(d)}">${k}</button>`; };
  return `<div class="bk-when"><div class="bk-cal">${nav(max)}${month(mon, cell)}</div><div class="bk-times"><p class="bk-dl">${v.date ? dLong(v.date) : tx(T.pickD)}</p>${L.some(x => x.free) ? G.map((g, n) => g.length ? `<div class="bk-g"><span>${tx(T.parts[n])}</span><div>${g.map(x => `<button type="button" data-t="${x.t}" ${x.free ? '' : 'disabled'} class="${x.t === v.time ? 'on' : ''}" aria-pressed="${x.t === v.time}">${tm(x.t)}</button>`).join('')}</div></div>` : '').join('') : `<p class="bk-none">${tx(T.none)}</p>`}</div></div>`;
 },
 range(s) {
  const max = add(today(), s.days || 270), taken = nightsTaken(s); if (!mon) mon = (v.date || today()).slice(0, 7) + '-01'; const m2 = add(mon, 32).slice(0, 7) + '-01', out = v.date && !v.out;
  const cell = (d, k) => { const blocked = out && d > v.date ? [...taken].some(x => x >= v.date && x < d) : taken.has(d); return `<button type="button" data-r="${d}" ${d < today() || d > max || blocked ? 'disabled' : ''} class="${d === v.date ? 'on a' : ''} ${d === v.out ? 'on z' : ''} ${v.out && d > v.date && d < v.out ? 'mid' : ''}" aria-label="${dLong(d)}">${k}</button>`; };
  return `<div class="bk-range"><div class="bk-io"><div class="${out ? '' : 'cur'}"><span>${tx(T.inn)}</span><b>${v.date ? dShort(v.date) : '—'}</b></div><div class="${out ? 'cur' : ''}"><span>${tx(T.out)}</span><b>${v.out ? dShort(v.out) : '—'}</b></div><div><span>&nbsp;</span><b>${v.out ? tx(T.nights)(nn()) : ''}</b></div></div><div class="bk-cal two">${nav(max)}${month(mon, cell)}${month(m2, cell)}</div><p class="bk-min">${tx(T.min)(s.min || 2)}</p></div>`;
 },
 custom: s => s.html(v, api),
 me: s => `<div class="bk-f"><label><span>${tx(T.name)}</span><input name="name" autocomplete="name" value="${esc(v.name)}"></label><label><span>${tx(T.phone)}</span><input name="phone" type="tel" inputmode="tel" dir="ltr" autocomplete="tel" value="${esc(v.phone)}"></label>${(s.extra || []).map(f => `<label class="${f.wide ? 'w' : ''}"><span>${tx(f.n)}</span>${f.opts ? `<select name="${f.k}">${f.opts.map(o => `<option value="${o[0]}" ${v[f.k] === o[0] ? 'selected' : ''}>${tx(o[1])}</option>`).join('')}</select>` : `<input name="${f.k}" value="${esc(v[f.k])}">`}</label>`).join('')}<label class="w"><span>${tx(s.note || T.note)}</span><textarea name="notes" rows="2">${esc(v.notes)}</textarea></label></div><p class="bk-err" role="alert" hidden>${tx(T.bad)}</p>`
};
body.tiles = body.chips = body.list;
const nn = () => Math.round((new Date(v.out + 'T12:00') - new Date(v.date + 'T12:00')) / 864e5);
const ok = s => s.type === 'when' ? !!(v.date && v.time) : s.type === 'range' ? !!(v.date && v.out) : s.type === 'custom' ? (s.ok ? !!s.ok(v) : true) : s.type === 'me' ? true : s.multi ? !!(s.free || (v[s.k] || []).length) : v[s.k] !== undefined;
const say = s => { if (s.sum) return tx(s.sum(v, api) || ''); if (s.type === 'when') return v.time ? `${dLong(v.date)}\n${tm(v.time)}` : ''; if (s.type === 'range') return v.out ? `${dShort(v.date)} – ${dShort(v.out)}\n${tx(T.nights)(nn())}` : ''; if (s.type === 'me' || s.type === 'custom') return ''; return s.multi ? (v[s.k] || []).map(x => tx(opt(s, x)?.n || '')).join(LUX.lang === 'ar' ? '، ' : ', ') : v[s.k] !== undefined ? tx(opt(s, v[s.k])?.n || '') : ''; };

/* ---------- the screen ---------- */
function build() {
 R = document.createElement('div'); R.className = 'bk'; R.setAttribute('role', 'dialog'); R.setAttribute('aria-modal', 'true'); R.hidden = true;
 R.innerHTML = `<div class="bk-a"><div class="bk-im"></div><div class="bk-sum" aria-live="polite"></div></div><div class="bk-b"><header><button type="button" class="bk-bk"></button><div class="bk-p"></div><button type="button" class="bk-x">×</button></header><div class="bk-s" tabindex="-1"></div><footer><button type="button" class="bk-go" id="bkGo"></button></footer></div>`;
 document.body.append(R);
 R.addEventListener('click', click); R.addEventListener('input', e => { if (e.target.name) v[e.target.name] = e.target.value; });
 R.addEventListener('pointerover', e => { const o = e.target.closest('[data-o]'), s = S[i]; if (o && s?.opts && !R.classList.contains('fin')) { const x = opt(s, o.dataset.o); if (x?.img) image(x.img); } });
 addEventListener('keydown', e => {
  if (!isOpen) return; if (e.key === 'Escape') return close(); if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); return go(); }
  if (e.key === 'Tab') { const f = $$('button:not(:disabled),input,select,textarea,a[href]', R).filter(x => x.offsetParent && x.style.visibility !== 'hidden'); if (!f.length) return; if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); } else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); } }
 });
 addEventListener('popstate', () => { if (isOpen) shut(); });
}
function image(n) {
 const box = $('.bk-im', R); if (!n || innerWidth <= 900 || box.dataset.n === n) return; box.dataset.n = n; const im = new Image(); im.alt = ''; im.src = `media/${n}.webp`;
 const put = () => { if (box.dataset.n !== n) return; box.append(im); im.getBoundingClientRect(); im.classList.add('on'); setTimeout(() => { while (box.children.length > 1) box.firstChild.remove(); }, 900); }; im.decode ? im.decode().then(put, put) : put();
}
const summary = () => { $('.bk-sum', R).innerHTML = S.slice(0, R.classList.contains('fin') ? -1 : Math.min(i + 1, S.length - 1)).map(s => { const t = say(s); return t ? `<p>${esc(t).replace(/\n/g, '<br>')}</p>` : ''; }).join('') || `<p class="ph">${tx(B.title)}</p>`; };
function draw(dir = 1) {
 S = steps(); i = Math.max(0, Math.min(i, S.length - 1)); const s = S[i], box = $('.bk-s', R); R.classList.remove('fin'); R.dataset.step = s.k || s.type; R.setAttribute('aria-label', tx(B.title));
 $('.bk-x', R).setAttribute('aria-label', tx(T.close)); const bb = $('.bk-bk', R); bb.textContent = tx(T.back); bb.style.visibility = i ? '' : 'hidden';
 $('.bk-p', R).innerHTML = `<span>${tx(T.step)} ${i + 1} ${tx(T.of)} ${S.length}</span><i style="--p:${(i + 1) / S.length}"></i>`;
 box.innerHTML = `<div class="bk-in" style="--dir:${dir * (LUX.lang === 'ar' ? -1 : 1)}"><h2>${tx(s.t)}</h2>${s.s ? `<p class="bk-sub">${tx(s.s)}</p>` : ''}<div class="bk-c">${body[s.type](s)}</div></div>`; box.scrollTop = 0; s.bind?.($('.bk-c', box), v, api);
 image((s.opts && !s.multi && v[s.k] !== undefined && opt(s, v[s.k])?.img) || s.img || B.img); $('footer', R).hidden = false; sync(); summary();
}
const sync = () => { const s = S[i], g = $('#bkGo', R); g.disabled = !ok(s); g.textContent = tx(s.type === 'me' ? T.send : s.go || T.next); };
/* redraw only the body of the present step, without the entrance */
const redraw = () => { const s = S[i], c = $('.bk-c', R), y = $('.bk-s', R).scrollTop; $('.bk-in', R).classList.add('still'); c.innerHTML = body[s.type](s); s.bind?.(c, v, api); $('.bk-s', R).scrollTop = y; sync(); summary(); };
function go() {
 const s = S[i]; if (!ok(s)) return; clearTimeout(click.t);
 if (s.type === 'me') { const n = (v.name || '').trim(), ph = (v.phone || '').replace(/[٠-٩]/g, x => '٠١٢٣٤٥٦٧٨٩'.indexOf(x)).replace(/\D/g, ''), a = n.length > 1, b = ph.length >= 8; $('[name=name]', R).classList.toggle('bad', !a); $('[name=phone]', R).classList.toggle('bad', !b); $('.bk-err', R).hidden = a && b; if (!a || !b) return $(a ? '[name=phone]' : '[name=name]', R).focus(); v.name = n; v.phone = ph; return finish(); }
 if (editing && S[i + 1]?.type === 'me') return finish();
 i++; draw(1);
}
const press = (b, y) => { b.classList.toggle('on', y); b.setAttribute('aria-pressed', y); };
function click(e) {
 const q = x => e.target.closest(x), s = S[i];
 if (q('.bk-x')) return close(); if (q('.bk-bk')) { i--; return draw(-1); } if (q('#bkGo')) return go();
 const o = q('[data-o]'); if (o && s.opts) {
  const x = o.dataset.o; navigator.vibrate?.(6);
  if (s.multi) { const L = v[s.k] || []; v[s.k] = L.includes(x) ? L.filter(y => y !== x) : [...L, x]; $$('[data-o]', R).forEach(b => press(b, v[s.k].includes(b.dataset.o))); sync(); summary(); return; }
  const was = v[s.k]; v[s.k] = x; if (was !== x) s.change?.(v); $$('[data-o]', R).forEach(b => press(b, b.dataset.o === x)); sync(); summary(); clearTimeout(click.t); click.t = setTimeout(() => { if (S[i] === s && isOpen) go(); }, still ? 0 : 420); return;
 }
 const mv = q('[data-mv]'); if (mv) { const a = new Date(mon + 'T12:00'); a.setMonth(a.getMonth() + +mv.dataset.mv); mon = iso(a).slice(0, 7) + '-01'; return redraw(); }
 const d = q('[data-d]'); if (d) { v.date = d.dataset.d; if (!slots(s, v.date).find(x => x.t === v.time)?.free) v.time = ''; return redraw(); }
 const t = q('[data-t]'); if (t) { v.time = t.dataset.t; navigator.vibrate?.(6); return redraw(); }
 const r = q('[data-r]'); if (r) { const x = r.dataset.r; if (!v.date || v.out || x <= v.date) { v.date = x; v.out = ''; } else if ((new Date(x) - new Date(v.date)) / 864e5 >= (s.min || 2)) v.out = x; else { const m = $('.bk-min', R); m.classList.remove('hey'); m.getBoundingClientRect(); m.classList.add('hey'); return; } return redraw(); }
 if (q('#bkIcs')) return ics(cur());
 if (q('#bkChange')) { const it = cur(); editing = it.id; v = back(it); mon = null; S = steps(); i = S.findIndex(x => x.type === 'when' || x.type === 'range' || x.session); return draw(-1); }
 const c = q('#bkCancel'); if (c) { if (!c.dataset.s) { c.dataset.s = 1; c.textContent = tx(T.sure); return; } const L = DB.items(), it = L.find(x => x.id === localStorage.getItem(MY)); if (it) it.status = 'lost'; DB.save(L); localStorage.removeItem(MY); chip(); $('.bk-s', R).innerHTML = `<div class="bk-in"><h2>${tx(T.gone)}</h2><div class="bk-act"><button type="button" class="bk-go" id="bkNew">${tx(T.again)}</button></div></div>`; return; }
 if (q('#bkNew')) { reset(); return draw(); }
}

/* ---------- saved ---------- */
const cur = () => DB.items().find(x => x.id === localStorage.getItem(MY) && x.status !== 'lost');
function finish() {
 const rec = Object.assign({ name: v.name, phone: v.phone, services: v.svc ? [v.svc] : [], date: v.date || today(), time: v.time || '', out: v.out || '', source: 'website', notes: (v.notes || '').trim() }, B.rec ? B.rec(v, api) : {}); rec.v = clean(v);
 let it; if (editing) { const L = DB.items(); it = L.find(x => x.id === editing); Object.assign(it, rec, { status: C.crm.flow[0].id }); DB.save(L); editing = null; } else it = DB.add(rec);
 localStorage.setItem(MY, it.id); chip(); pass(it, true);
}
function pass(it, fresh) {
 R.classList.add('fin'); v = back(it); S = steps(); image(B.imgEnd || B.img); $('.bk-bk', R).style.visibility = 'hidden'; $('.bk-x', R).setAttribute('aria-label', tx(T.close)); $('.bk-p', R).innerHTML = `<span>${tx(T.ref)} <bdi>${it.id}</bdi></span><i style="--p:1"></i>`; $('footer', R).hidden = true; summary();
 const msg = [`${tx(T.hello)} (${it.id})`, `${tx(T.name)}: ${it.name}`, ...S.slice(0, -1).map(s => say(s).replace(/\n/g, ', ')), it.notes].filter(Boolean).join('\n');
 $('.bk-s', R).innerHTML = `<div class="bk-in"><h2>${fresh ? tx(T.okT) : tx(T.mine)}</h2><p class="bk-sub">${tx(T.okP)}</p><div class="bk-pass">${B.pass ? B.pass(it, api) : card(it)}</div><div class="bk-act"><a class="bk-go" id="bkWa" target="_blank" rel="noopener" href="${wa(msg)}">${tx(T.okW)}</a><button type="button" id="bkIcs">${tx(T.ics)}</button><a target="_blank" rel="noopener" href="${C.visit.map}">${tx(T.dir)}</a></div><div class="bk-act q"><button type="button" id="bkChange">${tx(T.change)}</button><button type="button" id="bkCancel">${tx(T.cancel)}</button></div></div>`; $('.bk-s', R).scrollTop = 0;
}
const card = it => `<div class="pcard"><small>${nm(C.name)}</small><b>${esc(it.name)}</b>${S.slice(0, -1).map(s => { const t = say(s); return t ? `<p>${esc(t).replace(/\n/g, '<br>')}</p>` : ''; }).join('')}<small><bdi>${it.id}</bdi></small></div>`;
function ics(it) {
 const z = n => String(n).padStart(2, '0'), f = (d, mins) => { const x = new Date(d + 'T00:00'); x.setMinutes(mins); return `${x.getFullYear()}${z(x.getMonth() + 1)}${z(x.getDate())}T${z(x.getHours())}${z(x.getMinutes())}00`; }, a0 = mm(it.time || '14:00');
 const t = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Nova//Booking//EN', 'BEGIN:VEVENT', `UID:${it.id}@nova`, `DTSTAMP:${f(today(), 0)}`, `DTSTART:${f(it.date, a0)}`, `DTEND:${it.out ? f(it.out, 660) : f(it.date, a0 + (B.mins || 60))}`, `SUMMARY:${nm(C.name)}`, `LOCATION:${nm(C.visit.addr).replace(/,/g, '\\,')}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n'), a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([t], { type: 'text/calendar' })); a.download = `${C.key}-${it.id}.ics`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
/* a quiet reminder on the page once something is booked */
let CH; function chip() { const it = cur(); if (!CH) { CH = document.createElement('button'); CH.type = 'button'; CH.className = 'bk-my'; document.body.append(CH); CH.onclick = () => { if (!R) build(); show(); pass(cur()); }; } CH.hidden = !it || (it.out || it.date) < today(); if (it) CH.innerHTML = `<span>${tx(T.mine)}</span> <b>${dShort(it.date)}${it.time ? ', ' + tm(it.time) : ''}</b>`; }
const reset = () => { v = { name: v.name, phone: v.phone, ...(B.start ? B.start() : {}) }; i = 0; mon = null; editing = null; };
function show() { if (!R) build(); last = document.activeElement; R.hidden = false; isOpen = true; R.getBoundingClientRect(); R.classList.add('on'); document.documentElement.classList.add('bk-on'); if (!history.state?.bk) history.pushState({ bk: 1 }, ''); setTimeout(() => $('.bk-s', R).focus({ preventScroll: true }), 60); }
function shut() { isOpen = false; R.classList.remove('on'); document.documentElement.classList.remove('bk-on'); clearTimeout(click.t); setTimeout(() => { if (!isOpen) R.hidden = true; }, still ? 0 : 900); last?.focus?.({ preventScroll: true }); }
const close = () => { if (history.state?.bk) history.back(); else shut(); };
/* open with anything already chosen on the page; steps that are answered are skipped */
function open(p = {}) { reset(); Object.assign(v, p); S = steps(); if (!R) build(); const given = s => s.type === 'when' ? p.time : s.type === 'range' ? p.out : s.k in p; while (i < S.length - 1 && given(S[i]) && ok(S[i])) i++; show(); draw(); }
const api = { tx, tm, esc, dLong, dShort, nights: nn, say, slots, redraw: () => redraw(), sync: () => { sync(); summary(); }, image, next: () => go(), get v() { return v; }, get steps() { return S; }, opt: (k, x) => opt(S.find(s => s.k === k), x), step: k => S.find(s => s.k === k) };
LUX.hooks.push(() => { chip(); if (isOpen) { if (R.classList.contains('fin') && cur()) pass(cur()); else draw(); } });
return { open, api, slots, get isOpen() { return isOpen; } };
})();

;(() => {
const { $, $$, tx, scene, hooks, start } = LUX, ln = $('#ln'), hd = $('#hd'), st = $('#st');
/* the drawing is wiped away to show the finished hall; it can also be dragged */
let man = null; const set = x => { const p = Math.max(0, Math.min(100, x)); ln.style.clipPath = `inset(0 ${(100 - p).toFixed(2)}% 0 0)`; hd.style.left = p + '%'; hd.style.opacity = p > 99.5 || p < .5 ? 0 : 1; };
scene('.draw', p => { if (p > .9) man = null; if (man === null) set(100 - Math.min(1, Math.max(0, (p - .04) / .78)) * 100 - (p < .04 ? 0 : 0)); });
let drag = false; st.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; const r = hd.getBoundingClientRect(); if (Math.abs(e.clientX - r.left) < 60) { drag = true; st.setPointerCapture(e.pointerId); } }); st.addEventListener('pointermove', e => { if (drag) { man = e.clientX / innerWidth * 100; set(man); } }); ['pointerup', 'pointercancel'].forEach(k => st.addEventListener(k, () => { drag = false; })); addEventListener('scroll', () => { if (!drag) man = null; }, { passive: true });
/* second comparison */
const cw = $('#cw'); $('input', cw).oninput = e => cw.style.setProperty('--x', e.target.value + '%');
/* services */
const W = [['design', ['Interior design', 'التصميم الداخلي'], ['Layouts, materials, furniture and light', 'التوزيع والخامات والأثاث والإضاءة']], ['d3', ['3D views', 'تصميم ثلاثي الأبعاد'], ['Walk through it before it exists', 'تجوّل فيه قبل أن يوجد']], ['plan', ['Working drawings', 'اللوحات التنفيذية'], ['Every wall, pipe and socket on paper', 'كل حائط وماسورة ومفتاح على الورق']], ['finish', ['Full finishing', 'التشطيب الكامل'], ['Apartments and villas, start to handover', 'شقق وفيلات من البداية حتى التسليم']], ['shop', ['Shops and restaurants', 'محلات ومطاعم'], ['Fronts, seating, bars and signs', 'واجهات وجلسات وبارات ولافتات']]];
const wk = () => { $('#wk').innerHTML = W.map(w => `<button type="button" data-w="${w[0]}"><b>${tx(w[1])}</b><span>${tx(w[2])}</span></button>`).join(''); }; $('#wk').onclick = e => { if (e.target.closest('[data-w]')) BK.open(e.target.closest('[data-w]').dataset.w === 'shop' ? { svc: 'shop' } : {}); };
/* the brief writes itself */
const B = C.book, S = { svc: 'flat', m: 180, state: 'bare' };
const line = () => { const k = B.kinds.find(o => o.v === S.svc), z = B.states.find(o => o.v === S.state); $('#bs').innerHTML = tx([`<b>${k.a[0]}</b> of <b>${S.m} m²</b>, <b>${z.a[0]}</b>.`, `<b>${k.a[1]}</b> بمساحة <b>${S.m} م²</b>، <b>${z.a[1]}</b>.`]); };
const ctl = () => { $('#ctl').innerHTML = `<div><span>${tx(['Size', 'المساحة'])}</span><input class="sl" type="range" min="40" max="800" step="10" value="${S.m}" aria-label="${tx(['Size in square metres', 'المساحة بالمتر المربع'])}"></div><div><span>${tx(['The place', 'المكان'])}</span>${B.kinds.map(o => `<button type="button" data-kd="${o.v}" class="${o.v === S.svc ? 'on' : ''}">${tx(o.n)}</button>`).join('')}</div><div><span>${tx(['As it is today', 'حالته اليوم'])}</span>${B.states.map(o => `<button type="button" data-sd="${o.v}" class="${o.v === S.state ? 'on' : ''}">${tx(o.n)}</button>`).join('')}</div>`; $('#bb').textContent = tx(['Have us measure it', 'اطلب المعاينة']); line(); };
$('#ctl').oninput = e => { S.m = +e.target.value; line(); }; $('#ctl').onclick = e => { const a = e.target.closest('[data-kd]'), b = e.target.closest('[data-sd]'); if (a) S.svc = a.dataset.kd; if (b) S.state = b.dataset.sd; if (a || b) ctl(); }; $('#bb').onclick = () => BK.open({ ...S, size: 1 });
hooks.push(() => { wk(); ctl(); }); start();
})();

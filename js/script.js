{
 /* ===== CONFIGURE AQUI ===== */
 const LINK_DO_GRUPO = "https://chat.whatsapp.com/FfWweKCp7Et1UQgthsBuK5?s=cl&p=i&iam=2";
 const NOME = "Ofertaman";
 /* ========================== */

 for (const a of document.querySelectorAll('.go')) { a.href = LINK_DO_GRUPO; a.target = '_blank'; a.rel = 'noopener'; }
 /* conversões do Google Ads e do Meta Pixel (Lead): contam o clique em qualquer link do grupo (as tags ficam no <head> do index.html) */
 for (const a of document.querySelectorAll('.go')) a.addEventListener('click', () => {
  if (typeof window.gtag === 'function') window.gtag('event', 'conversion', { send_to: 'AW-369195460/zvnUCJiY8fsCEMTzhbAB' });
  if (typeof window.fbq === 'function') window.fbq('track', 'Lead', { content_name: 'Grupo WhatsApp' });
 });
 for (const b of document.querySelectorAll('.brand')) b.textContent = NOME;

 /* política de privacidade: abre pelo rodapé ou pelo endereço /#privacidade */
 const priv = document.getElementById('privacidade');
 if (priv && priv.showModal) {
  document.querySelector('.priv-a').addEventListener('click', e => { e.preventDefault(); priv.showModal(); });
  priv.querySelector('.priv-x').addEventListener('click', () => priv.close());
  priv.addEventListener('click', e => { if (e.target === priv) priv.close(); });
  const openByHash = () => { if (location.hash === '#privacidade' && !priv.open) priv.showModal(); };
  addEventListener('hashchange', openByHash);
  priv.addEventListener('close', () => { if (location.hash === '#privacidade') history.replaceState(null, '', location.pathname + location.search); });
  openByHash();
 }

 /* vantagens do topo: cópias para o letreiro infinito do celular (o CSS só mostra .clone até 640px) */
 const perks = document.querySelector('.perks');
 if (perks) for (const li of [...perks.children]) { const c = li.cloneNode(true); c.classList.add('clone'); c.setAttribute('aria-hidden', 'true'); perks.append(c); }

 /* conteúdo (dores, recursos, vitrine, comparativo, categorias, FAQ) fica direto no index.html, para o Google e o Bing lerem */
 const brl0 = v => 'R$ ' + v.toLocaleString('pt-BR');
 const track = document.getElementById('track');
 const step = d => { const c = track.querySelector('.prod'); track.scrollBy({left: d * (c ? c.offsetWidth + 18 : 280), behavior:'smooth'}); };
 document.getElementById('prev').onclick = () => step(-1);
 document.getElementById('next').onclick = () => step(1);
 track.addEventListener('keydown', e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });

 /* vitrine ao vivo: o painel publica /ofertas.json com as últimas ofertas do grupo. Sem o arquivo
    (ou com erro), ficam os cartões ilustrativos do HTML. Tudo entra por textContent, nunca innerHTML. */
 const brl = v => 'R$ ' + v.toLocaleString('pt-BR', {minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2});
 const LOJAS = {mercadolivre: 'Mercado Livre', amazon: 'Amazon', shopee: 'Shopee', aliexpress: 'AliExpress'};
 const el = (tag, cls, txt) => { const n = document.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n; };
 const linkOk = u => { try { return new URL(u).protocol === 'https:'; } catch { return false; } };
 const cartao = o => {
  const art = el('article', 'prod live');
  const ph = el('div', 'ph');
  const img = el('img');
  img.src = o.foto; img.alt = ''; img.loading = 'lazy'; img.decoding = 'async'; img.width = 640; img.height = 640;
  ph.append(img);
  if (o.desconto) {
   const off = el('span', 'off');
   off.append(el('span', null, '-' + o.desconto + '%'), el('span', 'sr-only', 'desconto de ' + o.desconto + '%'));
   off.firstChild.setAttribute('aria-hidden', 'true');
   ph.append(off);
  }
  const bd = el('div', 'bd');
  const h3 = el('h3');
  const a = el('a', 'lk', o.titulo);
  a.href = o.link; a.target = '_blank'; a.rel = 'sponsored noopener';
  a.append(el('span', 'sr-only', ' (abre a loja em nova aba)'));
  h3.append(a);
  bd.append(el('span', 'loja', LOJAS[o.loja] || 'Loja'), h3);
  if (o.preco_antigo) { const s = el('s'); s.append(el('span', 'sr-only', 'de '), brl(o.preco_antigo)); bd.append(s, ' '); }
  const nw = el('span', 'nw'); nw.append(el('span', 'sr-only', 'por '), brl(o.preco)); bd.append(nw);
  if (o.cupom) bd.append(el('span', 'cupom', 'Cupom: ' + o.cupom));
  art.append(ph, bd);
  return art;
 };
 fetch('/ofertas.json', {cache: 'no-cache'}).then(r => r.ok ? r.json() : null).then(d => {
  const lista = (d && Array.isArray(d.ofertas) ? d.ofertas : []).filter(o => o && typeof o.titulo === 'string' && typeof o.preco === 'number' && o.preco > 0
   && linkOk(o.link) && /^\/ofertas\/[\w-]+\.jpg$/.test(o.foto)).slice(0, 12);
  if (lista.length < 3) return;
  track.replaceChildren(...lista.map(cartao));
  track.scrollLeft = 0;
  /* com ofertas ao vivo, o título fala de agora (o HTML guarda o texto dos cartões ilustrativos) */
  const vit = document.getElementById('vitrine');
  const h2 = vit.querySelector('.head h2'), sub = vit.querySelector('.sub');
  if (h2) h2.textContent = 'Acabou de sair no grupo';
  const min = d.atualizado_em ? Math.round((Date.now() - Date.parse(d.atualizado_em)) / 60000) : NaN;
  const ha = !(min >= 0) ? '' : min < 2 ? ' Atualizado agora.' : min < 60 ? ' Atualizado há ' + min + ' min.' : min < 1440 ? ' Atualizado há ' + Math.round(min / 60) + ' h.' : '';
  if (sub) sub.textContent = 'As últimas ofertas e cupons que mandamos no grupo. Oferta boa acaba rápido: quem está no grupo fica sabendo na hora.' + ha;
  track.setAttribute('aria-label', 'Últimas ofertas do grupo. Use as setas do teclado para navegar.');
  const nota = vit.querySelector('.small');
  if (nota) nota.textContent = 'Preços de quando a oferta saiu no grupo: podem ter mudado. Alguns links são de afiliado: a loja nos paga uma comissão e o preço para você é o mesmo.'
   + (lista.some(o => o.loja === 'amazon') ? ' Como associado da Amazon, recebemos por compras qualificadas.' : '');
 }).catch(() => {});

 /* Vitrine do Ofertaman: as categorias dos Produtos vitrine, que o painel publica em /produtos/categorias.json.
    Sem o arquivo (catálogo vazio ou logo depois de um deploy pelo Git), a seção e o item do menu continuam escondidos.
    Só entra foto da Cloudinary e endereço /produtos/<categoria>/; tudo por textContent. */
 const achados = document.getElementById('achados');
 if (achados) fetch('/produtos/categorias.json', {cache: 'no-cache'}).then(r => r.ok ? r.json() : null).then(d => {
  const cats = (d && Array.isArray(d.categorias) ? d.categorias : []).filter(c => c && typeof c.nome === 'string' && c.nome.length <= 80
   && /^\/produtos\/[a-z0-9-]+\/$/.test(c.url) && typeof c.foto === 'string' && c.foto.startsWith('https://res.cloudinary.com/')
   && Number.isInteger(c.qtd) && c.qtd > 0).slice(0, 12);
  if (!cats.length) return;
  document.getElementById('achados-lista').replaceChildren(...cats.map(c => {
   const li = el('li');
   const a = el('a', 'pv-cat');
   a.href = c.url;
   const img = el('img');
   img.src = c.foto; img.alt = ''; img.loading = 'lazy'; img.decoding = 'async'; img.width = 640; img.height = 640;
   a.append(img, el('span', 'pv-cat-nome', c.nome), el('span', 'pv-cat-qtd', c.qtd + (c.qtd === 1 ? ' achado' : ' achados')));
   li.append(a);
   return li;
  }));
  achados.hidden = false;
  const pill = document.querySelector('.pills a[href="#achados"]');
  if (pill) pill.hidden = false;
 }).catch(() => {});

 /* ===== celular: mensagens chegando (GSAP) ===== */
 /* [imagem, etiqueta, produto, preço antigo, preço novo, detalhe] — ilustrativos */
 const chatMsgs = [
  ['iphone','MENOR PREÇO','iPhone Pro 256GB',9499,6999,'12x sem juros · link na mensagem'],
  ['airfryer','RELÂMPAGO · 2 HORAS','Air fryer digital 5L',499,229,'Cupom: CASA30'],
  ['tv','ERRO DE PREÇO?','Smart TV 55" 4K Crystal UHD',3299,2199,'Frete grátis'],
  ['lavaseca','CUPOM TESTADO','Lava e seca Midea 13kg',4599,2999,'Cupom aplicado no carrinho'],
  ['perfume','ACHADINHO','Perfume Durrat Al Aroos 85ml',299,149,'Frete grátis'],
  ['harrypotter','MENOR PREÇO DO ANO','Box Harry Potter série completa',359,179,'Chega amanhã'],
  ['camiseta','LIQUIDAÇÃO','Camiseta Emporio Armani',899,449,'Tamanhos P ao GG'],
  ['bike','RELÂMPAGO · 1 HORA','Bike elétrica fat GTS M1',8999,5990,'10x sem juros']
 ];
 /* botão "Pausar animações" (WCAG 2.2.2): congela GSAP, CSS e carrossel; a escolha fica salva */
 const root = document.documentElement;
 let still = false;
 try { still = localStorage.getItem('ofertaman-still') === '1'; } catch (e) {}
 const setStill = on => {
  still = on;
  root.classList.toggle('still', on);
  if (on) { intro.forEach(t => t.progress(1)); if (window.gsap) gsap.globalTimeline.pause(); }
  else { if (window.gsap) gsap.globalTimeline.resume(); startPhone(); }
  if (motionBtn) { motionBtn.textContent = on ? 'Retomar animações' : 'Pausar animações'; motionBtn.setAttribute('aria-pressed', on); }
  try { localStorage.setItem('ofertaman-still', on ? '1' : '0'); } catch (e) {}
 };
 let motionBtn = null;
 if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const note = document.querySelector('.note');
  if (note) {
   motionBtn = document.createElement('button');
   motionBtn.type = 'button';
   motionBtn.className = 'motion';
   motionBtn.onclick = () => setStill(!still);
   note.append(' ', motionBtn);
  }
 }

 const chatEl = document.querySelector('.chat');
 const phoneCalm = matchMedia('(prefers-reduced-motion: reduce)').matches;
 let phoneOn = false, intro = [];
 const startPhone = () => {
  if (phoneOn || !window.gsap || !chatEl || phoneCalm) return;
  phoneOn = true;
  const dev = document.querySelector('.dev');
  const sub = document.querySelector('.bar small');
  const subTxt = sub.textContent;
  const wait = s => new Promise(r => gsap.delayedCall(s, r));
  const hhmm = m => String(Math.floor(m / 60) % 24).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');

  const bubble = ([f, tag, n, a, b, lk], t) => {
   const d = document.createElement('div');
   d.className = 'msg pic';
   d.innerHTML = `<img src="img/${f}.webp" alt="${n}"><div><span class="tag">${tag}</span><br>${n}
    <div class="pr"><s>${brl0(a)}</s><span class="nw">${brl0(a)}</span></div>
    <span class="lk">${lk}</span><time>${t}</time></div>`;
   return d;
  };
  /* FLIP: as mensagens que já estão na tela deslizam para cima em vez de pular */
  const flip = mutate => {
   const kids = [...chatEl.children];
   const before = kids.map(k => k.getBoundingClientRect().top);
   mutate();
   kids.forEach((k, i) => {
    if (!k.isConnected) return;
    const d = before[i] - k.getBoundingClientRect().top;
    if (Math.abs(d) > .5) gsap.fromTo(k, {y: d + (+gsap.getProperty(k, 'y') || 0)}, {y: 0, duration: .55, ease: 'power3.out', overwrite: 'auto'});
   });
  };
  const reveal = (msg, a, b) => {
   const nw = msg.querySelector('.nw'), price = {v: a};
   return gsap.timeline()
    .from(msg, {opacity: 0, y: 24, scale: .82, transformOrigin: '0% 100%', duration: .5, ease: 'back.out(1.7)'})
    .from(msg.querySelector('img'), {scale: 0, rotation: -18, duration: .5, ease: 'back.out(2.2)'}, '-=.3')
    .from(msg.querySelector('.tag'), {x: -14, opacity: 0, duration: .3, ease: 'power2.out'}, '<')
    .fromTo(msg.querySelector('s'), {'--k': 0}, {'--k': 1, duration: .35, ease: 'power2.in'}, '+=.15')
    .to(price, {v: b, duration: 1, ease: 'power3.out', onUpdate: () => nw.textContent = brl0(Math.round(price.v))}, '<.1')
    .to(nw, {scale: 1.2, transformOrigin: '0% 60%', duration: .16, yoyo: true, repeat: 1, ease: 'power1.inOut'})
    .from(msg.querySelectorAll('.lk, time'), {opacity: 0, y: 6, duration: .3, stagger: .08}, '-=.2');
  };

  /* só roda quando o celular está visível */
  let onScreen = true;
  new IntersectionObserver(([e]) => onScreen = e.isIntersecting).observe(dev);
  const whenVisible = async () => { while (!onScreen || document.hidden) await wait(.4); };

  chatEl.replaceChildren();
  /* abertura: título, sublinhado manuscrito, aro e celular */
  const swoosh = document.querySelector('.hero h1 .hand path');
  const len = swoosh.getTotalLength();
  intro.push(gsap.timeline({defaults: {ease: 'power3.out'}})
   .from('.hero .eyebrow, .hero h1, .hero .lead, .hero .act, .hero .perks-wrap, .hero .stores', {y: 26, opacity: 0, duration: .8, stagger: .08})
   .fromTo(swoosh, {strokeDasharray: len, strokeDashoffset: len}, {strokeDashoffset: 0, duration: .7, ease: 'power2.inOut'}, .55)
   .from('.phone > .halo', {scale: .6, opacity: 0, duration: 1.2}, 0)
   .from('.podium', {scaleX: .4, opacity: 0, duration: .9}, .1)
   .from('.sticker', {scale: 0, rotation: -60, duration: .6, ease: 'back.out(2)'}, .9)
   .from('.tags span', {scale: 0, duration: .6, stagger: .15, ease: 'back.out(2.4)'}, 1.1));
  intro.push(gsap.from(dev, {y: 90, opacity: 0, rotation: 9, duration: 1.1, ease: 'power3.out',
   onComplete: () => gsap.to(dev, {y: -14, rotation: 1, duration: 3, ease: 'sine.inOut', yoyo: true, repeat: -1})}));

  /* o celular inclina na direção do mouse (só rotationX/Y; y e rotation são da flutuação) */
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
   const hero = document.querySelector('.hero');
   gsap.set(dev, {transformPerspective: 900});
   const rx = gsap.quickTo(dev, 'rotationX', {duration: .7, ease: 'power3.out'}), ry = gsap.quickTo(dev, 'rotationY', {duration: .7, ease: 'power3.out'});
   hero.addEventListener('pointermove', e => {
    if (still) return;
    const r = hero.getBoundingClientRect();
    ry(((e.clientX - r.left) / r.width - .5) * 22);
    rx((.5 - (e.clientY - r.top) / r.height) * 14);
   });
   hero.addEventListener('pointerleave', () => { if (!still) { rx(0); ry(0); } });
  }

  (async () => {
   let i = 0, minutes = 8 * 60 + 12;
   await wait(.7);
   for (;;) {
    await whenVisible();
    const typing = document.createElement('div');
    typing.className = 'typing';
    typing.innerHTML = '<i></i><i></i><i></i>';
    sub.textContent = 'digitando…';
    flip(() => chatEl.append(typing));
    gsap.from(typing, {opacity: 0, scale: .5, transformOrigin: '0% 100%', duration: .35, ease: 'back.out(2)'});
    await wait(1 + Math.random() * .7);

    const data = chatMsgs[i++ % chatMsgs.length];
    const msg = bubble(data, hhmm(minutes));
    minutes += 6 + Math.floor(Math.random() * 35);
    sub.textContent = subTxt;
    flip(() => typing.replaceWith(msg));
    reveal(msg, data[3], data[4]);
    while (chatEl.children.length > 6) chatEl.firstElementChild.remove();
    await wait(2.8);
   }
  })();
 };

 /* animações */
 const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
 if (!calm && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('anim');
  const els = document.querySelectorAll('.band:not(.hero) h2, .band:not(.hero) .lead, .pc, .ft, .st, .prod, .chip, details, .punch, .row, .mascot');
  /* atraso em cascata pela posição entre os irmãos */
  const lag = el => { const n = [...el.parentNode.children].indexOf(el); return el.matches('.chip') ? n * 45 : el.matches('.pc, .st') ? n % 3 * 110 : el.matches('.ft, .prod') ? n % 4 * 90 : 0; };
  els.forEach(el => { el.classList.add('rv'); el.style.transitionDelay = lag(el) + 'ms'; });
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const t = e.target; t.classList.add('on'); io.unobserve(t); setTimeout(() => { t.classList.remove('rv','on'); t.style.transitionDelay = ''; }, 1800); } }), {threshold: .12});
  els.forEach(el => io.observe(el));
  const bars = document.getElementById('rows');
  /* selos do comparativo contam de 0 até o desconto junto com a barra */
  const count = () => bars.querySelectorAll('.b.deal [aria-hidden]').forEach((s, i) => {
   const txt = s.textContent, end = parseInt(txt, 10), t0 = performance.now() + i * 120;
   const tick = now => {
    const p = still ? 1 : Math.min(1, Math.max(0, (now - t0) / 1300));
    s.textContent = p < 1 ? '-' + Math.round(-end * (1 - (1 - p) ** 3)) + '%' : txt;
    if (p < 1) requestAnimationFrame(tick);
   };
   requestAnimationFrame(tick);
  });
  const io2 = new IntersectionObserver(es => { if (es[0].isIntersecting) { bars.classList.add('on'); count(); io2.disconnect(); } }, {threshold: .3});
  io2.observe(bars);
  /* luz que segue o mouse nos cartões */
  document.querySelectorAll('.pc, .ft, .st').forEach(c => c.addEventListener('pointermove', e => {
   if (still) return;
   const r = c.getBoundingClientRect();
   c.style.setProperty('--mx', e.clientX - r.left + 'px');
   c.style.setProperty('--my', e.clientY - r.top + 'px');
  }));
  let hold = false;
  ['mouseenter','focusin','touchstart'].forEach(ev => track.addEventListener(ev, () => hold = true, {passive:true}));
  ['mouseleave','focusout'].forEach(ev => track.addEventListener(ev, () => hold = false));
  setInterval(() => {
   if (hold || still || document.hidden) return;
   if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 8) track.scrollTo({left:0, behavior:'smooth'}); else step(1);
  }, 3200);
 }

 /* menu em pílula: marca a seção visível */
 const pills = [...document.querySelectorAll('.pills a')];
 const secs = pills.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
 const mark = () => {
  const y = scrollY + innerHeight * .35;
  let cur = secs[0];
  for (const s of secs) if (s.offsetTop <= y) cur = s;
  pills.forEach(a => {
   const on = a.getAttribute('href') === '#' + cur.id;
   a.classList.toggle('on', on);
   on ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current');
  });
 };
 addEventListener('scroll', mark, {passive: true});
 setStill(still);
 mark();
}

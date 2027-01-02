/* Páginas dos Produtos vitrine (/produtos/...), geradas pelo painel a partir de /produtos-modelo.html.
   Só faz o link do grupo e as medições: o conteúdo já vem pronto no HTML. */
{
 /* o link do grupo vem do botão do topo do modelo (assim fica num lugar só nas páginas do catálogo) */
 const topo = document.querySelector('.top .go');
 const LINK_DO_GRUPO = topo ? topo.href : '';
 const pagina = document.querySelector('.pv');
 const dados = pagina ? pagina.dataset : {};

 /* todos os botões do grupo: mesmo link, nova aba, e contam como conversão (Google Ads) e Lead (Meta) */
 for (const a of document.querySelectorAll('.go')) {
  if (LINK_DO_GRUPO) a.href = LINK_DO_GRUPO;
  a.target = '_blank';
  a.rel = 'noopener';
  a.addEventListener('click', () => {
   if (typeof window.gtag === 'function') window.gtag('event', 'conversion', { send_to: 'AW-369195460/zvnUCJiY8fsCEMTzhbAB' });
   if (typeof window.fbq === 'function') window.fbq('track', 'Lead', { content_name: 'Grupo WhatsApp', content_category: dados.categoria || '' });
  });
 }

 /* página de produto aberta: ViewContent (o Meta usa para saber quem se interessou por qual produto) */
 if (dados.pagina === 'produto' && typeof window.fbq === 'function') {
  window.fbq('track', 'ViewContent', { content_ids: [dados.produto], content_type: 'product', content_category: dados.categoria || '' });
 }

 /* clique em "Ver na loja": evento próprio, separado da entrada no grupo */
 for (const a of document.querySelectorAll('.pv-loja-link')) a.addEventListener('click', () => {
  const info = { loja: a.dataset.loja || '', produto: a.dataset.produto || '', categoria: a.dataset.categoria || '' };
  if (typeof window.fbq === 'function') window.fbq('trackCustom', 'CliqueLoja', info);
  if (typeof window.gtag === 'function') window.gtag('event', 'clique_loja', info);
 });
}

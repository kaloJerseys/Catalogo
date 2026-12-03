/* Decoración de temporada. Se activa solo cuando la hoja navidad.css está cargada. */
(() => {
  'use strict';
  if (typeof document === 'undefined') return;
  function decorate() {
    if (getComputedStyle(document.documentElement).getPropertyValue('--kalo-navidad').trim() !== '1') return;
    if (document.body.classList.contains('kalo-navidad')) return;
    const hero = document.querySelector('.hero');
    if (!hero) return;
    document.body.classList.add('kalo-navidad');

    const stars = '<span aria-hidden="true">✦</span>';
    const branch = '<svg viewBox="0 0 420 72" aria-hidden="true" focusable="false"><path d="M0 8Q210 81 420 8" fill="none" stroke="#1c513e" stroke-width="10"/><path d="M0 8Q210 81 420 8" fill="none" stroke="#38735a" stroke-width="5" stroke-dasharray="3 11"/><g fill="#d6ad65"><circle cx="57" cy="26" r="4"/><circle cx="160" cy="48" r="4"/><circle cx="269" cy="46" r="4"/><circle cx="371" cy="24" r="4"/></g><g fill="#aa3541" stroke="#fff4df" stroke-width="1.5"><circle cx="105" cy="50" r="10"/><circle cx="211" cy="59" r="11"/><circle cx="322" cy="46" r="9"/></g></svg>';
    function insert(parent, className, content, before = null) {
      if (!parent) return;
      const element = document.createElement('div');
      element.className = className;
      element.innerHTML = content;
      element.dataset.kaloNavidad = '';
      parent.insertBefore(element, before);
    }
    insert(document.body, 'navidad-strip', stars + '<span>Esta Navidad, regala su pasión</span>' + stars, document.querySelector('.announcement'));
    insert(document.querySelector('.hero-art'), 'navidad-guirnalda', branch);
    insert(document.querySelector('.hero-copy'), 'navidad-arbol', `<svg viewBox="0 0 180 280" aria-hidden="true" focusable="false">
      <ellipse cx="90" cy="263" rx="77" ry="9" fill="#204d3d12"/>
      <path d="M81 210h18v40H81z" fill="#876142"/>
      <path d="M90 25 47 103h23l-39 62h24L15 227q75 23 150 0l-40-62h24l-39-62h23Z" fill="#204d3d"/>
      <path d="m90 25 4 77H70l-15 63h29l6 74q-40-1-75-12l40-62H31l39-62H47Z" fill="#347055"/>
      <g fill="none" stroke="#d9b26c" stroke-width="3" stroke-linecap="round">
        <path d="M66 85q27 16 52 11M51 137q39 23 80 15M35 193q57 27 109 16"/>
      </g>
      <g fill="#b53947" stroke="#ffead5" stroke-width="1.2">
        <circle cx="86" cy="100" r="6"/><circle cx="113" cy="146" r="6"/>
        <circle cx="63" cy="174" r="6"/><circle cx="101" cy="213" r="7"/>
      </g>
      <g fill="#f8dfa5"><circle cx="93" cy="65" r="3"/><circle cx="72" cy="126" r="3"/><circle cx="110" cy="175" r="3"/><circle cx="49" cy="210" r="3"/><circle cx="132" cy="226" r="3"/></g>
      <path d="m90 5 5 12 13 1-10 9 3 13-11-7-11 7 3-13-10-9 13-1Z" fill="#d4a452" stroke="#f6dfae" stroke-width="1.2"/>
      <rect x="24" y="234" width="46" height="28" rx="3" fill="#aa3541"/>
      <path d="M43 234h8v28h-8zM24 244h46v5H24z" fill="#e9c88f"/>
      <rect x="112" y="226" width="42" height="36" rx="3" fill="#e3c48d"/>
      <path d="M129 226h7v36h-7zM112 237h42v5h-42z" fill="#aa3541"/>
      <path d="M132 225c-24 0-20-18-9-11l9 11 9-11c11-7 15 11-9 11Z" fill="none" stroke="#aa3541" stroke-width="3"/>
    </svg>`);
    insert(document.querySelector('.how-to'), 'navidad-regalos', '<span aria-hidden="true">✦</span> Un regalo que lleva sus colores <span aria-hidden="true">✦</span>');
    insert(document.querySelector('footer'), 'navidad-footer', stars + '<span>Felices fiestas · Kalo Jerseys</span>' + stars);

    const label = document.querySelector('.hero-art .art-label');
    if (label) label.innerHTML = '<small>ESPECIAL NAVIDAD</small>Su equipo.<br>Tu mejor regalo.';
    const stamp = document.querySelector('.passion-stamp');
    if (stamp) stamp.innerHTML = 'PARA<small>REGALAR</small>';
    const bottom = document.querySelector('.art-bottom');
    if (bottom) bottom.textContent = 'REGALOS CON PASIÓN';
    const title = document.querySelector('#catalog-title');
    if (title) title.textContent = 'Regala sus colores';
  }
  // Espera también a los estilos para que quitar cualquiera de los dos archivos desactive la capa.
  if (document.readyState === 'complete') decorate();
  else window.addEventListener('load', decorate, {once:true});
})();

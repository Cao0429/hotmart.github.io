// PIXEL DE FACEBOOK (Meta)
// Escribe tu ID de pixel entre las comillas (solo números). Vacío = apagado.
const PIXEL_ID = '';

if (PIXEL_ID) {
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
  n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
  document,'script','https://connect.facebook.net/en_US/fbevents.js');

  fbq('init', PIXEL_ID);
  fbq('track', 'PageView');   // cuenta cada visita

  // cuenta cada clic en un botón de compra
  document.addEventListener('click', function (e) {
    if (e.target.closest('a[href*="hotm"]')) fbq('trackCustom', 'ClicComprar');
  });
}

(() => {
  const GUIAS_EDITORIALES = [
    {
      badge: 'Herramienta gratuita · 1 a 4 firmantes',
      titulo: 'Verificador de Garantías de Alquiler',
      detalle: 'Comprobá en 30 segundos qué documentación exigen Porto Seguro, Sura, Mapfre y Santander según recibos, antigüedad o unipersonal.',
      href: '/garantias-alquiler/',
      cta: 'Abrir verificador →'
    },
    {
      badge: 'Guía pilar · Alquiler anual en Uruguay',
      titulo: 'Requisitos de Garantía y Continuidad BPS',
      detalle: 'Las 8 preguntas reales sobre 3 vs. 6 recibos, regla del 30%, cambio de empleo sin corte en BPS y residencia extranjera.',
      href: '/novedades-del-este/requisitos-garantia-alquiler-anual-uruguay-porto-sura-mapfre-recibos/',
      cta: 'Leer guía completa →'
    },
    {
      badge: 'International Buyers (EN / ES)',
      titulo: 'Foreign Buyers, KYC & Allied Notary Guide',
      detalle: 'Exact documentation for non-residents, Law 18.795 tax exemptions and remote closing workflow in Punta del Este and Maldonado.',
      href: '/novedades-del-este/how-to-buy-property-in-punta-del-este-uruguay-foreigners-notary-guide/',
      cta: 'Read guide →'
    },
    {
      badge: 'Análisis territorial y mercado',
      titulo: 'Novedades del Este',
      detalle: 'Guías comparativas de zonas, etapas de compra, avances de obra y criterios de decisión en Punta del Este y Maldonado.',
      href: '/novedades-del-este/',
      cta: 'Ver publicaciones →'
    }
  ];

  window.ZAGUAN_GUIAS_EDITORIALES = GUIAS_EDITORIALES;

  function hydrate() {
    document.querySelectorAll('[data-zaguan-link-reciente]').forEach((a) => {
      const esAlquiler = a.dataset.zaguanLinkReciente !== 'venta';
      a.href = esAlquiler
        ? '/garantias-alquiler/'
        : '/novedades-del-este/';
      if (!a.dataset.keepText) {
        a.textContent = esAlquiler
          ? 'Verificador de Garantías de Alquiler'
          : 'Novedades del Este';
      }
    });

    const grids = document.querySelectorAll('[data-zaguan-grilla-recientes]');
    if (!grids.length) return;
    grids.forEach((box) => {
      box.innerHTML =
        '<div style="background:#E8E4DA;border:1px solid #CDD0C9;padding:24px;margin:28px 0;">' +
          '<p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#123B4A;">Guías y herramientas ZAGUÁN</p>' +
          '<h3 style="margin:0 0 14px;font-family:Archivo,Arial,sans-serif;font-size:22px;color:#081521;">Seguí consultando nuestras guías y el verificador gratuito</h3>' +
          '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px;">' +
            GUIAS_EDITORIALES.map((it) =>
              '<div style="background:#F3F0E8;border:1px solid #CDD0C9;padding:14px;display:flex;flex-direction:column;justify-content:space-between;gap:10px;">' +
                '<div>' +
                  '<span style="display:inline-block;font-size:10px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#123B4A;margin-bottom:4px;">' + it.badge + '</span>' +
                  '<h4 style="margin:0 0 4px;font-family:Archivo,Arial,sans-serif;font-size:16px;color:#081521;">' + it.titulo + '</h4>' +
                  '<p style="margin:0;font-size:13px;color:#123B4A;line-height:1.45;">' + it.detalle + '</p>' +
                '</div>' +
                '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
                  '<a href="' + it.href + '" style="font-size:11.5px;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;background:#081521;color:#F3F0E8;padding:8px 12px;text-decoration:none;">' + it.cta + '</a>' +
                '</div>' +
              '</div>'
            ).join('') +
          '</div>' +
        '</div>';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', hydrate);
  } else {
    hydrate();
  }
})();

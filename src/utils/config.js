// ============================================================
// CONFIGURACIÓN DEL NEGOCIO — Librería Casa de Papel
// Editar estos valores para personalizar el sistema
// ============================================================

export const NEGOCIO = {
  nombre:       'Librería Casa de Papel',
  slogan:       'Tu librería de confianza en Tucumán',
  telefono:     '543816419602',          // WhatsApp del negocio (sin +)
  alias_mp:     'casadepapel.mp',        // Alias Mercado Pago para transferencias
  cbu:          '',                      // CBU opcional
  direccion:    'San Miguel de Tucumán', // Dirección del local
  horario:      'Lun–Sáb 9:00 a 20:00',
  instagram:    '@libreriacasadepapel',
  logo:         '/logo.png',             // ← GUARDAR el logo en public/logo.png (PNG con fondo blanco/transparente)
  logo_svg:     '/logo.svg',             // Fallback SVG si no hay PNG
};

// Genera el link de WhatsApp con un texto pre-cargado
export const generarLinkWhatsApp = (pedido, items, cliente, total) => {
  const formatP = (n) => `$${Number(n).toLocaleString('es-AR', { minimumFractionDigits: 2 })}`;
  const formatFecha = (d) => new Date(d).toLocaleString('es-AR', { dateStyle: 'long', timeStyle: 'short' });

  const lineas = items
    .map(i => `  • ${i.titulo_producto} x${i.cantidad} → ${formatP(i.subtotal)}`)
    .join('\n');

  const msg = [
    `🛒 *NUEVO PEDIDO — ${NEGOCIO.nombre}*`,
    `━━━━━━━━━━━━━━━━━━━━━━`,
    `📋 Nº Pedido: *${pedido.numero_ticket}*`,
    `📅 Fecha: ${formatFecha(pedido.fecha_pedido)}`,
    ``,
    `👤 *DATOS DEL CLIENTE*`,
    `Nombre: ${cliente.nombre_apellido}`,
    `📱 Teléfono: ${cliente.telefono}`,
    cliente.email ? `📧 Email: ${cliente.email}` : '',
    pedido.direccion_entrega ? `🏠 Dirección: ${pedido.direccion_entrega}` : '',
    ``,
    `📦 *PRODUCTOS*`,
    lineas,
    ``,
    `💰 *TOTAL: ${formatP(total)}*`,
    `━━━━━━━━━━━━━━━━━━━━━━`,
    `🚚 Entrega: ${pedido.forma_entrega}`,
    `💳 Pago: ${pedido.forma_pago}`,
    pedido.observaciones_cliente ? `📝 Obs: ${pedido.observaciones_cliente}` : '',
  ].filter(Boolean).join('\n');

  return `https://wa.me/${NEGOCIO.telefono}?text=${encodeURIComponent(msg)}`;
};

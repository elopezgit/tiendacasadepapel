import { supabase } from './supabaseClient';

// Generar número de ticket único
const generarNumeroTicket = () => {
  const fecha = new Date();
  const y = fecha.getFullYear().toString().slice(-2);
  const m = String(fecha.getMonth() + 1).padStart(2, '0');
  const d = String(fecha.getDate()).padStart(2, '0');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `CDP-${y}${m}${d}-${rand}`;
};

// Crear pedido completo con detalle
export const crearPedido = async ({ pedido, detalle }) => {
  let numero_ticket = generarNumeroTicket();

  // Verificar unicidad del ticket
  let intentos = 0;
  while (intentos < 5) {
    const { data: existe } = await supabase
      .from('pedidos')
      .select('numero_ticket')
      .eq('numero_ticket', numero_ticket)
      .single();
    if (!existe) break;
    numero_ticket = generarNumeroTicket();
    intentos++;
  }

  // Insertar pedido
  const { data: pedidoCreado, error: pedidoError } = await supabase
    .from('pedidos')
    .insert([{ ...pedido, numero_ticket, estado_pedido: 'Pendiente' }])
    .select()
    .single();
  if (pedidoError) throw pedidoError;

  // Insertar detalle
  const detalleConId = detalle.map((item) => ({
    ...item,
    id_pedido: pedidoCreado.id_pedido,
  }));
  const { error: detalleError } = await supabase
    .from('pedido_detalle')
    .insert(detalleConId);
  if (detalleError) throw detalleError;

  return pedidoCreado;
};

// Obtener todos los pedidos con cliente
export const getPedidos = async (filtros = {}) => {
  let query = supabase
    .from('pedidos')
    .select('*, clientes(nombre_apellido, telefono, email)')
    .order('fecha_pedido', { ascending: false });

  if (filtros.estado) query = query.eq('estado_pedido', filtros.estado);
  if (filtros.busqueda) {
    query = query.or(
      `numero_ticket.ilike.%${filtros.busqueda}%`
    );
  }

  const { data, error } = await query;
  if (error) throw error;
  return data;
};

// Obtener pedido completo con detalle
export const getPedidoCompleto = async (id) => {
  const { data: pedido, error: pedidoError } = await supabase
    .from('pedidos')
    .select('*, clientes(nombre_apellido, telefono, email, direccion)')
    .eq('id_pedido', id)
    .single();
  if (pedidoError) throw pedidoError;

  const { data: detalle, error: detalleError } = await supabase
    .from('pedido_detalle')
    .select('*')
    .eq('id_pedido', id);
  if (detalleError) throw detalleError;

  return { ...pedido, detalle };
};

// Actualizar estado del pedido
export const updateEstadoPedido = async (id, estado, observaciones_internas = null) => {
  const updates = {
    estado_pedido: estado,
    fecha_actualizacion: new Date().toISOString(),
  };
  if (observaciones_internas !== null) {
    updates.observaciones_internas = observaciones_internas;
  }
  const { data, error } = await supabase
    .from('pedidos')
    .update(updates)
    .eq('id_pedido', id)
    .select()
    .single();
  if (error) throw error;
  return data;
};

// Dashboard: estadísticas
export const getDashboardStats = async () => {
  const hoy = new Date().toISOString().split('T')[0];

  const [pendiente, preparacion, enviado, finalizado, totalHoy] = await Promise.all([
    supabase.from('pedidos').select('id_pedido', { count: 'exact' }).eq('estado_pedido', 'Pendiente'),
    supabase.from('pedidos').select('id_pedido', { count: 'exact' }).eq('estado_pedido', 'En preparación'),
    supabase.from('pedidos').select('id_pedido', { count: 'exact' }).eq('estado_pedido', 'Enviado'),
    supabase.from('pedidos').select('id_pedido', { count: 'exact' }).eq('estado_pedido', 'Finalizado'),
    supabase.from('pedidos').select('total').gte('fecha_pedido', `${hoy}T00:00:00`).eq('estado_pedido', 'Finalizado'),
  ]);

  const ventaHoy = totalHoy.data?.reduce((acc, p) => acc + (p.total || 0), 0) || 0;

  const { data: ultimos } = await supabase
    .from('pedidos')
    .select('*, clientes(nombre_apellido)')
    .order('fecha_pedido', { ascending: false })
    .limit(5);

  return {
    pendiente: pendiente.count || 0,
    preparacion: preparacion.count || 0,
    enviado: enviado.count || 0,
    finalizado: finalizado.count || 0,
    ventaHoy,
    ultimos: ultimos || [],
  };
};

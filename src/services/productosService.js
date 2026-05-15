import { supabase } from './supabaseClient';

// Obtener productos activos con filtros opcionales
export const getProductos = async ({ idCategoria, idSubcategoria, busqueda } = {}) => {
  let query = supabase
    .from('productos')
    .select('*, categorias(nombre), subcategorias(nombre)')
    .eq('estado', true)
    .order('fecha_creacion', { ascending: false });

  if (idCategoria) query = query.eq('id_categoria', idCategoria);
  if (idSubcategoria) query = query.eq('id_subcategoria', idSubcategoria);
  if (busqueda) {
    query = query.or(`titulo.ilike.%${busqueda}%,descripcion.ilike.%${busqueda}%`);
  }

  const { data, error } = await query;
  if (error) throw error;
  return data;
};

// Obtener todos los productos (admin)
export const getProductosAdmin = async () => {
  const { data, error } = await supabase
    .from('productos')
    .select('*, categorias(nombre), subcategorias(nombre)')
    .order('fecha_creacion', { ascending: false });
  if (error) throw error;
  return data;
};

// Obtener producto por id
export const getProductoById = async (id) => {
  const { data, error } = await supabase
    .from('productos')
    .select('*, categorias(nombre), subcategorias(nombre)')
    .eq('id_producto', id)
    .single();
  if (error) throw error;
  return data;
};

// Crear producto
export const createProducto = async (producto) => {
  const { data, error } = await supabase
    .from('productos')
    .insert([{ ...producto, fecha_actualizacion: new Date().toISOString() }])
    .select()
    .single();
  if (error) throw error;
  return data;
};

// Actualizar producto
export const updateProducto = async (id, producto) => {
  const { data, error } = await supabase
    .from('productos')
    .update({ ...producto, fecha_actualizacion: new Date().toISOString() })
    .eq('id_producto', id)
    .select()
    .single();
  if (error) throw error;
  return data;
};

// Eliminar producto
export const deleteProducto = async (id) => {
  const { error } = await supabase
    .from('productos')
    .delete()
    .eq('id_producto', id);
  if (error) throw error;
};

// Toggle estado producto
export const toggleProductoEstado = async (id, estado) => {
  const { data, error } = await supabase
    .from('productos')
    .update({ estado: !estado, fecha_actualizacion: new Date().toISOString() })
    .eq('id_producto', id)
    .select()
    .single();
  if (error) throw error;
  return data;
};

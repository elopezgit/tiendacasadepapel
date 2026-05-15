import { supabase } from './supabaseClient';

// Obtener subcategorías activas (opcionalmente filtradas por categoría)
export const getSubcategorias = async (idCategoria = null) => {
  let query = supabase
    .from('subcategorias')
    .select('*, categorias(nombre)')
    .eq('estado', true)
    .order('nombre');
  if (idCategoria) {
    query = query.eq('id_categoria', idCategoria);
  }
  const { data, error } = await query;
  if (error) throw error;
  return data;
};

// Obtener todas las subcategorías (admin)
export const getSubcategoriasAdmin = async () => {
  const { data, error } = await supabase
    .from('subcategorias')
    .select('*, categorias(nombre)')
    .order('fecha_creacion', { ascending: false });
  if (error) throw error;
  return data;
};

// Crear subcategoría
export const createSubcategoria = async (subcategoria) => {
  const { data, error } = await supabase
    .from('subcategorias')
    .insert([subcategoria])
    .select()
    .single();
  if (error) throw error;
  return data;
};

// Actualizar subcategoría
export const updateSubcategoria = async (id, subcategoria) => {
  const { data, error } = await supabase
    .from('subcategorias')
    .update(subcategoria)
    .eq('id_subcategoria', id)
    .select()
    .single();
  if (error) throw error;
  return data;
};

// Eliminar subcategoría
export const deleteSubcategoria = async (id) => {
  const { error } = await supabase
    .from('subcategorias')
    .delete()
    .eq('id_subcategoria', id);
  if (error) throw error;
};

// Toggle estado subcategoría
export const toggleSubcategoriaEstado = async (id, estado) => {
  const { data, error } = await supabase
    .from('subcategorias')
    .update({ estado: !estado })
    .eq('id_subcategoria', id)
    .select()
    .single();
  if (error) throw error;
  return data;
};

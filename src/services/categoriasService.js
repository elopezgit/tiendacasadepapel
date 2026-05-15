import { supabase } from './supabaseClient';

// Obtener todas las categorías activas
export const getCategorias = async () => {
  const { data, error } = await supabase
    .from('categorias')
    .select('*')
    .eq('estado', true)
    .order('nombre');
  if (error) throw error;
  return data;
};

// Obtener todas las categorías (admin)
export const getCategoriasAdmin = async () => {
  const { data, error } = await supabase
    .from('categorias')
    .select('*')
    .order('fecha_creacion', { ascending: false });
  if (error) throw error;
  return data;
};

// Crear categoría
export const createCategoria = async (categoria) => {
  const { data, error } = await supabase
    .from('categorias')
    .insert([categoria])
    .select()
    .single();
  if (error) throw error;
  return data;
};

// Actualizar categoría
export const updateCategoria = async (id, categoria) => {
  const { data, error } = await supabase
    .from('categorias')
    .update(categoria)
    .eq('id_categoria', id)
    .select()
    .single();
  if (error) throw error;
  return data;
};

// Eliminar categoría
export const deleteCategoria = async (id) => {
  const { error } = await supabase
    .from('categorias')
    .delete()
    .eq('id_categoria', id);
  if (error) throw error;
};

// Toggle estado categoría
export const toggleCategoriaEstado = async (id, estado) => {
  const { data, error } = await supabase
    .from('categorias')
    .update({ estado: !estado })
    .eq('id_categoria', id)
    .select()
    .single();
  if (error) throw error;
  return data;
};

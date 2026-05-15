import { supabase } from './supabaseClient';

// Crear o reutilizar cliente por teléfono
export const upsertCliente = async (cliente) => {
  const { data: existente } = await supabase
    .from('clientes')
    .select('*')
    .eq('telefono', cliente.telefono)
    .single();

  if (existente) {
    const { data, error } = await supabase
      .from('clientes')
      .update({
        nombre_apellido: cliente.nombre_apellido,
        email: cliente.email,
        direccion: cliente.direccion,
      })
      .eq('id_cliente', existente.id_cliente)
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  const { data, error } = await supabase
    .from('clientes')
    .insert([cliente])
    .select()
    .single();
  if (error) throw error;
  return data;
};

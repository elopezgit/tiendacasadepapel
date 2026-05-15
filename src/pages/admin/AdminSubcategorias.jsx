import { useState, useEffect } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import { getSubcategoriasAdmin, createSubcategoria, updateSubcategoria, deleteSubcategoria, toggleSubcategoriaEstado } from '../../services/subcategoriasService';
import { getCategoriasAdmin } from '../../services/categoriasService';
import { toast } from 'react-toastify';
import { Plus, Pencil, Trash2, ToggleLeft, ToggleRight, X, Loader } from 'lucide-react';

const EMPTY = { nombre: '', descripcion: '', id_categoria: '', estado: true };

export default function AdminSubcategorias() {
  const [subs, setSubs] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editando, setEditando] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [guardando, setGuardando] = useState(false);

  const cargar = async () => {
    try {
      const [s, c] = await Promise.all([getSubcategoriasAdmin(), getCategoriasAdmin()]);
      setSubs(s); setCategorias(c);
    } catch { toast.error('Error al cargar'); }
    finally { setCargando(false); }
  };
  useEffect(() => { cargar(); }, []);

  const abrirCrear = () => { setForm(EMPTY); setEditando(null); setModalOpen(true); };
  const abrirEditar = (s) => { setForm({ nombre: s.nombre, descripcion: s.descripcion || '', id_categoria: s.id_categoria, estado: s.estado }); setEditando(s); setModalOpen(true); };

  const handleGuardar = async (e) => {
    e.preventDefault();
    if (!form.nombre.trim()) { toast.error('Nombre requerido'); return; }
    if (!form.id_categoria) { toast.error('Seleccioná una categoría'); return; }
    setGuardando(true);
    try {
      if (editando) { await updateSubcategoria(editando.id_subcategoria, form); toast.success('Actualizada'); }
      else { await createSubcategoria(form); toast.success('Creada'); }
      setModalOpen(false); cargar();
    } catch { toast.error('Error al guardar'); }
    finally { setGuardando(false); }
  };

  const handleEliminar = async (s) => {
    if (!confirm(`¿Eliminar "${s.nombre}"?`)) return;
    try { await deleteSubcategoria(s.id_subcategoria); toast.success('Eliminada'); cargar(); }
    catch { toast.error('Error al eliminar'); }
  };

  const handleToggle = async (s) => {
    try { await toggleSubcategoriaEstado(s.id_subcategoria, s.estado); toast.success('Estado actualizado'); cargar(); }
    catch { toast.error('Error'); }
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <main className="admin-main">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
          <h2 className="admin-title" style={{ margin: 0 }}>🗂️ Subcategorías</h2>
          <button className="btn btn-primary" onClick={abrirCrear}><Plus size={16} /> Nueva</button>
        </div>

        <div className="admin-card">
          {cargando ? <div style={{ textAlign: 'center', padding: '2rem' }}><Loader className="spinner" size={32} style={{ margin: '0 auto' }} /></div> : (
            <table className="admin-table">
              <thead><tr><th>Nombre</th><th>Categoría</th><th>Estado</th><th>Acciones</th></tr></thead>
              <tbody>
                {subs.map(s => (
                  <tr key={s.id_subcategoria}>
                    <td style={{ fontWeight: 600 }}>{s.nombre}</td>
                    <td style={{ color: 'var(--admin-muted)', fontSize: '0.85rem' }}>{s.categorias?.nombre || '-'}</td>
                    <td><span className={`badge ${s.estado ? 'badge-active' : 'badge-inactive'}`}>{s.estado ? 'Activa' : 'Inactiva'}</span></td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.4rem' }}>
                        <button className="btn btn-ghost btn-sm" onClick={() => abrirEditar(s)}><Pencil size={15} /></button>
                        <button className="btn btn-ghost btn-sm" onClick={() => handleToggle(s)} style={{ color: s.estado ? '#f59e0b' : '#22c55e' }}>
                          {s.estado ? <ToggleRight size={15} /> : <ToggleLeft size={15} />}
                        </button>
                        <button className="btn btn-ghost btn-sm" onClick={() => handleEliminar(s)} style={{ color: '#f87171' }}><Trash2 size={15} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {modalOpen && (
          <div className="modal-overlay">
            <div className="modal modal-admin">
              <div className="modal-header">
                <h3 className="modal-title">{editando ? 'Editar' : 'Nueva'} subcategoría</h3>
                <button className="btn btn-ghost btn-sm" onClick={() => setModalOpen(false)} style={{ color: '#fff' }}><X size={18} /></button>
              </div>
              <form onSubmit={handleGuardar}>
                <div className="form-group">
                  <label className="form-label">Categoría *</label>
                  <select className="admin-input" value={form.id_categoria} onChange={e => setForm(p => ({ ...p, id_categoria: e.target.value }))} required>
                    <option value="">Seleccionar...</option>
                    {categorias.map(c => <option key={c.id_categoria} value={c.id_categoria}>{c.nombre}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Nombre *</label>
                  <input className="admin-input" value={form.nombre} onChange={e => setForm(p => ({ ...p, nombre: e.target.value }))} placeholder="Ej: Cuadernos" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Descripción</label>
                  <textarea className="admin-input" value={form.descripcion} onChange={e => setForm(p => ({ ...p, descripcion: e.target.value }))} rows={2} style={{ resize: 'vertical' }} />
                </div>
                <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <input type="checkbox" id="estado_sub" checked={form.estado} onChange={e => setForm(p => ({ ...p, estado: e.target.checked }))} style={{ width: 'auto' }} />
                  <label htmlFor="estado_sub" style={{ color: 'var(--admin-muted)', fontSize: '0.875rem' }}>Activa</label>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
                  <button type="button" className="btn btn-ghost" onClick={() => setModalOpen(false)} style={{ flex: 1, border: '1px solid var(--admin-border)' }}>Cancelar</button>
                  <button type="submit" className="btn btn-primary" style={{ flex: 1 }} disabled={guardando}>
                    {guardando ? <Loader className="spinner" size={16} /> : 'Guardar'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

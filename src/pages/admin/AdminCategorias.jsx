import { useState, useEffect } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import { getCategoriasAdmin, createCategoria, updateCategoria, deleteCategoria, toggleCategoriaEstado } from '../../services/categoriasService';
import { toast } from 'react-toastify';
import { Plus, Pencil, Trash2, ToggleLeft, ToggleRight, X, Loader } from 'lucide-react';

const EMPTY = { nombre: '', descripcion: '', estado: true };

export default function AdminCategorias() {
  const [categorias, setCategorias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editando, setEditando] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [guardando, setGuardando] = useState(false);

  const cargar = () => getCategoriasAdmin().then(setCategorias).catch(() => toast.error('Error al cargar')).finally(() => setCargando(false));
  useEffect(() => { cargar(); }, []);

  const abrirCrear = () => { setForm(EMPTY); setEditando(null); setModalOpen(true); };
  const abrirEditar = (cat) => { setForm({ nombre: cat.nombre, descripcion: cat.descripcion || '', estado: cat.estado }); setEditando(cat); setModalOpen(true); };

  const handleGuardar = async (e) => {
    e.preventDefault();
    if (!form.nombre.trim()) { toast.error('El nombre es obligatorio'); return; }
    setGuardando(true);
    try {
      if (editando) {
        await updateCategoria(editando.id_categoria, form);
        toast.success('Categoría actualizada');
      } else {
        await createCategoria(form);
        toast.success('Categoría creada');
      }
      setModalOpen(false);
      cargar();
    } catch { toast.error('Error al guardar'); }
    finally { setGuardando(false); }
  };

  const handleEliminar = async (cat) => {
    if (!confirm(`¿Eliminar "${cat.nombre}"?`)) return;
    try {
      await deleteCategoria(cat.id_categoria);
      toast.success('Eliminada');
      cargar();
    } catch { toast.error('No se puede eliminar (tiene productos asociados)'); }
  };

  const handleToggle = async (cat) => {
    try {
      await toggleCategoriaEstado(cat.id_categoria, cat.estado);
      toast.success(`${cat.estado ? 'Desactivada' : 'Activada'}`);
      cargar();
    } catch { toast.error('Error'); }
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <main className="admin-main">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
          <h2 className="admin-title" style={{ margin: 0 }}>🏷️ Categorías</h2>
          <button className="btn btn-primary" onClick={abrirCrear}><Plus size={16} /> Nueva</button>
        </div>

        <div className="admin-card">
          {cargando ? (
            <div style={{ textAlign: 'center', padding: '2rem' }}><Loader className="spinner" size={32} style={{ margin: '0 auto' }} /></div>
          ) : (
            <table className="admin-table">
              <thead><tr><th>#</th><th>Nombre</th><th>Descripción</th><th>Estado</th><th>Acciones</th></tr></thead>
              <tbody>
                {categorias.map((cat) => (
                  <tr key={cat.id_categoria}>
                    <td style={{ fontSize: '0.75rem', color: 'var(--admin-muted)' }}>{cat.id_categoria}</td>
                    <td style={{ fontWeight: 600 }}>{cat.nombre}</td>
                    <td style={{ color: 'var(--admin-muted)', fontSize: '0.85rem', maxWidth: 200 }}>{cat.descripcion || '-'}</td>
                    <td><span className={`badge ${cat.estado ? 'badge-active' : 'badge-inactive'}`}>{cat.estado ? 'Activa' : 'Inactiva'}</span></td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.4rem' }}>
                        <button className="btn btn-ghost btn-sm" onClick={() => abrirEditar(cat)} title="Editar"><Pencil size={15} /></button>
                        <button className="btn btn-ghost btn-sm" onClick={() => handleToggle(cat)} title="Toggle estado" style={{ color: cat.estado ? '#f59e0b' : '#22c55e' }}>
                          {cat.estado ? <ToggleRight size={15} /> : <ToggleLeft size={15} />}
                        </button>
                        <button className="btn btn-ghost btn-sm" onClick={() => handleEliminar(cat)} title="Eliminar" style={{ color: '#f87171' }}><Trash2 size={15} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Modal */}
        {modalOpen && (
          <div className="modal-overlay">
            <div className="modal modal-admin">
              <div className="modal-header">
                <h3 className="modal-title">{editando ? 'Editar categoría' : 'Nueva categoría'}</h3>
                <button className="btn btn-ghost btn-sm" onClick={() => setModalOpen(false)} style={{ color: '#fff' }}><X size={18} /></button>
              </div>
              <form onSubmit={handleGuardar}>
                <div className="form-group">
                  <label className="form-label">Nombre *</label>
                  <input className="admin-input" value={form.nombre} onChange={e => setForm(p => ({ ...p, nombre: e.target.value }))} placeholder="Ej: Papelería" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Descripción</label>
                  <textarea className="admin-input" value={form.descripcion} onChange={e => setForm(p => ({ ...p, descripcion: e.target.value }))} rows={3} style={{ resize: 'vertical' }} />
                </div>
                <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <input type="checkbox" id="estado_cat" checked={form.estado} onChange={e => setForm(p => ({ ...p, estado: e.target.checked }))} style={{ width: 'auto' }} />
                  <label htmlFor="estado_cat" style={{ color: 'var(--admin-muted)', fontSize: '0.875rem' }}>Activa</label>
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

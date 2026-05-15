import { useState, useEffect } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import { getProductosAdmin, createProducto, updateProducto, deleteProducto, toggleProductoEstado } from '../../services/productosService';
import { getCategoriasAdmin } from '../../services/categoriasService';
import { getSubcategoriasAdmin } from '../../services/subcategoriasService';
import { toast } from 'react-toastify';
import { Plus, Pencil, Trash2, ToggleLeft, ToggleRight, X, Loader } from 'lucide-react';

const EMPTY = { titulo: '', descripcion: '', precio: '', stock: '', foto_url: '', id_categoria: '', id_subcategoria: '', destacado: false, estado: true };

export default function AdminProductos() {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [todasSubs, setTodasSubs] = useState([]);
  const [subsFiltradas, setSubsFiltradas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editando, setEditando] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [guardando, setGuardando] = useState(false);
  const [filtroEstado, setFiltroEstado] = useState('todos');

  const cargar = async () => {
    try {
      const [p, c, s] = await Promise.all([getProductosAdmin(), getCategoriasAdmin(), getSubcategoriasAdmin()]);
      setProductos(p); setCategorias(c); setTodasSubs(s);
    } catch { toast.error('Error al cargar'); }
    finally { setCargando(false); }
  };
  useEffect(() => { cargar(); }, []);

  const setF = (k, v) => setForm(p => ({ ...p, [k]: v }));

  // Filtrar subcategorías al cambiar categoría
  useEffect(() => {
    if (form.id_categoria) {
      setSubsFiltradas(todasSubs.filter(s => String(s.id_categoria) === String(form.id_categoria)));
    } else {
      setSubsFiltradas([]);
    }
    setF('id_subcategoria', '');
  }, [form.id_categoria, todasSubs]);

  const abrirCrear = () => { setForm(EMPTY); setEditando(null); setModalOpen(true); };
  const abrirEditar = (p) => {
    setForm({
      titulo: p.titulo, descripcion: p.descripcion || '', precio: p.precio,
      stock: p.stock ?? '', foto_url: p.foto_url || '',
      id_categoria: p.id_categoria || '', id_subcategoria: p.id_subcategoria || '',
      destacado: p.destacado || false, estado: p.estado,
    });
    setEditando(p); setModalOpen(true);
  };

  const handleGuardar = async (e) => {
    e.preventDefault();
    if (!form.titulo.trim()) { toast.error('Título requerido'); return; }
    if (!form.precio || isNaN(form.precio)) { toast.error('Precio inválido'); return; }
    setGuardando(true);
    try {
      const data = { ...form, precio: parseFloat(form.precio), stock: form.stock !== '' ? parseInt(form.stock) : null, id_categoria: form.id_categoria || null, id_subcategoria: form.id_subcategoria || null };
      if (editando) { await updateProducto(editando.id_producto, data); toast.success('Actualizado'); }
      else { await createProducto(data); toast.success('Creado'); }
      setModalOpen(false); cargar();
    } catch { toast.error('Error al guardar'); }
    finally { setGuardando(false); }
  };

  const handleEliminar = async (p) => {
    if (!confirm(`¿Eliminar "${p.titulo}"?`)) return;
    try { await deleteProducto(p.id_producto); toast.success('Eliminado'); cargar(); }
    catch { toast.error('Error al eliminar'); }
  };

  const handleToggle = async (p) => {
    try { await toggleProductoEstado(p.id_producto, p.estado); toast.success('Estado actualizado'); cargar(); }
    catch { toast.error('Error'); }
  };

  const productosFiltrados = filtroEstado === 'todos' ? productos : productos.filter(p => (filtroEstado === 'activos' ? p.estado : !p.estado));
  const formatP = (n) => `$${Number(n).toLocaleString('es-AR', { minimumFractionDigits: 2 })}`;

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <main className="admin-main">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <h2 className="admin-title" style={{ margin: 0 }}>📦 Productos</h2>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <select className="admin-input" value={filtroEstado} onChange={e => setFiltroEstado(e.target.value)} style={{ width: 'auto', padding: '0.5rem 0.75rem' }}>
              <option value="todos">Todos</option>
              <option value="activos">Activos</option>
              <option value="inactivos">Inactivos</option>
            </select>
            <button className="btn btn-primary" onClick={abrirCrear}><Plus size={16} /> Nuevo</button>
          </div>
        </div>

        <div className="admin-card">
          {cargando ? <div style={{ textAlign: 'center', padding: '2rem' }}><Loader className="spinner" size={32} style={{ margin: '0 auto' }} /></div> : (
            <table className="admin-table">
              <thead><tr><th>Foto</th><th>Título</th><th>Categoría</th><th>Precio</th><th>Stock</th><th>Estado</th><th>Acciones</th></tr></thead>
              <tbody>
                {productosFiltrados.map(p => (
                  <tr key={p.id_producto}>
                    <td>
                      <img src={p.foto_url || '/placeholder-product.jpg'} alt={p.titulo}
                        onError={e => { e.target.src = '/placeholder-product.jpg'; }}
                        style={{ width: 44, height: 44, borderRadius: 8, objectFit: 'cover' }} />
                    </td>
                    <td>
                      <p style={{ fontWeight: 600, fontSize: '0.875rem' }}>{p.titulo}</p>
                      {p.destacado && <span style={{ fontSize: '0.7rem', color: '#f59e0b' }}>⭐ Destacado</span>}
                    </td>
                    <td style={{ fontSize: '0.8rem', color: 'var(--admin-muted)' }}>
                      {p.categorias?.nombre || '-'}<br />{p.subcategorias?.nombre ? `↳ ${p.subcategorias.nombre}` : ''}
                    </td>
                    <td style={{ fontWeight: 700, color: '#93c5fd' }}>{formatP(p.precio)}</td>
                    <td style={{ color: 'var(--admin-muted)' }}>{p.stock ?? '∞'}</td>
                    <td><span className={`badge ${p.estado ? 'badge-active' : 'badge-inactive'}`}>{p.estado ? 'Activo' : 'Inactivo'}</span></td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.4rem' }}>
                        <button className="btn btn-ghost btn-sm" onClick={() => abrirEditar(p)}><Pencil size={15} /></button>
                        <button className="btn btn-ghost btn-sm" onClick={() => handleToggle(p)} style={{ color: p.estado ? '#f59e0b' : '#22c55e' }}>
                          {p.estado ? <ToggleRight size={15} /> : <ToggleLeft size={15} />}
                        </button>
                        <button className="btn btn-ghost btn-sm" onClick={() => handleEliminar(p)} style={{ color: '#f87171' }}><Trash2 size={15} /></button>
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
            <div className="modal modal-admin" style={{ maxWidth: 600 }}>
              <div className="modal-header">
                <h3 className="modal-title">{editando ? 'Editar' : 'Nuevo'} producto</h3>
                <button className="btn btn-ghost btn-sm" onClick={() => setModalOpen(false)} style={{ color: '#fff' }}><X size={18} /></button>
              </div>
              <form onSubmit={handleGuardar}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                    <label className="form-label">Título *</label>
                    <input className="admin-input" value={form.titulo} onChange={e => setF('titulo', e.target.value)} placeholder="Ej: Cuaderno A4 tapa dura" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Precio *</label>
                    <input className="admin-input" type="number" min="0" step="0.01" value={form.precio} onChange={e => setF('precio', e.target.value)} placeholder="0.00" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Stock</label>
                    <input className="admin-input" type="number" min="0" value={form.stock} onChange={e => setF('stock', e.target.value)} placeholder="Vacío = sin límite" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Categoría</label>
                    <select className="admin-input" value={form.id_categoria} onChange={e => setF('id_categoria', e.target.value)}>
                      <option value="">Sin categoría</option>
                      {categorias.map(c => <option key={c.id_categoria} value={c.id_categoria}>{c.nombre}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Subcategoría</label>
                    <select className="admin-input" value={form.id_subcategoria} onChange={e => setF('id_subcategoria', e.target.value)} disabled={!form.id_categoria}>
                      <option value="">Sin subcategoría</option>
                      {subsFiltradas.map(s => <option key={s.id_subcategoria} value={s.id_subcategoria}>{s.nombre}</option>)}
                    </select>
                  </div>
                  <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                    <label className="form-label">URL de foto</label>
                    <input className="admin-input" value={form.foto_url} onChange={e => setF('foto_url', e.target.value)} placeholder="https://..." />
                    {form.foto_url && <img src={form.foto_url} alt="preview" style={{ marginTop: '0.5rem', height: 64, borderRadius: 8, objectFit: 'cover' }} onError={e => { e.target.style.display = 'none'; }} />}
                  </div>
                  <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                    <label className="form-label">Descripción</label>
                    <textarea className="admin-input" value={form.descripcion} onChange={e => setF('descripcion', e.target.value)} rows={3} style={{ resize: 'vertical' }} />
                  </div>
                  <div style={{ display: 'flex', gap: '1.5rem', gridColumn: '1 / -1' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--admin-muted)', fontSize: '0.875rem', cursor: 'pointer' }}>
                      <input type="checkbox" checked={form.destacado} onChange={e => setF('destacado', e.target.checked)} style={{ width: 'auto' }} />
                      ⭐ Destacado
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--admin-muted)', fontSize: '0.875rem', cursor: 'pointer' }}>
                      <input type="checkbox" checked={form.estado} onChange={e => setF('estado', e.target.checked)} style={{ width: 'auto' }} />
                      Activo
                    </label>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.25rem' }}>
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

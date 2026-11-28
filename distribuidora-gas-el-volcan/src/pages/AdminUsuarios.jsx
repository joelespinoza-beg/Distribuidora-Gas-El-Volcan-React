// src/pages/AdminUsuarios.jsx
import React, { useEffect, useMemo, useState } from 'react';
import PlantillaAdmin from '../components/templates/PlantillaAdmin';
import Boton from '../components/atoms/Boton';
import CampoFormulario from '../components/molecules/CampoFormulario';
import CampoSelector from '../components/molecules/CampoSelector';
import {
  listarUsuarios,
  crearUsuarioAdmin,
  actualizarUsuario,
  cambiarRolUsuario,
  eliminarUsuario,
  reactivarUsuario,
  eliminarUsuarioPermanentemente
} from '../services/usuarioService';
import { listarRepartidores } from '../services/repartidorService';
import { useTituloPagina } from '../hooks/useTituloPagina';
import '../styles/adminUsuarios.css';

const ROLES = [
  { valor: 'cliente', texto: 'Cliente' },
  { valor: 'operadora', texto: 'Operadora' },
  { valor: 'repartidor', texto: 'Repartidor' },
  { valor: 'admin', texto: 'Administrador' }
];

const FORM_INICIAL = {
  nombre: '',
  email: '',
  clave: '',
  rol: 'cliente',
  repartidorCodigo: ''
};

export default function AdminUsuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [repartidores, setRepartidores] = useState([]);
  const [formulario, setFormulario] = useState(FORM_INICIAL);
  const [editandoId, setEditandoId] = useState(null);
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');
  const [filtroEstado, setFiltroEstado] = useState('todas');
  const [campoBusqueda, setCampoBusqueda] = useState('email');
  const [busqueda, setBusqueda] = useState('');

  useTituloPagina('Admin: usuarios');

  async function cargar() {
    try {
      const lista = await listarUsuarios({ incluirInactivos: true });
      setUsuarios(lista);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    let activo = true;
    listarUsuarios({ incluirInactivos: true })
      .then((lista) => {
        if (activo) setUsuarios(lista);
      })
      .catch((err) => {
        if (activo) setError(err.message);
      });
    listarRepartidores()
      .then((lista) => {
        if (activo) setRepartidores(lista);
      })
      .catch((err) => {
        if (activo) setError(err.message);
      });

    return () => {
      activo = false;
    };
  }, []);

  function cambiar(e) {
    setFormulario({ ...formulario, [e.target.name]: e.target.value });
  }

  function iniciarEdicion(usuario) {
    setEditandoId(usuario.id);
    setFormulario({
      nombre: usuario.nombre,
      email: usuario.email,
      clave: '',
      rol: String(usuario.rol).toLowerCase(),
      repartidorCodigo: usuario.repartidorCodigo || ''
    });
    setMensaje('');
    setError('');
  }

  function cancelar() {
    setEditandoId(null);
    setFormulario(FORM_INICIAL);
  }

  async function guardar(e) {
    e.preventDefault();
    try {
      if (editandoId) {
        const usuarioActual = usuarios.find((usuario) => usuario.id === editandoId);
        const cambios = { nombre: formulario.nombre, email: formulario.email };
        if (formulario.clave) cambios.clave = formulario.clave;
        await actualizarUsuario(editandoId, cambios);
        const rolActual = String(usuarioActual?.rol || '').toLowerCase();
        const repartidorActual = usuarioActual?.repartidorCodigo || '';
        if (
          formulario.rol !== rolActual ||
          formulario.repartidorCodigo !== repartidorActual
        ) {
          await cambiarRolUsuario(
            editandoId,
            formulario.rol,
            formulario.repartidorCodigo
          );
        }
        setMensaje('Usuario actualizado correctamente.');
      } else {
        await crearUsuarioAdmin(formulario);
        setMensaje('Usuario creado correctamente.');
      }
      setError('');
      cancelar();
      await cargar();
    } catch (err) {
      setError(err.message);
    }
  }

  async function borrar(usuario) {
    try {
      await eliminarUsuario(usuario.id);
      setMensaje(`La cuenta de ${usuario.nombre} fue desactivada.`);
      setError('');
      await cargar();
    } catch (err) {
      setError(err.message);
    }
  }

  async function reactivar(usuario) {
    try {
      await reactivarUsuario(usuario.id);
      setMensaje(`La cuenta de ${usuario.nombre} fue reactivada.`);
      setError('');
      await cargar();
    } catch (err) {
      setError(err.message);
    }
  }

  async function eliminarPermanentemente(usuario) {
    const confirmado = window.confirm(
      `¿Eliminar permanentemente la cuenta de ${usuario.nombre}? Esta acción no se puede deshacer.`
    );
    if (!confirmado) return;

    try {
      await eliminarUsuarioPermanentemente(usuario.id);
      setMensaje(`La cuenta de ${usuario.nombre} fue eliminada permanentemente.`);
      setError('');
      await cargar();
    } catch (err) {
      setError(err.message);
    }
  }

  const usuariosFiltrados = useMemo(() => {
    const termino = busqueda.trim().toLocaleLowerCase();
    return usuarios.filter((usuario) => {
      const activo = usuario.activo !== false;
      const coincideEstado =
        filtroEstado === 'todas' ||
        (filtroEstado === 'activas' && activo) ||
        (filtroEstado === 'desactivadas' && !activo);
      const valor = String(usuario[campoBusqueda] || '').toLocaleLowerCase();
      return coincideEstado && valor.includes(termino);
    });
  }, [usuarios, filtroEstado, campoBusqueda, busqueda]);

  const filtrosEstado = [
    { valor: 'todas', texto: 'Todas' },
    { valor: 'activas', texto: 'Activas' },
    { valor: 'desactivadas', texto: 'Desactivadas' }
  ];

  return (
    <PlantillaAdmin>
      <h1 className="h3 mb-3">Gestión de usuarios</h1>
      {mensaje && <div className="alert alert-success" role="status">{mensaje}</div>}
      {error && <div className="alert alert-danger" role="alert">{error}</div>}

      <form onSubmit={guardar} className="card p-4 mb-4">
        <h2 className="h5 mb-3">{editandoId ? 'Editar usuario' : 'Nuevo usuario'}</h2>
        <div className="row">
          <div className="col-md-3">
            <CampoFormulario id="u-nombre" name="nombre" label="Nombre" value={formulario.nombre} onChange={cambiar} required />
          </div>
          <div className="col-md-3">
            <CampoFormulario id="u-email" name="email" type="email" label="Correo" value={formulario.email} onChange={cambiar} required />
          </div>
          <div className="col-md-3">
            <CampoFormulario id="u-clave" name="clave" type="password" label={editandoId ? 'Nueva clave (opcional)' : 'Clave'} value={formulario.clave} onChange={cambiar} required={!editandoId} />
          </div>
          <div className="col-md-3">
            <CampoSelector id="u-rol" name="rol" label="Rol" value={formulario.rol} onChange={cambiar} opciones={ROLES} required />
          </div>
          {formulario.rol === 'repartidor' && (
            <div className="col-md-3">
              <CampoSelector
                id="u-repartidor"
                name="repartidorCodigo"
                label="Repartidor asignado"
                value={formulario.repartidorCodigo}
                onChange={cambiar}
                opciones={repartidores.map((repartidor) => ({
                  valor: repartidor.id,
                  texto: repartidor.nombre
                }))}
                placeholder="Selecciona un repartidor"
                required
              />
            </div>
          )}
        </div>
        <div className="d-flex gap-2">
          <Boton type="submit" texto={editandoId ? 'Guardar cambios' : 'Crear usuario'} />
          {editandoId && <Boton texto="Cancelar" variante="outline-secondary" onClick={cancelar} />}
        </div>
      </form>

      <section className="card p-3 mb-3" aria-label="Filtros de usuarios">
        <div className="d-flex flex-column flex-md-row gap-3 justify-content-between align-items-md-center">
          <div
            className={`admin-usuarios__filtros admin-usuarios__filtros--${filtroEstado}`}
            role="group"
            aria-label="Filtrar usuarios por estado"
          >
            <span className="admin-usuarios__filtro-indicador" aria-hidden="true" />
            {filtrosEstado.map((filtro) => (
              <button
                key={filtro.valor}
                type="button"
                className={`admin-usuarios__filtro${filtroEstado === filtro.valor ? ' is-active' : ''}`}
                aria-pressed={filtroEstado === filtro.valor}
                onClick={() => setFiltroEstado(filtro.valor)}
              >
                {filtro.texto}
              </button>
            ))}
          </div>

          <div className="d-flex gap-2 flex-grow-1 justify-content-md-end">
            <label className="visually-hidden" htmlFor="usuarios-campo-busqueda">
              Buscar por
            </label>
            <select
              id="usuarios-campo-busqueda"
              className="form-select"
              aria-label="Buscar por"
              value={campoBusqueda}
              onChange={(evento) => setCampoBusqueda(evento.target.value)}
            >
              <option value="email">Correo</option>
              <option value="nombre">Nombre</option>
            </select>
            <label className="visually-hidden" htmlFor="usuarios-busqueda">
              Buscar usuario
            </label>
            <input
              id="usuarios-busqueda"
              className="form-control"
              type="search"
              aria-label="Buscar usuario"
              placeholder={`Buscar por ${campoBusqueda === 'email' ? 'correo' : 'nombre'}`}
              value={busqueda}
              onChange={(evento) => setBusqueda(evento.target.value)}
            />
          </div>
        </div>
      </section>

      <div className="table-responsive">
        <table className="table table-striped align-middle">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Correo</th>
              <th>Rol</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {usuariosFiltrados.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.nombre}</td>
                <td>{u.email}</td>
                <td><span className="badge bg-secondary text-uppercase">{u.rol}</span></td>
                <td>
                  {u.activo !== false ? 'Activa' : 'Desactivada'}
                </td>
                <td>
                  <div className="d-flex flex-wrap gap-2">
                    <Boton texto="Editar" variante="outline-primary" className="btn-sm" onClick={() => iniciarEdicion(u)} />
                    {u.activo !== false ? (
                      <Boton texto="Desactivar" variante="outline-danger" className="btn-sm" onClick={() => borrar(u)} />
                    ) : (
                      <>
                        <Boton texto="Reactivar" variante="outline-success" className="btn-sm" onClick={() => reactivar(u)} />
                        <Boton texto="Eliminar permanentemente" variante="danger" className="btn-sm" onClick={() => eliminarPermanentemente(u)} />
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
            {usuariosFiltrados.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center text-body-secondary py-4">
                  No se encontraron usuarios para este filtro.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </PlantillaAdmin>
  );
}
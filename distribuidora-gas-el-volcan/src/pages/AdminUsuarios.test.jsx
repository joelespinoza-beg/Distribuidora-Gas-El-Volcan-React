import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AutenticacionContext } from '../context/autenticacionContext';
import {
  eliminarUsuario,
  eliminarUsuarioPermanentemente,
  listarUsuarios,
  reactivarUsuario
} from '../services/usuarioService';
import { listarRepartidores } from '../services/repartidorService';
import AdminUsuarios from './AdminUsuarios';

vi.mock('../services/usuarioService', () => ({
  listarUsuarios: vi.fn(),
  crearUsuarioAdmin: vi.fn(),
  actualizarUsuario: vi.fn(),
  cambiarRolUsuario: vi.fn(),
  eliminarUsuario: vi.fn(),
  reactivarUsuario: vi.fn(),
  eliminarUsuarioPermanentemente: vi.fn()
}));

vi.mock('../services/repartidorService', () => ({
  listarRepartidores: vi.fn()
}));

const usuariosIniciales = [
  { id: 1, nombre: 'Ana Activa', email: 'ana@example.cl', rol: 'CLIENTE', activo: true },
  { id: 2, nombre: 'Bea Desactivada', email: 'bea@example.cl', rol: 'CLIENTE', activo: false }
];

function renderizarAdmin() {
  return render(
    <AutenticacionContext.Provider value={{
      usuario: { id: 10, nombre: 'Admin', rol: 'ADMIN' },
      cargandoSesion: false,
      cerrarSesion: vi.fn()
    }}>
      <MemoryRouter initialEntries={['/admin/usuarios']}>
        <AdminUsuarios />
      </MemoryRouter>
    </AutenticacionContext.Provider>
  );
}

describe('AdminUsuarios', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    listarRepartidores.mockResolvedValue([]);
    listarUsuarios.mockResolvedValue(usuariosIniciales);
    eliminarUsuario.mockResolvedValue(undefined);
    reactivarUsuario.mockResolvedValue(undefined);
    eliminarUsuarioPermanentemente.mockResolvedValue(undefined);
  });

  it('filtra por estado y permite buscar por nombre o correo', async () => {
    renderizarAdmin();

    expect(await screen.findByText('Ana Activa')).toBeInTheDocument();
    expect(screen.getByText('Bea Desactivada')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Desactivadas' }));
    expect(screen.queryByText('Ana Activa')).not.toBeInTheDocument();
    expect(screen.getByText('Bea Desactivada')).toBeInTheDocument();

    fireEvent.change(screen.getByRole('combobox', { name: 'Buscar por' }), {
      target: { value: 'nombre' }
    });
    fireEvent.change(screen.getByRole('searchbox', { name: 'Buscar usuario' }), {
      target: { value: 'bea' }
    });
    expect(screen.getByText('Bea Desactivada')).toBeInTheDocument();

    fireEvent.change(screen.getByRole('searchbox', { name: 'Buscar usuario' }), {
      target: { value: 'sin coincidencias' }
    });
    expect(screen.getByText('No se encontraron usuarios para este filtro.')).toBeInTheDocument();
  });

  it('desactiva, reactiva y elimina permanentemente actualizando la tabla', async () => {
    let usuarios = [...usuariosIniciales];
    listarUsuarios.mockImplementation(async () => usuarios);
    eliminarUsuario.mockImplementation(async (id) => {
      usuarios = usuarios.map((usuario) =>
        usuario.id === id ? { ...usuario, activo: false } : usuario
      );
    });
    reactivarUsuario.mockImplementation(async (id) => {
      usuarios = usuarios.map((usuario) =>
        usuario.id === id ? { ...usuario, activo: true } : usuario
      );
    });
    eliminarUsuarioPermanentemente.mockImplementation(async (id) => {
      usuarios = usuarios.filter((usuario) => usuario.id !== id);
    });
    vi.spyOn(window, 'confirm').mockReturnValue(true);

    renderizarAdmin();
    expect(await screen.findByText('Ana Activa')).toBeInTheDocument();

    const filaAna = screen.getByText('Ana Activa').closest('tr');
    fireEvent.click(within(filaAna).getByRole('button', { name: 'Desactivar' }));
    expect(await screen.findByText('La cuenta de Ana Activa fue desactivada.'))
      .toBeInTheDocument();
    expect(within(filaAna).getByText('Desactivada')).toBeInTheDocument();
    expect(within(filaAna).getByRole('button', { name: 'Reactivar' })).toBeInTheDocument();

    fireEvent.click(within(filaAna).getByRole('button', { name: 'Reactivar' }));
    expect(await screen.findByText('La cuenta de Ana Activa fue reactivada.'))
      .toBeInTheDocument();
    expect(within(filaAna).getByText('Activa')).toBeInTheDocument();

    const filaBea = screen.getByText('Bea Desactivada').closest('tr');
    fireEvent.click(within(filaBea).getByRole('button', {
      name: 'Eliminar permanentemente'
    }));
    expect(window.confirm).toHaveBeenCalled();
    await waitFor(() => {
      expect(screen.queryByText('Bea Desactivada')).not.toBeInTheDocument();
    });
    expect(eliminarUsuarioPermanentemente).toHaveBeenCalledWith(2);
  });
});

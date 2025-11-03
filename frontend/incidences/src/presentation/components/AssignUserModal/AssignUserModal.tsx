import React, { useState, useEffect } from 'react';
import type { User } from '../../context/AuthContext';
import './AssignUserModal.css';

// --- Simulación de API ---
// DEBES REEMPLAZAR ESTO con tu llamada real a la API del backend
const fetchAllUsers = async (): Promise<User[]> => {
  console.log("Fetching all users from API...");
  // Endpoint de ejemplo: GET /api/users
  // Por ahora, devolvemos datos de ejemplo:
  return [
    { id: '6903914c62e0c21f7cf6ad94', username: 'adolfo.cruz', email: 'adolfo.cruz@example.com', role: 'operador' },
    { id: 'user-2', username: 'juan.perez', email: 'juan.perez@example.com', role: 'operador' },
    { id: 'user-3', username: 'ana.lopez', email: 'ana.lopez@example.com', role: 'supervisor' },
  ];
};
// --- Fin de simulación de API ---


interface Props {
  isOpen: boolean;
  onClose: () => void;
  onAddUser: (userId: string) => void;
  currentUsers: string[];
}

export const AssignUserModal: React.FC<Props> = ({ isOpen, onClose, onAddUser, currentUsers }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setLoading(true);
      fetchAllUsers()
        .then(setUsers)
        .catch(err => console.error("Failed to fetch users", err))
        .finally(() => setLoading(false));
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const filteredUsers = users
    .filter(user => !currentUsers.includes(user.id)) // No mostrar usuarios ya asignados
    .filter(user => 
      user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Añadir Responsable</h2>
          <button className="modal-close-button" onClick={onClose}>×</button>
        </div>
        <div className="modal-body">
          <input
            type="text"
            placeholder="Buscar por nombre o email..."
            className="user-search-input"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
          <div className="user-list">
            {loading && <p>Cargando usuarios...</p>}
            {!loading && filteredUsers.length === 0 && <p>No se encontraron usuarios.</p>}
            {!loading && filteredUsers.map(user => (
              <div key={user.id} className="user-list-item" onClick={() => onAddUser(user.id)}>
                <span className="username">{user.username}</span>
                <span className="email">{user.email}</span>
                <span className={`role-badge ${user.role}`}>{user.role}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
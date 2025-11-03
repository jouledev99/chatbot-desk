import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { BackButton } from '../components/BackButton';
import { GenericBackButton } from '../components/GenericBackButton'; 
import type { TicketOptions } from '../../domain/models/incidencia';
import { StatusType } from '../../domain/models/incidencia';
import StatusActionButtons from '../components/StatusActionButtons';
import StarRating from '../components/StarRating';
import { timeAgo } from '../utils/date';
import useWindowSize from '../utils/useWindowSize';
import './IncidenceDetailPage.css';
import { AssignUserModal } from '../components/AssignUserModal/AssignUserModal';
import { IconUserPlus, IconUserOff, IconChevronLeft, IconChevronRight } from '@tabler/icons-react';



import { useAuth } from '../context/AuthContext';
import ConfirmationModal from '../components/ConfirmationModal';


interface Props {
  incidencias: TicketOptions[];
  parkingsMap: Record<string, { id: string; name: string }>;
  onUpdateStatus: (_id: string, newStatus: StatusType, users?: string[]) => void;
}

// Sub-component for status badge
const StatusBadge: React.FC<{ status: StatusType }> = ({ status }) => {
  return <span className={`status-badge ${status.toLowerCase()}`}>{status}</span>;
};

const IncidenceDetailPage: React.FC<Props> = ({ incidencias, parkingsMap, onUpdateStatus }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate(); 
  const location = useLocation();
  const { width } = useWindowSize();

  const { user } = useAuth();
  const [pendingAction, setPendingAction] = useState<{ action: () => void; message: React.ReactNode } | null>(null);
  const [isCommentExpanded, setCommentExpanded] = useState(true);
  const [isDetailsExpanded, setDetailsExpanded] = useState(true);
  const [isAssignModalOpen, setAssignModalOpen] = useState(false); 

  useEffect(() => {
    if (width && width < 768) {
      setDetailsExpanded(false); // Collapse details by default on mobile
    } else {
      setDetailsExpanded(true); // Expand details on desktop
    }
  }, [width]);
 const incidencia = incidencias.find(inc => inc._id === id);

  // --- LÓGICA DE NAVEGACIÓN CONTEXTUAL ---
  let relevantIncidences = incidencia
    ? incidencias.filter(i => i.status === incidencia.status)
    : [];

  if (user?.role === 'operador' && incidencia) {
    if (incidencia.status === StatusType.created) {
      relevantIncidences = relevantIncidences.filter(inc => !inc.users || inc.users.length === 0);
    } else {
      relevantIncidences = relevantIncidences.filter(inc => inc.users?.includes(user.id));
    }
  }

  const currentIndex = incidencia
    ? relevantIncidences.findIndex(inc => inc._id === incidencia._id)
    : -1;

  const previousIncidence = currentIndex > 0 ? relevantIncidences[currentIndex - 1] : null;
  const nextIncidence = currentIndex < relevantIncidences.length - 1 ? relevantIncidences[currentIndex + 1] : null;

  const fromPath = (location.state as { from?: string })?.from;


  const navigateToIncidence = (targetId?: string) => {
    if (targetId) {
      navigate(`/incidencias/${targetId}`, { state: { from: fromPath } });
    }
  };


  const handleAddUser = (newUserId: string) => {
      if (!incidencia) return;
      const updatedUsers = Array.from(new Set([...(incidencia.users || []), newUserId]));
      onUpdateStatus(incidencia._id, incidencia.status, updatedUsers);
      setAssignModalOpen(false);
  };

const handleReleaseIncidence = () => {
    if (!incidencia) return;

    setPendingAction({
        message: "¿Estás seguro de que quieres liberar esta incidencia? Volverá a la columna 'Creadas' para que otro operador pueda tomarla.",
        action: () => {
            // Llamamos a onUpdateStatus con el estado 'CREATED' y un array de usuarios vacío
            onUpdateStatus(incidencia._id, StatusType.created, []); 
            navigate('/'); // Volvemos al panel principal
        }
    });
};
  const handleUpdateStatusWithConfirmation = (newStatus: StatusType) => {
    if (!incidencia) return;

    const isAssigningFromCreated = 
      incidencia.status === StatusType.created &&
      (newStatus === StatusType.pending || newStatus === StatusType.in_progress) &&
      (!incidencia.users || incidencia.users.length === 0) &&
      user?.role === 'operador';

    if (isAssigningFromCreated && user) {
      setPendingAction({
        message: `¿Confirmas que quieres asignarte esta incidencia y moverla a \"${newStatus}\"?`,
        action: () => {
          onUpdateStatus(incidencia._id, newStatus, [user.id]);
          navigate('/');
        }
      });
    } else {
      onUpdateStatus(incidencia._id, newStatus, incidencia.users);
      navigate('/');
    }
  };

  if (!incidencia) {
    return (
      <div className="incidence-detail-page not-found">
        <h2>Incidencia no encontrada</h2>
        <GenericBackButton to="/" text="Volver al panel" />
      </div>
    );
  }

  return (
    <div className="incidence-detail-page">
      <ConfirmationModal
        isOpen={!!pendingAction}
        title="Confirmar Acción"
        onConfirm={() => {
          pendingAction?.action();
          setPendingAction(null);
        }}
        onCancel={() => setPendingAction(null)}
      >
        {pendingAction?.message}
      </ConfirmationModal>

      <div className="detail-header">
        <BackButton />
        <div className="header-content">
          <h2>{parkingsMap[incidencia.parkingId]?.name || incidencia.parkingId}</h2>
          <p>Creada hace {timeAgo(incidencia.createdAt)}</p>
        </div>
      <div className="header-actions">
    {/* Botón para liberar (solo si el usuario actual está asignado) */}
    {incidencia.users?.includes(user?.id || '') && (
        <button 
            onClick={handleReleaseIncidence} 
            className="header-icon-button" 
            title="Liberar incidencia"
        >
            <IconUserOff size={24} stroke={1.5} />
        </button>
    )}

    {/* Botón para añadir usuario (el que hicimos antes) */}
    <button 
        onClick={() => setAssignModalOpen(true)} 
        className="header-icon-button" 
        title="Añadir responsable"
    >
        <IconUserPlus size={24} stroke={1.5} />
    </button>

    {width && width >= 768 && (
        <StatusActionButtons 
          status={incidencia.status} 
          onMoveClick={handleUpdateStatusWithConfirmation} 
        />
    )}
</div>
      </div>

      <div className="detail-body">
        <div className="main-content">
          <div className="card">
            <h3 
              className="collapsible-header" 
              onClick={() => setCommentExpanded(!isCommentExpanded)}
            >
              Comentario
            </h3>
            <div className={`collapsible-content ${isCommentExpanded ? 'expanded' : ''}`}>
              <p>{incidencia.comment || 'No hay comentario.'}</p>
            </div>
          </div>
        </div>

        <div className="sidebar">
          <div className="card">
            <h3 
              className="collapsible-header"
              onClick={() => setDetailsExpanded(!isDetailsExpanded)}
            >
              Detalles
            </h3>
            <div className={`collapsible-content ${isDetailsExpanded ? 'expanded' : ''}`}>
              <div className="detail-item">
                <strong>Estado:</strong>
                <StatusBadge status={incidencia.status} />
              </div>
              <div className="detail-item">
                <strong>Calificación:</strong>
                <StarRating rating={incidencia.rate || 0} />
              </div>
              <div className="detail-item">
                <strong>Proyecto:</strong>
                <span>{incidencia.parkingId}</span>
              </div>
              <div className="detail-item">
                <strong>Ticket ID:</strong>
                <span>#{incidencia._id.slice(-6).toUpperCase()}</span>
              </div>
              <div className="detail-item">
                <strong>Tipo de Ticket:</strong>
                <span>{incidencia.ticketType}</span>
              </div>
              <div className="detail-item">
                  <strong>Responsables:</strong>
                  <div className="assignees-list">
                      {(incidencia.users && incidencia.users.length > 0) ? (
                          <ul>
                              {incidencia.users.map(userId => (
                                  <li key={userId}>{userId}</li>
                              ))}
                          </ul>
                      ) : (
                          <span>No asignado</span>
                      )}
                  </div>
              </div>
              <div className="detail-item">
                <strong>Cliente:</strong>
                <span>{incidencia.clientName}</span>
              </div>
              <div className="detail-item">
                <strong>Origen:</strong>
                <span>{incidencia.phoneOrigin}</span>
              </div>
              <div className="detail-item">
                <strong>Creada:</strong>
                <span>{new Date(incidencia.createdAt).toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

       <div className="mobile-actions-bar">
        <StatusActionButtons 
          status={incidencia.status} 
          onMoveClick={handleUpdateStatusWithConfirmation} 
        />
      </div>

      {previousIncidence && (
        <button 
          className="nav-button prev" 
          onClick={() => navigateToIncidence(previousIncidence._id)}
          title="Incidencia Anterior"
        >
          <IconChevronLeft size={32} />
        </button>
      )}
      {nextIncidence && (
        <button 
          className="nav-button next" 
          onClick={() => navigateToIncidence(nextIncidence._id)}
          title="Siguiente Incidencia"
        >
          <IconChevronRight size={32} />
        </button>
      )}

      <AssignUserModal
        isOpen={isAssignModalOpen}
        onClose={() => setAssignModalOpen(false)}
        onAddUser={handleAddUser}
        currentUsers={incidencia.users || []}
      />
    </div>
  );
};

export default IncidenceDetailPage;

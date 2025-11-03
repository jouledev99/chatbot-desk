import React, { useRef } from 'react';
import { Draggable } from '@hello-pangea/dnd';
import { useNavigate, useLocation } from 'react-router-dom';
import type { TicketOptions } from '../../../domain/models/incidencia';
import IncidenceCardBase from './IncidenceCardBase';
import { useAuth } from '../../context/AuthContext';

interface Props {
  incidencia: TicketOptions;
    parkingsMap: Record<string, { id: string; name: string }>; 

  onUpdateStatus: (_id: string, newStatus: any, assignedTo?: string) => void;
  index: number;
}

const IncidenceCard: React.FC<Props> = ({ incidencia, index,parkingsMap, onUpdateStatus }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const wasDragging = useRef(false);
  const { user } = useAuth();

  const isDragDisabled = user?.role === 'supervisor';

  return (
    <Draggable draggableId={incidencia._id} index={index} isDragDisabled={isDragDisabled}>
      {(provided, snapshot) => {
        if (snapshot.isDragging) {
          wasDragging.current = true;
        }
        return (
          <div
            ref={provided.innerRef}
            {...provided.draggableProps}
            {...provided.dragHandleProps}
            style={{
              ...provided.draggableProps.style,
              ...(isDragDisabled ? { cursor: 'not-allowed' } : {}),
            }}
         onClick={() => {
  console.log("INCIDENCIA AL HACER CLIC:", incidencia); // <-- AÑADE ESTA LÍNEA
  if (wasDragging.current) {
    wasDragging.current = false;
    return;
  }
  navigate(`/incidencias/${incidencia._id}`, { state: { from: location.pathname } });
}}
          >
            <IncidenceCardBase
              incidencia={incidencia}
              isDragging={snapshot.isDragging}
              parkingsMap={parkingsMap}
              onUpdateStatus={onUpdateStatus}
            />
          </div>
        );
      }}
    </Draggable>
  );
};

export default IncidenceCard;
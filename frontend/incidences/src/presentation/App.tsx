import { useState, useEffect, useMemo } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import './App.css';
import type { TicketOptions } from '../domain/models/incidencia';
import { StatusType } from '../domain/models/incidencia';
import { getAllIncidencias, updateIncidenciaStatus } from '../application/services/incidencias.service';
import { getParkingById } from '../application/services/parkings.service';
import HomePage from './pages/HomePage';
import StatusPage from './pages/StatusPage';
import IncidenceDetailPage from './pages/IncidenceDetailPage';
import ResolvedDashboardPage from './pages/ResolvedDashboardPage';
import GeneralDashboardPage from './pages/GeneralDashboardPage';
import Header from './components/Header';
import StatusDashboardPage from './pages/StatusDashboardPage';
import LoginPage from './pages/LoginPage';
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute';
import { useAuth } from './context/AuthContext';
import { Toaster } from 'react-hot-toast';

//este export va aqui porque lo usan varios componentes
export type ColumnState = {
  filterText: string;
  sortOrder: 'asc' | 'desc';
  isFilterFormVisible: boolean;
  currentFilterValues: any;
  currentPage: number;
};
//la funcion App es el componente principal de la aplicacion
//el cual sirve como contenedor de todos los demas componentes
//y maneja el estado global de la aplicacion
//ademas de definir las rutas principales de la aplicacion
//y manejar la logica de negocio principal
interface ParkingData {
  id: string;
  name: string;
  address: string;
  city: string;
}

function App() {
  const [incidencias, setIncidencias] = useState<TicketOptions[]>([]);
  const [parkingsMap, setParkingsMap] = useState<Record<string, ParkingData>>({});
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth(); // Obtenemos el usuario completo desde el contexto
  const marginTop = '60px'; // Unificado para consistencia global y alinear con el header en scroll
  const showHeader = location.pathname !== '/login';

  const assignees = useMemo(() => {
    const allAssignees = incidencias.flatMap(inc => inc.users || []);
    return Array.from(new Set(allAssignees));
  }, [incidencias]);

  // Verificamos si el usuario tiene permiso para ver los dashboards
  const canViewDashboards = user?.role === 'admin' || user?.role === 'supervisor';

  const [columnStates, setColumnStates] = useState<Record<StatusType | 'all', ColumnState>>({
    [StatusType.created]: { filterText: '', sortOrder: 'asc', isFilterFormVisible: false, currentFilterValues: {}, currentPage: 1 },
    [StatusType.pending]: { filterText: '', sortOrder: 'asc', isFilterFormVisible: false, currentFilterValues: {}, currentPage: 1 },
    [StatusType.in_progress]: { filterText: '', sortOrder: 'asc', isFilterFormVisible: false, currentFilterValues: {}, currentPage: 1 },
    [StatusType.resolved]: { filterText: '', sortOrder: 'asc', isFilterFormVisible: false, currentFilterValues: {}, currentPage: 1 },
    all: { filterText: '', sortOrder: 'asc', isFilterFormVisible: false, currentFilterValues: {}, currentPage: 1 },
  });

  const handlePageChange = (status: StatusType, newPage: number) => {
    setColumnStates(prev => ({ ...prev, [status]: { ...prev[status], currentPage: newPage } }));
  };

//esta funcion maneja la apertura del modal de estadisticas
  const handleOpenStatisticsModal = (status: StatusType | 'all') => {
    const from = location.pathname;
    if (status === 'all') {
      navigate('/dashboard/general', { state: { from } });
    } else {
      navigate(`/dashboard/${status}`, { state: { from } });
    }
  };
//esta funcion maneja el clic en el boton de filtro
  const handleFilterButtonClick = (status: StatusType | 'all') => {
    setColumnStates(prev => ({ ...prev, [status]: { ...prev[status], isFilterFormVisible: !prev[status].isFilterFormVisible } }));
  };
//esta funcion maneja el cierre del formulario de filtro
  const handleCloseFilterForm = (status: StatusType | 'all') => {
    setColumnStates(prev => ({ ...prev, [status]: { ...prev[status], isFilterFormVisible: false } }));
  };
//esta funcion maneja la aplicacion de los filtros
  const handleApplyFilter = (status: StatusType | 'all', filters: any) => {
    setColumnStates(prev => ({ ...prev, [status]: { ...prev[status], currentFilterValues: filters, isFilterFormVisible: false } }));
  };
//esta funcion maneja el cambio de ordenamiento
  const handleSortChange = (status: StatusType | 'all', sortOrder: 'asc' | 'desc') => {
    setColumnStates(prev => ({ ...prev, [status]: { ...prev[status], sortOrder } }));
  };
//este useEffect se encarga de cargar las incidencias desde el servicio
// ESTE ES EL CÓDIGO A REEMPLAZAR
 // ESTE ES EL CÓDIGO NUEVO Y MEJORADO
  useEffect(() => {
    const loadIncidenciasAndParkings = async () => {
      setLoading(true);
      try {
        // 1. Pedimos las incidencias
        const data = await getAllIncidencias(1, 1000);
        const sortedData = data.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        setIncidencias(sortedData);

        // 2. Extraemos los IDs únicos de los parkings y preparamos las llamadas a la API
        const parkingIds = [...new Set(sortedData.map(inc => inc.parkingId))];
        const parkingPromises = parkingIds.map(id => getParkingById(id));
        
        // 3. Ejecutamos todas las llamadas en paralelo y esperamos a que terminen
        const parkingsData = await Promise.all(parkingPromises);

        // 4. Creamos el "mapa" de parkings para búsqueda rápida
        const newParkingsMap = parkingsData.reduce((acc, parking) => {
          if (parking) { 
            acc[parking.id] = parking;
          }
          return acc;
        }, {} as Record<string, ParkingData>);

        // 5. Guardamos el mapa en el estado
        setParkingsMap(newParkingsMap);

      } catch (error) {
        console.error("Error loading initial data:", error);
      } finally {
        setLoading(false);
      }
    };

    if (isAuthenticated) {
      loadIncidenciasAndParkings();
    } else {
      // Limpiamos todos los datos al hacer logout
      setIncidencias([]);
      setParkingsMap({});
      setLoading(false);
    }
  }, [isAuthenticated]);
  //esta funcion maneja la actualizacion del estado de una incidencia
const handleUpdateStatus = async (_id: string, newStatus: StatusType, users?: string[]) => {
  try {
    // Le pasamos el nuevo array de usuarios al servicio
    const updatedIncidencia = await updateIncidenciaStatus(_id, newStatus, users);
    setIncidencias(prev => prev.map(inc => inc._id === updatedIncidencia._id ? updatedIncidencia : inc));
  } catch (error) {
    console.error(error);
  }
};
//el return retorna el JSX que define la estructura visual del componente
  return (
    <div className="App">
      <Toaster/>
      {showHeader && (
        <Header
          columnStates={columnStates}
          onFilterButtonClick={handleFilterButtonClick}
          onSortChange={handleSortChange}
          onApplyFilter={handleApplyFilter}
          
        />
      )}
      <main style={{ marginTop: showHeader ? marginTop : '0' }}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route element={<ProtectedRoute />}>
            <Route 
              path="/" 
              element={
                loading ? <p>Cargando incidencias...</p> : 
                <HomePage 
                  incidencias={incidencias} 
                    parkingsMap={parkingsMap} 
                  onUpdateStatus={handleUpdateStatus}
                  columnStates={columnStates}
                  onFilterButtonClick={handleFilterButtonClick}
                  onApplyFilter={handleApplyFilter}
                  onSortChange={handleSortChange}
                  onCloseFilterForm={handleCloseFilterForm}
                  onStatisticsClick={canViewDashboards ? handleOpenStatisticsModal : undefined}
                />
              } 
            />
            <Route 
              path="/dashboard/resolved"
              element={<ResolvedDashboardPage incidencias={incidencias} />}
            />
            <Route 
              path="/dashboard/general"
              element={<GeneralDashboardPage 
                incidencias={incidencias} 
                onStatisticsClick={canViewDashboards ? handleOpenStatisticsModal : undefined} 
              />}
            />
            <Route 
              path="/dashboard/:status"
              element={<StatusDashboardPage incidencias={incidencias} />}
            />
            <Route 
              path="/:statusKey" 
              element={
                <StatusPage 
                  incidencias={incidencias} 
                    parkingsMap={parkingsMap}

                  onUpdateStatus={handleUpdateStatus} 
                  columnStates={columnStates}
                  onFilterButtonClick={handleFilterButtonClick}
                  onApplyFilter={handleApplyFilter}
                  onSortChange={handleSortChange}
                  onCloseFilterForm={handleCloseFilterForm}
                  assignees={assignees}
                  onPageChange={handlePageChange}
                />
              } 
            />
            <Route 
              path="/incidencias/:id" 
              element={<IncidenceDetailPage incidencias={incidencias}   parkingsMap={parkingsMap}
onUpdateStatus={handleUpdateStatus} />} 
            />
          </Route>
        </Routes>
      </main>
    </div>
  );
}

export default App;

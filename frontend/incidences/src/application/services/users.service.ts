// frontend/incidences/src/application/services/users.service.ts

// Define la estructura de los datos de un usuario
export interface UserData {
  id: string;
  name: string;
  // Puedes añadir más campos si los necesitas, como email, role, etc.
}

// URL base de tu API. Ajústala si es necesario.
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api";

/**
 * Obtiene todos los usuarios de la API.
 * NOTA: Debes asegurarte de que tu backend tenga un endpoint (ej. '/api/users')
 * que devuelva un array con todos los usuarios.
 */
export const getAllUsers = async (): Promise<UserData[]> => {
  try {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_BASE_URL}/users`, { headers: token ? { Authorization: `Bearer ${token}` } : {} });

    if (!response.ok) {
      throw new Error(`Error fetching users: ${response.statusText}`);
    }

    const data = await response.json();
    // Asumimos que la API devuelve { ok: true, users: [...] }
    return Array.isArray(data) ? data : data.users || []; 
  } catch (error) {
    console.error("Failed to get all users:", error);
    return []; // Devuelve array vacío en caso de error para no bloquear la app.
  }
};

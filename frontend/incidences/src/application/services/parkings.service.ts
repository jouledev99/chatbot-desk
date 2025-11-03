const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    'Authorization': token ? `Bearer ${token}` : '',
  };
};

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const PARKINGS_API_URL = `${API_BASE_URL}/parkings`;

export const getParkingById = async (id: string) => {
  try {
    const response = await fetch(`${PARKINGS_API_URL}/${id}`, {
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch parking with id ${id}: ${response.statusText}`);
    }

    return response.json();
  } catch (error) {
    console.error("Error fetching parking by ID:", error);
    throw error;
  }
};

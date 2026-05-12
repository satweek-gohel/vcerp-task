const BASE_URL = "http://localhost:5001";

export const API_ROUTES = {
  tasks: `${BASE_URL}/tasks`,
  taskById: (id) => `${BASE_URL}/tasks/${id}`,
};

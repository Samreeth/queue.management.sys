const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

export const api = {
  createToken: async () => {
    const response = await fetch(`${API_BASE_URL}/token`, { method: "POST" });
    if (!response.ok) {
      throw new Error("Failed to create token");
    }
    return response.json();
  },

  getCurrentToken: async () => {
    const response = await fetch(`${API_BASE_URL}/current`);
    if (!response.ok) {
      throw new Error("Failed to fetch current token");
    }
    return response.json();
  },

  moveToNextToken: async () => {
    const response = await fetch(`${API_BASE_URL}/next`, { method: "POST" });
    if (!response.ok) {
      throw new Error("Failed to move to next token");
    }
    return response.json();
  },

  getQueue: async () => {
    const response = await fetch(`${API_BASE_URL}/queue`);
    if (!response.ok) {
      throw new Error("Failed to fetch queue");
    }
    return response.json();
  },
};

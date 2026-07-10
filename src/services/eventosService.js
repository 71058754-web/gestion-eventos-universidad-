import axios from "axios";

const API_URL = "http://localhost:3001/eventos";

export const obtenerEventos = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const crearEvento = async (evento) => {
  const response = await axios.post(API_URL, evento);
  return response.data;
};

export const actualizarEvento = async (id, evento) => {
  const response = await axios.put(`${API_URL}/${id}`, evento);
  return response.data;
};

export const eliminarEvento = async (id) => {
  await axios.delete(`${API_URL}/${id}`);
};
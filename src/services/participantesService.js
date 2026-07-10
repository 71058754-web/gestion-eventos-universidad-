import axios from "axios";

const API_URL = "http://localhost:3001/participantes";

export const obtenerParticipantes = async () => {
  const respuesta = await axios.get(API_URL);
  return respuesta.data;
};

export const crearParticipante = async (participante) => {
  const respuesta = await axios.post(API_URL, participante);
  return respuesta.data;
};

export const actualizarParticipante = async (id, participante) => {
  const respuesta = await axios.put(`${API_URL}/${id}`, participante);
  return respuesta.data;
};

export const eliminarParticipante = async (id) => {
  await axios.delete(`${API_URL}/${id}`);
};
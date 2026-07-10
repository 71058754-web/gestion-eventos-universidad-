import axios from "axios";

const API = "http://localhost:3001/inscripciones";

export const obtenerInscripciones = async () => {
    const res = await axios.get(API);
    return res.data;
};

export const crearInscripcion = async (inscripcion) => {
    const res = await axios.post(API, inscripcion);
    return res.data;
};

export const eliminarInscripcion = async (id) => {
    await axios.delete(`${API}/${id}`);
};
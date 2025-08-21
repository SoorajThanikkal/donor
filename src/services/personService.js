import api from "../api";

export const getPeople = () => api.get("people/");
export const getPerson = (id) => api.get(`people/${id}/`);
export const createPerson = (data) => api.post("people/", data);
export const updatePerson = (id, data) => api.put(`people/${id}/`, data);
export const deletePerson = (id) => api.delete(`people/${id}/`);

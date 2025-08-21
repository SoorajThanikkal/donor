import axios from "axios";

const api = axios.create({
  baseURL: "https://donor-bakend.onrender.com/api/", 
});

export default api;

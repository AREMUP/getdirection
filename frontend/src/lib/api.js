import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API_BASE = `${BACKEND_URL}/api`;

export const api = axios.create({
    baseURL: API_BASE,
    headers: { "Content-Type": "application/json" },
});

export const apiGet = (path, params) =>
    api.get(path, { params }).then((r) => r.data);

export const apiPost = (path, body) => api.post(path, body).then((r) => r.data);


import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000"
});

export const studentAPI = {
    getAll: () => API.get("/students"),
    create: (data) => API.post("/students", data),
    update: (id, data) => API.put(`/students/${id}`, data),
    delete: (id) => API.delete(`/students/${id}`)
};

export const teacherAPI = {
    getAll: () => API.get("/teachers"),
    create: (data) => API.post("/teachers", data),
    update: (id, data) => API.put(`/teachers/${id}`, data),
    delete: (id) => API.delete(`/teachers/${id}`)
};

export const courseAPI = {
    getAll: () => API.get("/courses"),
    create: (data) => API.post("/courses", data),
    update: (id, data) => API.put(`/courses/${id}`, data),
    delete: (id) => API.delete(`/courses/${id}`)
};

export const departmentAPI = {
    getAll: () => API.get("/departments"),
    create: (data) => API.post("/departments", data),
    update: (id, data) => API.put(`/departments/${id}`, data),
    delete: (id) => API.delete(`/departments/${id}`)
};

export default API;

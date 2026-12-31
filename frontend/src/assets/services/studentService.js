
import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:8080/api/students",
    headers: {
        "Content-Type": "application/json"
    }
});

// Get all students
export const getAllStudents = () => {
    return API.get("");
};

// Get student by ID
export const getStudentById = (id) => {
    return API.get(`/${id}`);
};

// Create student
export const createStudent = (student) => {
    return API.post("", student);
};

// Update student
export const updateStudent = (id, student) => {
    return API.put(`/${id}`, student);
};

// Delete student
export const deleteStudent = (id) => {
    return API.delete(`/${id}`);
};

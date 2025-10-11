import axios from 'axios';

const API = 'http://localhost:5000/api/students';

// CREATE
export const createStudent = async (student) => {
  const res = await axios.post(API, student);
  return res.data;
};

// READ all
export const getStudents = async () => {
  const res = await axios.get(API);
  return res.data;
};

// UPDATE
export const updateStudent = async (id, student) => {
  const res = await axios.put(`${API}/${id}`, student);
  return res.data;
};

// DELETE
export const deleteStudent = async (id) => {
  const res = await axios.delete(`${API}/${id}`);
  return res.data;
};

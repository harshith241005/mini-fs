import React from 'react';
import { deleteStudent } from '../api';

function StudentList({ students, refresh }) {
  const handleDelete = async (id) => {
    await deleteStudent(id);
    refresh();
  };

  return (
    <table className="student-table">
      <thead>
        <tr>
          <th>Name</th><th>Email</th><th>Phone</th><th>DOB</th><th>Gender</th><th>Course</th><th>Year</th><th>Action</th>
        </tr>
      </thead>
      <tbody>
        {students.map(s => (
          <tr key={s._id}>
            <td>{s.name}</td>
            <td>{s.email}</td>
            <td>{s.phone}</td>
            <td>{s.dob ? new Date(s.dob).toLocaleDateString() : ''}</td>
            <td>{s.gender}</td>
            <td>{s.course}</td>
            <td>{s.year}</td>
            <td><button onClick={() => handleDelete(s._id)}>Delete</button></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default StudentList;

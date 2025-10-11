import React, { useState, useEffect } from 'react';
import { getStudents } from './api';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';
import Navbar from './components/Navbar';

function App() {
  const [students, setStudents] = useState([]);

  const fetchStudents = async () => {
    const data = await getStudents();
    setStudents(data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div>
      <Navbar />
      <div className="container">
        <StudentForm refresh={fetchStudents} />
        <StudentList students={students} refresh={fetchStudents} />
      </div>
    </div>
  );
}

export default App;

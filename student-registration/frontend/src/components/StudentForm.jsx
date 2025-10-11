import React, { useState } from 'react';
import { createStudent } from '../api';

function StudentForm({ refresh }) {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', dob: '', gender: '',
    address: '', course: '', year: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createStudent(formData);
    setFormData({ name: '', email: '', phone: '', dob: '', gender: '', address: '', course: '', year: '' });
    refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="student-form">
      <fieldset>
        <legend>Student Registration</legend>

        <input name="name" value={formData.name} onChange={handleChange} placeholder="Full Name" required />
        <input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="Email" required />
        <input name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone" />
        <input name="dob" type="date" value={formData.dob} onChange={handleChange} />
        
        <select name="gender" value={formData.gender} onChange={handleChange}>
          <option value="">Select Gender</option>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>

        <input name="address" value={formData.address} onChange={handleChange} placeholder="Address" />
        <input name="course" value={formData.course} onChange={handleChange} placeholder="Course" />
        <input name="year" value={formData.year} onChange={handleChange} placeholder="Year" />

        <button type="submit">Register</button>
      </fieldset>
    </form>
  );
}

export default StudentForm;

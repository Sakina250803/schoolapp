import { useState, useEffect } from 'react';
import axios from 'axios';

const StudentForm = ({ fetchStudents, selectedStudent, clearSelection }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [course_id, setCourseId] = useState('');

  useEffect(() => {
    if (selectedStudent) {
      setName(selectedStudent.name);
      setEmail(selectedStudent.email);
      setPhone(selectedStudent.phone);
      setCourseId(selectedStudent.course_id);
    }
  }, [selectedStudent]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (selectedStudent) {
        // Update
        await axios.put(`http://localhost:5000/api/students/${selectedStudent.id}`, {
          name, email, phone, course_id
        });
        alert('Student updated!');
        clearSelection();
      } else {
        // Create
        await axios.post('http://localhost:5000/api/students', { name, email, phone, course_id });
        alert('Student added!');
      }

      setName(''); setEmail(''); setPhone(''); setCourseId('');
      fetchStudents();
    } catch (err) {
      console.error(err);
      alert('Error saving student');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} required />
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
      <input placeholder="Phone" value={phone} onChange={e=>setPhone(e.target.value)} required />
      <input placeholder="Course ID" value={course_id} onChange={e=>setCourseId(e.target.value)} required />
      <button type="submit">{selectedStudent ? 'Update Student' : 'Add Student'}</button>
      {selectedStudent && <button type="button" onClick={clearSelection}>Cancel</button>}
    </form>
  );
};

export default StudentForm;

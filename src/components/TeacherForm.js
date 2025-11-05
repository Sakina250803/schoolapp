import { useState, useEffect } from 'react';
import axios from 'axios';

const TeacherForm = ({ fetchTeachers, selectedTeacher, clearSelection }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [address, setAddress] = useState('');

  useEffect(() => {
    if (selectedTeacher) {
      setName(selectedTeacher.name);
      setEmail(selectedTeacher.email);
      setPhone(selectedTeacher.phone);
      setSubject(selectedTeacher.subject);
      setAddress(selectedTeacher.address);
    }
  }, [selectedTeacher]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (selectedTeacher) {
        // Update teacher
        await axios.put(`http://localhost:5000/api/teachers/${selectedTeacher.id}`, {
          name, email, phone, subject, address
        });
        alert('Teacher updated successfully!');
        clearSelection();
      } else {
        // Add new teacher
        await axios.post('http://localhost:5000/api/teachers', {
          name, email, phone, subject, address
        });
        alert('Teacher added successfully!');
      }

      setName(''); setEmail(''); setPhone(''); setSubject(''); setAddress('');
      fetchTeachers();
    } catch (err) {
      console.error(err);
      alert('Error saving teacher');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
      <input placeholder="Phone" value={phone} onChange={e => setPhone(e.target.value)} required />
      <input placeholder="Subject" value={subject} onChange={e => setSubject(e.target.value)} required />
      <input placeholder="Address" value={address} onChange={e => setAddress(e.target.value)} required />
      
      <button type="submit">{selectedTeacher ? 'Update Teacher' : 'Add Teacher'}</button>
      {selectedTeacher && <button type="button" onClick={clearSelection}>Cancel</button>}
    </form>
  );
};

export default TeacherForm;

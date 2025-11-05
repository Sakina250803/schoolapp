import { useEffect, useState } from 'react';
import axios from 'axios';

const TeacherList = ({ onEdit }) => {
  const [teachers, setTeachers] = useState([]);
  const [search, setSearch] = useState('');

  const fetchTeachers = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/teachers');
      setTeachers(res.data);
    } catch (err) {
      console.error('Error fetching teachers:', err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/teachers/${id}`);
      fetchTeachers();
    } catch (err) {
      console.error('Error deleting teacher:', err);
    }
  };

  const handleSearch = async () => {
    if (!search) return fetchTeachers();
    try {
      const res = await axios.get(`http://localhost:5000/api/teachers/search/${search}`);
      setTeachers(res.data);
    } catch (err) {
      console.error('Error searching teacher:', err);
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  return (
    <div>
      <h2>Teacher Management</h2>
      <input
        placeholder="Search by name"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>

      <table border="1">
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Subject</th><th>Address</th><th>Action</th>
          </tr>
        </thead>
        <tbody>
          {teachers.map(t => (
            <tr key={t.id}>
              <td>{t.id}</td>
              <td>{t.name}</td>
              <td>{t.email}</td>
              <td>{t.phone}</td>
              <td>{t.subject}</td>
              <td>{t.address}</td>
              <td>
                <button onClick={() => onEdit(t)}>Edit</button>
                <button onClick={() => handleDelete(t.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TeacherList;

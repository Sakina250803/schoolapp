import { useEffect, useState } from 'react';
import axios from 'axios';

const StudentList = ({ onEdit }) => {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');

  const fetchStudents = async () => {
    const res = await axios.get('http://localhost:5000/api/students');
    setStudents(res.data);
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/students/${id}`);
    fetchStudents();
  };

  const handleSearch = async () => {
    if (!search) return fetchStudents();
    const res = await axios.get(`http://localhost:5000/api/students/search/${search}`);
    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div>
      <input placeholder="Search by name" value={search} onChange={e=>setSearch(e.target.value)} />
      <button onClick={handleSearch}>Search</button>
      <table border="1">
        <thead>
          <tr><th>ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Course ID</th><th>Action</th></tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.phone}</td>
              <td>{s.course_id}</td>
              <td>
                <button onClick={() => onEdit(s)}>Edit</button>
                <button onClick={() => handleDelete(s.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentList;

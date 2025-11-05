import { useState, useRef } from 'react';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';
import TeacherForm from './components/TeacherForm';   // ✅ Added
import TeacherList from './components/TeacherList';
import MarksheetList from './components/MarksheetList';
import MarksheetForm from './components/MarksheetForm';
import CourseForm from './components/CourseForm';
import CourseList from './components/CourseList';
import './App.css';

function App() {
  const studentListRef = useRef(null);
  const teacherListRef = useRef(null);  // ✅ Added
  const marksheetListRef = useRef(null);
  const courseListRef = useRef(null);

  const [selectedStudent, setSelectedStudent] = useState(null);
  const [selectedTeacher, setSelectedTeacher] = useState(null);  // ✅ Added
  const [selectedMarksheet, setSelectedMarksheet] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [activeSection, setActiveSection] = useState('students');

  // Fetchers
  const fetchStudents = () => studentListRef.current?.fetchStudents?.();
  const fetchTeachers = () => teacherListRef.current?.fetchTeachers?.();  // ✅ Added
  const fetchCourses = () => courseListRef.current?.fetchCourses?.();

  // Clear selections
  const clearStudentSelection = () => setSelectedStudent(null);
  const clearTeacherSelection = () => setSelectedTeacher(null);  // ✅ Added
  const clearMarksheetSelection = () => setSelectedMarksheet(null);
  const clearCourseSelection = () => setSelectedCourse(null);

  const handleNavClick = (section) => {
    setActiveSection(section);
    const element = document.getElementById(section);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const navItems = [
    { id: 'students', label: 'Students', icon: 'person' },
    { id: 'teachers', label: 'Teachers', icon: 'school' },
    { id: 'courses', label: 'Courses', icon: 'menu_book' },
    { id: 'marksheets', label: 'Marksheets', icon: 'assessment' }
  ];

  const getIcon = (iconName) => {
    const icons = {
      person: '',
      school: '',
      menu_book: '',
      assessment: ''
    };
    return icons[iconName] || '●';
  };

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo">SK</div>
          <h2>SK Management</h2>
          <p className="sidebar-subtitle">School Management System</p>
        </div>

        <nav>
          <ul className="sidebar-nav">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleNavClick(item.id)}
                  className={`nav-button ${activeSection === item.id ? 'nav-button-active' : ''}`}
                >
                  <span className="nav-icon">{getIcon(item.icon)}</span>
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sidebar-footer">© 2025 bunii</div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="main-header">
          <h1>Institutional Management Portal</h1>
          <p className="main-subtitle">
            Comprehensive academic administration and student management
          </p>
        </header>

        {/* Students Section */}
        <ProfessionalSection
          id="students"
          title="Student Management"
          subtitle="Manage student records, enrollment, and information"
        >
          <StudentForm
            fetchStudents={fetchStudents}
            selectedStudent={selectedStudent}
            clearSelection={clearStudentSelection}
          />
          <StudentList
            ref={studentListRef}
            onEdit={(student) => setSelectedStudent(student)}
          />
        </ProfessionalSection>

        {/* Teachers Section */}
        <ProfessionalSection
          id="teachers"
          title="Faculty Management"
          subtitle="Manage and edit teacher records and details"
        >
          <TeacherForm
            fetchTeachers={fetchTeachers}
            selectedTeacher={selectedTeacher}
            clearSelection={clearTeacherSelection}
          />
          <TeacherList
            ref={teacherListRef}
            onEdit={(teacher) => setSelectedTeacher(teacher)}
          />
        </ProfessionalSection>

        {/* Courses Section */}
        <ProfessionalSection
          id="courses"
          title="Course Catalog"
          subtitle="Manage academic courses and curriculum"
        >
          <CourseForm
            fetchCourses={fetchCourses}
            selectedCourse={selectedCourse}
            clearSelection={clearCourseSelection}
          />
          <CourseList
            ref={courseListRef}
            onEdit={(course) => setSelectedCourse(course)}
          />
        </ProfessionalSection>

        {/* Marksheets Section */}
        <ProfessionalSection
          id="marksheets"
          title="Academic Records"
          subtitle="Manage student grades and academic performance"
        >
          <MarksheetForm
            fetchMarksheets={() => marksheetListRef.current?.fetchMarksheets()}
            selectedMarksheet={selectedMarksheet}
            clearSelection={clearMarksheetSelection}
          />
          <MarksheetList
            ref={marksheetListRef}
            onEdit={(m) => setSelectedMarksheet(m)}
          />
        </ProfessionalSection>
      </main>
    </div>
  );
}

const ProfessionalSection = ({ id, title, subtitle, children }) => (
  <section id={id} className="professional-section">
    <div className="section-header">
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
    {children}
  </section>
);

export default App;

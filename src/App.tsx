import CourseForm from './courseform';
import CourseList from './courselist';
import CourseDrop from './coursedrop';
import GPA from './gpa';
import './index.css';

export default function App() {
  return (
    <div className="container">
      <h1>ระบบถอนรายวิชา</h1>
      <CourseForm />
      <CourseList />
      <CourseDrop />
      <GPA />
    </div>
  );
}

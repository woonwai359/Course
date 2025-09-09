import CourseForm from './courseform';
import CourseList from './courselist';
import CourseDrop from './coursedrop';
import GPA from './gpa';

export default function App() {
  return (
    <div className="max-w-4xl mx-auto p-6 bg-pink-50 min-h-screen">
      <h1 className="text-3xl font-extrabold text-pink-700 mb-6 text-center">ระบบถอนรายวิชา</h1>
      <CourseForm />
      <CourseList />
      <CourseDrop />
      <GPA />
    </div>
  );
}


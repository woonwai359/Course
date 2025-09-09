import { useCourseStore } from './coursestore';

export default function CourseDrop() {
  const droppedCourses = useCourseStore(state => state.droppedCourses);

  if (droppedCourses.length === 0) return null;

  return (
    <div className="border-2 border-pink-300 p-4 mb-6 rounded-lg shadow-md bg-pink-50">
      <h2 className="text-xl font-bold text-pink-700 mb-2">รายวิชาที่ถอนแล้ว</h2>
      <ul className="list-disc pl-5 text-pink-600">
        {droppedCourses.map(c => (
          <li key={c.id}>{c.nameTh} ({c.credit} หน่วยกิต)</li>
        ))}
      </ul>
    </div>
  );
}

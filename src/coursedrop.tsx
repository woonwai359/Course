import { useCourseStore } from './coursestore';

export default function CourseDrop() {
  const droppedCourses = useCourseStore(state => state.droppedCourses);

  if (droppedCourses.length === 0) return null;

  return (
    <div className="drop-box">
      <h2>รายวิชาที่ถอนแล้ว</h2>
      <ul>
        {droppedCourses.map(c => (
          <li key={c.id}>{c.nameTh} ({c.credit} หน่วยกิต)</li>
        ))}
      </ul>
    </div>
  );
}

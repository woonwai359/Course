import { useCourseStore } from './coursestore';
import DropButton from './dropbutton';

export default function CourseList() {
  const courses = useCourseStore(state => state.courses);

  return (
    <div className="border-2 border-pink-400 p-4 mb-6 rounded-lg shadow-md bg-pink-50">
      <h2 className="text-xl font-bold text-pink-700 mb-3">รายวิชาที่ลงทะเบียน</h2>
      {courses.length === 0 ? (
        <p className="text-pink-500">ยังไม่มีรายวิชา</p>
      ) : (
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-pink-200">
              <th className="border px-3 py-2 text-left">ชื่อวิชา</th>
              <th className="border px-3 py-2 text-left">หน่วยกิต</th>
              <th className="border px-3 py-2 text-left">อาจารย์</th>
              <th className="border px-3 py-2 text-left">เกรด</th>
              <th className="border px-3 py-2 text-left">จัดการ</th>
            </tr>
          </thead>
          <tbody>
            {courses.map(c => (
              <tr key={c.id} className="hover:bg-pink-100 transition">
                <td className="border px-3 py-2">{c.nameTh}</td>
                <td className="border px-3 py-2">{c.credit}</td>
                <td className="border px-3 py-2">{c.teacher}</td>
                <td className="border px-3 py-2">{c.grade}</td>
                <td className="border px-3 py-2"><DropButton id={c.id} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

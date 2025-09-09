import { useCourseStore } from './coursestore';
import DropButton from './dropbutton';

export default function CourseList() {
  const courses = useCourseStore(state => state.courses);

  return (
    <div className="table-box">
      <h2>รายวิชาที่ลงทะเบียน</h2>
      {courses.length === 0 ? (
        <p>ยังไม่มีรายวิชา</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ชื่อวิชา</th>
              <th>หน่วยกิต</th>
              <th>อาจารย์</th>
              <th>เกรด</th>
              <th>จัดการ</th>
            </tr>
          </thead>
          <tbody>
            {courses.map(c => (
              <tr key={c.id}>
                <td>{c.nameTh}</td>
                <td>{c.credit}</td>
                <td>{c.teacher}</td>
                <td>{c.grade}</td>
                <td><DropButton id={c.id} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
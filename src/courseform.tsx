import { useState } from 'react';
import { useCourseStore } from './coursestore';

export default function CourseForm() {
  const addCourse = useCourseStore(state => state.addCourse);
  const [nameTh, setNameTh] = useState('');
  const [credit, setCredit] = useState<number | ''>('');
  const [teacher, setTeacher] = useState('');
  const [grade, setGrade] = useState('A');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (nameTh && teacher && credit !== '') {
      addCourse({
        id: Date.now().toString(),
        nameTh,
        nameEn: '',
        credit: Number(credit),
        teacher,
        grade,
      });
      setNameTh('');
      setCredit('');
      setTeacher('');
      setGrade('A');
    } else {
      alert('กรุณากรอกข้อมูลให้ครบทุกช่อง');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-box">
      <input
        placeholder="ชื่อวิชา(ไทย)"
        value={nameTh}
        onChange={e => setNameTh(e.target.value)}
      />
      <input
        type="number"
        placeholder="หน่วยกิต"
        value={credit}
        min={0}
        step={0.5}
        onChange={e => setCredit(e.target.value === '' ? '' : Number(e.target.value))}
      />
      <input
        placeholder="ชื่ออาจารย์"
        value={teacher}
        onChange={e => setTeacher(e.target.value)}
      />
      <select value={grade} onChange={e => setGrade(e.target.value)}>
        {['A','B+','B','C+','C','D+','D','F'].map(g => <option key={g} value={g}>{g}</option>)}
      </select>
      <button type="submit">เพิ่มวิชา</button>
    </form>
  );
}

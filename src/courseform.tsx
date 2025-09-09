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
    <form onSubmit={handleSubmit} className="border-2 border-pink-400 p-4 mb-6 rounded-lg shadow-md bg-pink-50">
      <h2 className="text-xl font-bold text-pink-700 mb-3">เพิ่มรายวิชา</h2>
      <div className="flex flex-wrap gap-2">
        <input
          placeholder="ชื่อวิชา(ไทย)"
          value={nameTh}
          onChange={e => setNameTh(e.target.value)}
          className="border-2 border-pink-300 p-2 rounded w-64 focus:outline-none focus:ring-2 focus:ring-pink-400"
        />
        <input
          type="number"
          placeholder="หน่วยกิต"
          value={credit}
          min={0}
          step={0.5}
          onChange={e => setCredit(e.target.value === '' ? '' : Number(e.target.value))}
          className="border-2 border-pink-300 p-2 rounded w-24 focus:outline-none focus:ring-2 focus:ring-pink-400"
        />
        <input
          placeholder="ชื่ออาจารย์"
          value={teacher}
          onChange={e => setTeacher(e.target.value)}
          className="border-2 border-pink-300 p-2 rounded w-64 focus:outline-none focus:ring-2 focus:ring-pink-400"
        />
        <select
          value={grade}
          onChange={e => setGrade(e.target.value)}
          className="border-2 border-pink-300 p-2 rounded w-24 focus:outline-none focus:ring-2 focus:ring-pink-400"
        >
          {['A','B+','B','C+','C','D+','D','F'].map(g => <option key={g} value={g}>{g}</option>)}
        </select>
      </div>
      <button type="submit" className="mt-3 bg-pink-500 text-white px-4 py-2 rounded shadow hover:bg-pink-600 transition">
        เพิ่มวิชา
      </button>
    </form>
  );
}

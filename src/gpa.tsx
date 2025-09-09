import { useCourseStore } from './coursestore';

export default function GPA() {
  const gpa = useCourseStore(state => state.calculateGPA());

  return (
    <div className="border-2 border-pink-400 p-4 mb-6 rounded-lg shadow-md bg-pink-100">
      <h2 className="text-xl font-bold text-pink-700">GPA รวม: {gpa.toFixed(2)}</h2>
    </div>
  );
}

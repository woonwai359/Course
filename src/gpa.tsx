import { useCourseStore } from './coursestore';

export default function GPA() {
  const gpa = useCourseStore(state => state.calculateGPA());

  return (
    <div className="gpa-box">
      <h2>GPA รวม: {gpa.toFixed(2)}</h2>
    </div>
  );
}

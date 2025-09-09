import { useCourseStore } from './coursestore';

interface Props {
  id: string;
}

export default function DropButton({ id }: Props) {
  const dropCourse = useCourseStore(state => state.dropCourse);

  return (
    <button
      onClick={() => dropCourse(id)}
      className="bg-pink-600 text-white px-3 py-1 rounded hover:bg-pink-700 transition"
    >
      ถอน
    </button>
  );
}


import { useCourseStore } from './coursestore';

interface Props {
  id: string;
}

export default function DropButton({ id }: Props) {
  const dropCourse = useCourseStore(state => state.dropCourse);

  return <button onClick={() => dropCourse(id)}>ถอน</button>;
}


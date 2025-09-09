import { create } from 'zustand';

export interface Course {
  id: string;
  nameTh: string;
  nameEn: string;
  credit: number;
  teacher: string;
  grade: string; // A, B+, etc.
}

interface CourseState {
  courses: Course[];
  droppedCourses: Course[];
  addCourse: (course: Course) => void;
  dropCourse: (id: string) => void;
  calculateGPA: () => number;
}

const gradePointMap: Record<string, number> = {
  'A': 4.0,
  'B+': 3.5,
  'B': 3.0,
  'C+': 2.5,
  'C': 2.0,
  'D+': 1.5,
  'D': 1.0,
  'F': 0,
};

export const useCourseStore = create<CourseState>((set, get) => ({
  courses: [],
  droppedCourses: [],
  addCourse: (course) => set((state) => ({ courses: [...state.courses, course] })),
  dropCourse: (id) => {
    set((state) => {
      const courseToDrop = state.courses.find(c => c.id === id);
      if (!courseToDrop) return {};
      return {
        courses: state.courses.filter(c => c.id !== id),
        droppedCourses: [...state.droppedCourses, courseToDrop],
      };
    });
  },
  calculateGPA: () => {
    const { courses } = get();
    let totalCredit = 0;
    let totalPoint = 0;
    courses.forEach(c => {
      const point = gradePointMap[c.grade] ?? 0;
      totalCredit += c.credit;
      totalPoint += point * c.credit;
    });
    return totalCredit === 0 ? 0 : totalPoint / totalCredit;
  }
}));

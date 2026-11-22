import { Subject } from '../types';

export const MOCK_SUBJECTS: Subject[] = [
  {
    id: 1,
    code: 'CS101',
    name: 'Introduction to Computer Science',
    department: 'CS',
    description: 'An introductory course covering fundamental concepts of computer science, including programming basics, algorithms, data structures, and problem-solving techniques.',
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    code: 'MATH201',
    name: 'Linear Algebra',
    department: 'Math',
    description: 'A study of vector spaces, linear transformations, matrices, determinants, eigenvalues, and eigenvectors with applications in science and engineering.',
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    code: 'ENGL102',
    name: 'English II: Modern Literature',
    department: 'English',
    description: 'An exploration of Modern Literature and the principles of Language perspectives.',
    createdAt: new Date().toISOString(),
  }
];

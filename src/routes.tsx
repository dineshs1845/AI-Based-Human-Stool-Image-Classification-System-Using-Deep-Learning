import ClassificationPage from './pages/ClassificationPage';
import type { ReactNode } from 'react';

interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
}

const routes: RouteConfig[] = [
  {
    name: 'Stool Classification',
    path: '/',
    element: <ClassificationPage />,
    visible: true
  }
];

export default routes;

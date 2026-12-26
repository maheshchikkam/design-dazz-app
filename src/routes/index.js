import Home from '../pages/Home';
import Portfolio from '../pages/Portfolio';
import Spaces from '../pages/Spaces';
import About from '../pages/About';
import Contact from '../pages/Contact';
import ProjectDetails from '../pages/ProjectDetails';
import NotFound from '../pages/NotFound';

export const routes = [
  {
    path: '/',
    element: Home,
  },
  {
    path: '/portfolio',
    element: Portfolio,
  },
  {
    path: '/portfolio/:projectId',
    element: ProjectDetails,
  },
  {
    path: '/spaces',
    element: Spaces,
  },
  {
    path: '/spaces/:spaceType',
    element: Spaces,
  },
  {
    path: '/about',
    element: About,
  },
  {
    path: '/contact',
    element: Contact,
  },
  {
    path: '*',
    element: NotFound,
  },
];

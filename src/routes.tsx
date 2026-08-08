import { lazy } from 'react';
import type { RouteObject } from 'react-router-dom';

const Home = lazy(() => import('./pages/Home/Home'));
const Personal = lazy(() => import('./pages/Personal/Personal'));
const TravelStorySpiti = lazy(() => import('./pages/TravelStory/SpitiRoute'));
const TravelStoryLadakh = lazy(() => import('./pages/TravelStory/LadakhRoute'));
const NotFound = lazy(() => import('./pages/NotFound/NotFound'));

export const routes: RouteObject[] = [
  { path: '/', element: <Home /> },
  { path: '/personal', element: <Personal /> },
  { path: '/spiti', element: <TravelStorySpiti /> },
  { path: '/ladakh', element: <TravelStoryLadakh /> },
  { path: '*', element: <NotFound /> },
];

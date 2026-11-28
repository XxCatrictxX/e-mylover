import { lazy, type LazyExoticComponent, type ReactElement } from 'react';

interface AppRoute {
  label: string;
  path: string;
  page: LazyExoticComponent<() => ReactElement>;
  adminOnly?: boolean;
}

const Home = lazy(() => import('./pages/home/Home'));
const Stats = lazy(() => import('./pages/stats/Stats'));
const Questions = lazy(() => import('./pages/questions/Questions'));
const Game = lazy(() => import('./pages/game/Game'));
const Swiftie = lazy(() => import('./pages/swiftie/Swiftie'));
const Pins = lazy(() => import('./pages/pins/Pins'));
const Admin = lazy(() => import('./pages/admin/Admin'));
const Login = lazy(() => import('./pages/Login'));

export const routes: AppRoute[] = [
  { label: 'Inicio', path: '/', page: Home },
  { label: 'Estadísticas', path: '/estadisticas', page: Stats },
  { label: 'Preguntas', path: '/preguntas', page: Questions },
  { label: 'Juego', path: '/juego', page: Game },
  { label: 'Swiftie', path: '/swiftie', page: Swiftie },
  { label: 'Pines', path: '/pines', page: Pins },
  { label: 'Admin', path: '/admin', page: Admin, adminOnly: true },
  { label: 'Iniciar sesión', path: '/login', page: Login },
];

export type { AppRoute };

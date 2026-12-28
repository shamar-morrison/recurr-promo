import { Route, Routes, useLocation } from 'react-router';
import { Layout, PageContext } from './components';
import { notFoundRoute, routes } from './routes';
import '@fontsource-variable/inter';
import './style.css';

export default function App() {
  const NotFound = notFoundRoute.Component;
  const pathname = useLocation().pathname.replace(/(.)\/+$/, '$1');
  // Unknown URLs, /es/... included, are served the pre-rendered English 404 page.
  const path = routes.some((r) => r.path === pathname) ? pathname : notFoundRoute.path;
  return <PageContext value={path}><Layout><Routes>
    {routes.map(({ path, Component }) => <Route key={path} path={path} element={<Component />} />)}
    <Route path="*" element={<NotFound />} />
  </Routes></Layout></PageContext>;
}

import { Route, Routes } from 'react-router';
import { Layout } from './components';
import { notFoundRoute, routes } from './routes';
import '@fontsource-variable/inter';
import './style.css';

export default function App() {
  const NotFound = notFoundRoute.Component;
  return <Layout><Routes>
    {routes.map(({ path, Component }) => <Route key={path} path={path} element={<Component />} />)}
    <Route path="*" element={<NotFound />} />
  </Routes></Layout>;
}

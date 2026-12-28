import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import App from './App';
import { headTags, htmlLang, pageUrl } from './site';

export { routes, notFoundRoute } from './routes';
export { headTags, htmlLang, pageUrl };

export function render(url: string) {
  return renderToString(<StrictMode><StaticRouter location={url}><App /></StaticRouter></StrictMode>);
}

// Used only at build time by scripts/prerender.mjs.
import { renderToString } from 'react-dom/server';
import App from './App';

// eslint-disable-next-line react-refresh/only-export-components
export * from './content';
export const render = () => renderToString(<App />);

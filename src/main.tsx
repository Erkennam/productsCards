import { createRoot } from 'react-dom/client'
import { QueryClientProvider, QueryClient } from '@tanstack/react-query';
import { HashRouter } from 'react-router-dom';
import './styles/index.css';
import App from './app.tsx';

const client = new QueryClient();

createRoot(document.getElementById('root')!).render(
    <HashRouter>
      <QueryClientProvider client={client}>
        <App/>
      </QueryClientProvider>
    </HashRouter>
)

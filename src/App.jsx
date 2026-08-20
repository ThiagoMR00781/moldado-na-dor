import { useState } from 'react';
import Header from './components/Header';
import Lightbox from './components/Lightbox';
import Toast from './components/Toast';
import TornDivider from './components/TornDivider';
import { MediaProvider } from './context/MediaContext';
import { UIProvider } from './context/UIContext';
import DicasPage from './pages/DicasPage';
import TreinosPage from './pages/TreinosPage';

export default function App() {
  const [tab, setTab] = useState('treinos');

  return (
    <UIProvider>
      <MediaProvider>
        <Header activeTab={tab} onTabChange={setTab} />
        <TornDivider />

        <main className="max-w-app mx-auto px-4 md:px-6 pt-5 pb-8">
          {tab === 'treinos' ? <TreinosPage /> : <DicasPage />}
        </main>

        <TornDivider flip />
        <footer className="text-center px-4 pt-8 pb-3 text-muted2 text-[11.5px]">
          <div className="font-label tracking-[0.1em] text-goldDim">ALL DAY · TREINO PESSOAL</div>
          <div className="mt-1.5">
            Feito para acompanhar seus treinos no celular. Fotos e vídeos ficam salvos no banco de dados
            do servidor.
          </div>
        </footer>

        <Lightbox />
        <Toast />
      </MediaProvider>
    </UIProvider>
  );
}

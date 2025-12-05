import { useState } from 'react';
import { Navigation } from './components/Navigation';
import { HomePage } from './components/HomePage';
import { EmotionLexicon } from './components/EmotionLexicon';
import { NewTrackClassification } from './components/NewTrackClassification';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'lexicon' | 'classify'>('home');

  return (
    <div className="min-h-screen bg-white">
      <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />
      
      <main>
        {currentPage === 'home' && <HomePage onNavigate={setCurrentPage} />}
        {currentPage === 'lexicon' && <EmotionLexicon />}
        {currentPage === 'classify' && <NewTrackClassification />}
      </main>
    </div>
  );
}
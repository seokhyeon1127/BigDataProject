interface NavigationProps {
  currentPage: 'home' | 'lexicon' | 'classify';
  onNavigate: (page: 'home' | 'lexicon' | 'classify') => void;
}

export function Navigation({ currentPage, onNavigate }: NavigationProps) {
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo Section */}
          <div className="flex flex-col">
            <h1 className="text-xl text-gray-900">
              Explainable Mood Explorer
            </h1>
            <p className="text-sm text-gray-500">
              Spotify 메타데이터 기반 감정 사전 실험
            </p>
          </div>

          {/* Menu Buttons */}
          <div className="flex gap-8">
            <button
              onClick={() => onNavigate('home')}
              className={`text-gray-700 hover:text-[#1DB954] transition-colors relative pb-1 ${
                currentPage === 'home' ? 'text-[#1DB954]' : ''
              }`}
            >
              홈
              {currentPage === 'home' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1DB954]" />
              )}
            </button>
            <button
              onClick={() => onNavigate('lexicon')}
              className={`text-gray-700 hover:text-[#1DB954] transition-colors relative pb-1 ${
                currentPage === 'lexicon' ? 'text-[#1DB954]' : ''
              }`}
            >
              감정 사전
              {currentPage === 'lexicon' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1DB954]" />
              )}
            </button>
            <button
              onClick={() => onNavigate('classify')}
              className={`text-gray-700 hover:text-[#1DB954] transition-colors relative pb-1 ${
                currentPage === 'classify' ? 'text-[#1DB954]' : ''
              }`}
            >
              새로운 곡 감정 분류
              {currentPage === 'classify' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1DB954]" />
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

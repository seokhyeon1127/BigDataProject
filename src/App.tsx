import { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { HomePage } from './components/HomePage';
import { EmotionLexicon } from './components/EmotionLexicon';
import { NewTrackClassification } from './components/NewTrackClassification';

// 🔥 API 테스트 박스
function MoodApiTestBox() {
  const [moods, setMoods] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        setError(null);

        // ❗ 절대 IP/포트 직접 쓰지 말고 /api 사용
        const res = await fetch("/api/moods");

        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }

        const data = await res.json();
        setMoods(data);
      } catch (e: any) {
        console.error("API 오류:", e);
        setError(String(e));
      }
    }
    load();
  }, []);

  return (
    <div style={{ padding: "12px 24px", background: "#f9fafb", borderBottom: "1px solid #e5e7eb" }}>
      <h2 style={{ fontSize: "16px", fontWeight: 600 }}>🔍 API 연결 테스트</h2>

      {error && <p style={{ color: "red", marginTop: 8 }}>오류: {error}</p>}
      {!error && moods.length === 0 && <p style={{ color: "gray", marginTop: 8 }}>불러오는 중...</p>}

      {moods.length > 0 && (
        <ul style={{ marginTop: 8 }}>
          {moods.map((m: any) => (
            <li key={m.mood_id} style={{ marginTop: 4 }}>
              <strong>{m.mood_name_ko}</strong> ({m.mood_name_en}) — {m.rule_text}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// 기존 App
export default function App() {
  const [currentPage, setCurrentPage] =
    useState<'home' | 'lexicon' | 'classify'>('home');

  return (
    <div className="min-h-screen bg-white">
      <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />

      <MoodApiTestBox />

      <main>
        {currentPage === 'home' && <HomePage onNavigate={setCurrentPage} />}
        {currentPage === 'lexicon' && <EmotionLexicon />}
        {currentPage === 'classify' && <NewTrackClassification />}
      </main>
    </div>
  );
}

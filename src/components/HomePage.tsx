import { ArrowRight, BookOpen, Music, Sparkles } from 'lucide-react';
import { MoodCircle } from './MoodCircle';

interface HomePageProps {
  onNavigate: (page: 'lexicon' | 'classify') => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="max-w-7xl mx-auto px-8">
      {/* Hero Section */}
      <section className="py-20 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Side */}
        <div>
          <h2 className="text-gray-900 mb-6">
            Spotify 메타데이터로 음악의 감정을 설명합니다.
          </h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            valence·energy 대신 loudness, danceability, acousticness, speechiness 같은 메타데이터로 MOOD8 감정을 예측하고, 규칙 기반 감정 사전을 제공합니다.
          </p>
          
          <div className="flex gap-4">
            <button
              onClick={() => onNavigate('lexicon')}
              className="bg-[#1DB954] text-white px-6 py-3 rounded-lg hover:bg-[#1ed760] transition-colors flex items-center gap-2"
            >
              감정 사전 보러가기
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('classify')}
              className="border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:border-[#1DB954] hover:text-[#1DB954] transition-colors"
            >
              새로운 곡 무드 예측하기
            </button>
          </div>
        </div>

        {/* Right Side - Mood Circle */}
        <div className="flex justify-center">
          <MoodCircle />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <h3 className="text-center text-gray-900 mb-12">
          이 웹앱에서 할 수 있는 일
        </h3>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="bg-gray-50 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-[#1DB954] bg-opacity-10 rounded-full flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6 text-[#1DB954]" />
            </div>
            <h4 className="text-gray-900 mb-3">
              MOOD8 감정 구조 보기
            </h4>
            <p className="text-gray-600">
              Russell 감정공간을 확장한 8개 무드(신남·경쾌·긴장·분노·우울·슬픔·평온·느긋)를 개념적으로 보여줍니다.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-gray-50 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-[#1DB954] bg-opacity-10 rounded-full flex items-center justify-center mb-4">
              <BookOpen className="w-6 h-6 text-[#1DB954]" />
            </div>
            <h4 className="text-gray-900 mb-3">
              설명 가능한 감정 사전
            </h4>
            <p className="text-gray-600">
              메타데이터 임계값(loudness, danceability 등)으로 각 무드가 어떻게 정의되는지 규칙 기반으로 제공합니다.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-gray-50 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-[#1DB954] bg-opacity-10 rounded-full flex items-center justify-center mb-4">
              <Music className="w-6 h-6 text-[#1DB954]" />
            </div>
            <h4 className="text-gray-900 mb-3">
              새로운 곡 감정 예측
            </h4>
            <p className="text-gray-600">
              곡 정보를 수동으로 입력해 MOOD8 무드를 예측하고, 사용된 규칙을 함께 확인할 수 있습니다.
            </p>
          </div>
        </div>
      </section>

      {/* Data Overview Section */}
      <section className="py-16 pb-24">
        <div className="bg-gradient-to-br from-gray-50 to-white p-10 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-gray-900 mb-6">
            사용 데이터 개요
          </h3>

          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start gap-3">
              <span className="text-[#1DB954] mt-1">•</span>
              <span>약 170,000곡 Spotify 트랙 메타데이터</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#1DB954] mt-1">•</span>
              <span>
                주요 피처: valence, energy, danceability, tempo, loudness, acousticness, speechiness, instrumentalness, liveness, popularity, duration_min, track_age 등
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#1DB954] mt-1">•</span>
              <span>감정 라벨: valence·energy 기반으로 재구성한 MOOD8 (8개 무드)</span>
            </li>
          </ul>

          <p className="mt-8 text-sm text-gray-500">
            ※ 실제 서비스가 아닌 연구용 프로토타입 UI입니다.
          </p>
        </div>
      </section>
    </div>
  );
}

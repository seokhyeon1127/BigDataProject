import { useState } from 'react';
import { Search } from 'lucide-react';
import { MoodCircleSmall } from './MoodCircleSmall';

const moodData = [
  {
    mood: '신남',
    english: 'Elated',
    rules: 'loudness > −16.3 AND danceability > 0.58',
    features: '밝기·에너지가 모두 높고, 리듬이 강조된 팝/EDM 성향. 최신곡에서 자주 등장.',
    color: '#FEF3C7',
  },
  {
    mood: '경쾌',
    english: 'Cheerful',
    rules: 'loudness > −11.4 AND acousticness ≤ 0.30 AND danceability > 0.60',
    features: '밝은 장조, 어쿠스틱 비율이 낮고 활기찬 리듬. 유쾌·긍정적 분위기.',
    color: '#FDE68A',
  },
  {
    mood: '긴장',
    english: 'Tense',
    rules: 'speechiness > 0.04 AND danceability ≤ 0.60',
    features: '어둡고 불안정한 텍스처, 중간 에너지. 말 성분이 많은 랩/힙합 일부 포함.',
    color: '#FCA5A5',
  },
  {
    mood: '분노',
    english: 'Angry',
    rules: 'acousticness ≤ 0.20 AND loudness > −6.4',
    features: '강한 음압, 낮은 어쿠스틱 비율로 공격적인 에너지와 하드한 비트.',
    color: '#F87171',
  },
  {
    mood: '우울',
    english: 'Somber',
    rules: 'loudness ≤ −11.4 AND danceability ≤ 0.43 AND acousticness ≤ 0.56',
    features: '낮은 음량과 차분한 리듬, 감정적으로 어둡고 정적인 분위기.',
    color: '#93C5FD',
  },
  {
    mood: '슬픔',
    english: 'Sad',
    rules: 'loudness ≤ −15.1 AND speechiness ≤ 0.05',
    features: '부드럽고 조용한 사운드, 낮은 밝기와 정서적 침잠. 발라드 다수.',
    color: '#60A5FA',
  },
  {
    mood: '평온',
    english: 'Calm',
    rules: 'acousticness > 0.53 AND danceability ≤ 0.60 AND duration_min ≤ 3.6',
    features: '어쿠스틱 기반, 부드러운 리듬, 잔잔하고 이완된 분위기.',
    color: '#D1FAE5',
  },
  {
    mood: '느긋',
    english: 'Relaxed',
    rules: 'acousticness > 0.81 AND loudness ≤ −15.9',
    features: '어쿠스틱 비율이 매우 높고 음량이 낮아 편안·휴식 느낌. 로파이/카페 음악 느낌.',
    color: '#A7F3D0',
  },
];

export function EmotionLexicon() {
  const [selectedMood, setSelectedMood] = useState<string>('전체');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredData = moodData.filter((item) => {
    const matchesMood = selectedMood === '전체' || item.mood === selectedMood;
    const matchesSearch =
      searchQuery === '' ||
      item.mood.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.english.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.rules.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.features.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesMood && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-8 py-16">
      {/* Page Header */}
      <div className="mb-12">
        <h2 className="text-gray-900 mb-3">
          MOOD8 감정 사전 (Emotion Lexicon)
        </h2>
        <p className="text-gray-600">
          Surrogate decision tree에서 추출한 메타데이터 규칙으로 각 무드를 정의하는 감정 사전입니다.
        </p>
      </div>

      {/* Small Mood Circle */}
      <div className="mb-12">
        <MoodCircleSmall />
      </div>

      {/* Filter Controls */}
      <div className="mb-8 flex gap-4 flex-wrap">
        <div className="flex-1 min-w-[200px]">
          <label className="block text-sm text-gray-700 mb-2">무드 필터</label>
          <select
            value={selectedMood}
            onChange={(e) => setSelectedMood(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1DB954] focus:border-transparent"
          >
            <option value="전체">전체</option>
            {moodData.map((item) => (
              <option key={item.mood} value={item.mood}>
                {item.mood} ({item.english})
              </option>
            ))}
          </select>
        </div>

        <div className="flex-1 min-w-[300px]">
          <label className="block text-sm text-gray-700 mb-2">키워드 검색</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="키워드로 검색 (예: 어쿠스틱, 에너지 높음 등)"
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1DB954] focus:border-transparent"
            />
          </div>
        </div>
      </div>

      {/* Mood Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden mb-12">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-6 py-4 text-left text-gray-900">
                  무드 (MOOD8)
                </th>
                <th className="px-6 py-4 text-left text-gray-900">
                  주요 임계값 (대표 규칙)
                </th>
                <th className="px-6 py-4 text-left text-gray-900">
                  음악적 특징 요약
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((item, index) => (
                <tr
                  key={item.mood}
                  className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <div>
                        <div className="text-gray-900">{item.mood}</div>
                        <div className="text-sm text-gray-500">{item.english}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <code className="text-sm bg-gray-100 px-3 py-1 rounded text-gray-800">
                      {item.rules}
                    </code>
                  </td>
                  <td className="px-6 py-5 text-gray-700">
                    {item.features}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Explanation Section */}
      <div className="bg-gradient-to-br from-gray-50 to-white p-10 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="text-gray-900 mb-4">
          이 감정 사전의 특징
        </h3>
        <p className="text-gray-700 leading-relaxed">
          이 감정 사전은 각 무드가 어떤 메타데이터 임계값(loudness, danceability, acousticness, speechiness 등)에 의해 정의되는지 규칙 형태로 제시합니다. 규칙은 HistGradientBoosting 모델을 모사하는 surrogate decision tree에서 추출되었으며, 이 규칙 집합만으로도 원래 모델 대비 약 95% 수준의 분류 성능(Accuracy ≈ 0.49, Macro-F1 ≈ 0.47)을 유지합니다.
        </p>
      </div>
    </div>
  );
}

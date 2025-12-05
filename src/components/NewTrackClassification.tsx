import { useState } from 'react';
import { ChevronDown, ChevronUp, Music, CheckCircle, XCircle } from 'lucide-react';

interface TrackMetadata {
  title: string;
  artist: string;
  year: number;
  loudness: number;
  danceability: number;
  acousticness: number;
  speechiness: number;
  tempo: number;
  duration_min: number;
  track_age: number;
  popularity: number;
}

interface PredictionResult {
  mood: string;
  moodEnglish: string;
  moodId: number;
  color: string;
  rules: string[];
  ruleResults: { rule: string; value: number | string; satisfied: boolean }[];
  explanation: string;
}

export function NewTrackClassification() {
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [saveToDb, setSaveToDb] = useState(false);
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  
  const [metadata, setMetadata] = useState<TrackMetadata>({
    title: '',
    artist: '',
    year: 2024,
    loudness: -10,
    danceability: 0.6,
    acousticness: 0.3,
    speechiness: 0.04,
    tempo: 120,
    duration_min: 3.5,
    track_age: 0,
    popularity: 50,
  });

  const updateMetadata = (field: keyof TrackMetadata, value: number | string) => {
    setMetadata((prev) => ({ ...prev, [field]: value }));
  };

  const predictMood = () => {
    const { loudness, danceability, acousticness, speechiness, duration_min } = metadata;

    // Apply rules in order based on the lexicon
    // 신남 (Elated)
    if (loudness > -16.3 && danceability > 0.58) {
      setPrediction({
        mood: '신남',
        moodEnglish: 'Elated',
        moodId: 0,
        color: '#FEF3C7',
        rules: ['loudness > −16.3', 'danceability > 0.58'],
        ruleResults: [
          { rule: 'loudness > −16.3', value: `${loudness.toFixed(1)} dB`, satisfied: true },
          { rule: 'danceability > 0.58', value: danceability.toFixed(2), satisfied: true },
          { rule: 'acousticness', value: acousticness.toFixed(2), satisfied: acousticness < 0.5 },
        ],
        explanation: `음량이 충분히 크고(loudness가 −16.3 dB보다 큼), danceability가 0.58을 넘는 곡은 리듬감 있고 에너지가 높은 '신남(Elated)' 무드로 분류되는 경향이 있습니다. 이 곡은 해당 조건을 모두 만족하여 신남 무드로 예측되었습니다.`,
      });
      return;
    }

    // 경쾌 (Cheerful)
    if (loudness > -11.4 && acousticness <= 0.30 && danceability > 0.60) {
      setPrediction({
        mood: '경쾌',
        moodEnglish: 'Cheerful',
        moodId: 1,
        color: '#FDE68A',
        rules: ['loudness > −11.4', 'acousticness ≤ 0.30', 'danceability > 0.60'],
        ruleResults: [
          { rule: 'loudness > −11.4', value: `${loudness.toFixed(1)} dB`, satisfied: true },
          { rule: 'acousticness ≤ 0.30', value: acousticness.toFixed(2), satisfied: true },
          { rule: 'danceability > 0.60', value: danceability.toFixed(2), satisfied: true },
        ],
        explanation: `밝은 장조에 어쿠스틱 비율이 낮고(≤ 0.30) 활기찬 리듬(danceability > 0.60)을 가진 곡은 '경쾌(Cheerful)' 무드로 분류됩니다. 이 곡은 유쾌하고 긍정적인 분위기의 특성을 가지고 있습니다.`,
      });
      return;
    }

    // 긴장 (Tense)
    if (speechiness > 0.04 && danceability <= 0.60) {
      setPrediction({
        mood: '긴장',
        moodEnglish: 'Tense',
        moodId: 2,
        color: '#FCA5A5',
        rules: ['speechiness > 0.04', 'danceability ≤ 0.60'],
        ruleResults: [
          { rule: 'speechiness > 0.04', value: speechiness.toFixed(2), satisfied: true },
          { rule: 'danceability ≤ 0.60', value: danceability.toFixed(2), satisfied: true },
        ],
        explanation: `말 성분(speechiness)이 높고 danceability가 낮은 곡은 어둡고 불안정한 텍스처를 가진 '긴장(Tense)' 무드로 분류됩니다. 랩이나 힙합 장르의 일부 곡들이 이 무드에 해당합니다.`,
      });
      return;
    }

    // 분노 (Angry)
    if (acousticness <= 0.20 && loudness > -6.4) {
      setPrediction({
        mood: '분노',
        moodEnglish: 'Angry',
        moodId: 3,
        color: '#F87171',
        rules: ['acousticness ≤ 0.20', 'loudness > −6.4'],
        ruleResults: [
          { rule: 'acousticness ≤ 0.20', value: acousticness.toFixed(2), satisfied: true },
          { rule: 'loudness > −6.4', value: `${loudness.toFixed(1)} dB`, satisfied: true },
        ],
        explanation: `강한 음압과 낮은 어쿠스틱 비율을 가진 곡은 공격적인 에너지와 하드한 비트를 특징으로 하는 '분노(Angry)' 무드로 분류됩니다.`,
      });
      return;
    }

    // 우울 (Somber)
    if (loudness <= -11.4 && danceability <= 0.43 && acousticness <= 0.56) {
      setPrediction({
        mood: '우울',
        moodEnglish: 'Somber',
        moodId: 4,
        color: '#93C5FD',
        rules: ['loudness ≤ −11.4', 'danceability ≤ 0.43', 'acousticness ≤ 0.56'],
        ruleResults: [
          { rule: 'loudness ≤ −11.4', value: `${loudness.toFixed(1)} dB`, satisfied: true },
          { rule: 'danceability ≤ 0.43', value: danceability.toFixed(2), satisfied: true },
          { rule: 'acousticness ≤ 0.56', value: acousticness.toFixed(2), satisfied: true },
        ],
        explanation: `낮은 음량과 차분한 리듬을 가진 곡은 감정적으로 어둡고 정적인 분위기의 '우울(Somber)' 무드로 분류됩니다.`,
      });
      return;
    }

    // 슬픔 (Sad)
    if (loudness <= -15.1 && speechiness <= 0.05) {
      setPrediction({
        mood: '슬픔',
        moodEnglish: 'Sad',
        moodId: 5,
        color: '#60A5FA',
        rules: ['loudness ≤ −15.1', 'speechiness ≤ 0.05'],
        ruleResults: [
          { rule: 'loudness ≤ −15.1', value: `${loudness.toFixed(1)} dB`, satisfied: true },
          { rule: 'speechiness ≤ 0.05', value: speechiness.toFixed(2), satisfied: true },
        ],
        explanation: `부드럽고 조용한 사운드에 낮은 밝기를 가진 곡은 정서적 침잠을 특징으로 하는 '슬픔(Sad)' 무드로 분류됩니다. 발라드 장르가 다수 포함됩니다.`,
      });
      return;
    }

    // 평온 (Calm)
    if (acousticness > 0.53 && danceability <= 0.60 && duration_min <= 3.6) {
      setPrediction({
        mood: '평온',
        moodEnglish: 'Calm',
        moodId: 6,
        color: '#D1FAE5',
        rules: ['acousticness > 0.53', 'danceability ≤ 0.60', 'duration_min ≤ 3.6'],
        ruleResults: [
          { rule: 'acousticness > 0.53', value: acousticness.toFixed(2), satisfied: true },
          { rule: 'danceability ≤ 0.60', value: danceability.toFixed(2), satisfied: true },
          { rule: 'duration_min ≤ 3.6', value: `${duration_min.toFixed(1)} min`, satisfied: true },
        ],
        explanation: `어쿠스틱 기반에 부드러운 리듬을 가진 곡은 잔잔하고 이완된 분위기의 '평온(Calm)' 무드로 분류됩니다.`,
      });
      return;
    }

    // 느긋 (Relaxed)
    if (acousticness > 0.81 && loudness <= -15.9) {
      setPrediction({
        mood: '느긋',
        moodEnglish: 'Relaxed',
        moodId: 7,
        color: '#A7F3D0',
        rules: ['acousticness > 0.81', 'loudness ≤ −15.9'],
        ruleResults: [
          { rule: 'acousticness > 0.81', value: acousticness.toFixed(2), satisfied: true },
          { rule: 'loudness ≤ −15.9', value: `${loudness.toFixed(1)} dB`, satisfied: true },
        ],
        explanation: `어쿠스틱 비율이 매우 높고 음량이 낮은 곡은 편안하고 휴식적인 느낌의 '느긋(Relaxed)' 무드로 분류됩니다. 로파이나 카페 음악 스타일이 대표적입니다.`,
      });
      return;
    }

    // Default fallback - pick closest mood
    setPrediction({
      mood: '평온',
      moodEnglish: 'Calm',
      moodId: 6,
      color: '#D1FAE5',
      rules: ['기본 무드'],
      ruleResults: [
        { rule: '명확한 규칙 미충족', value: '기본 무드 할당', satisfied: false },
      ],
      explanation: `입력된 메타데이터가 명확한 규칙과 일치하지 않아 기본 무드로 '평온(Calm)'을 할당했습니다. 메타데이터 값을 조정해보세요.`,
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-8 py-16">
      {/* Page Header */}
      <div className="mb-12">
        <h2 className="text-gray-900 mb-3">
          새로운 곡 감정 분류하기
        </h2>
        <p className="text-gray-600">
          Spotify 메타데이터 형식으로 곡 정보를 입력하면 MOOD8 무드를 예측하고, 사용된 규칙을 설명합니다.
        </p>
      </div>

      {/* Two Column Layout */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Left Column - Input Form */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
          <h3 className="text-gray-900 mb-6 flex items-center gap-2">
            <Music className="w-5 h-5 text-[#1DB954]" />
            곡 메타데이터 입력
          </h3>

          {/* Basic Information */}
          <div className="space-y-4 mb-8">
            <div>
              <label className="block text-sm text-gray-700 mb-2">곡 제목</label>
              <input
                type="text"
                value={metadata.title}
                onChange={(e) => updateMetadata('title', e.target.value)}
                placeholder="예: Dynamite"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1DB954] focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-2">아티스트</label>
              <input
                type="text"
                value={metadata.artist}
                onChange={(e) => updateMetadata('artist', e.target.value)}
                placeholder="예: BTS"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1DB954] focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-2">발매 연도</label>
              <select
                value={metadata.year}
                onChange={(e) => updateMetadata('year', parseInt(e.target.value))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1DB954] focus:border-transparent"
              >
                {Array.from({ length: 106 }, (_, i) => 2025 - i).map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Core Metadata */}
          <div className="space-y-6 mb-8">
            <h4 className="text-gray-900">핵심 메타데이터</h4>

            {/* Loudness */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm text-gray-700">loudness (dB)</label>
                <span className="text-sm text-gray-900">{metadata.loudness.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min="-60"
                max="0"
                step="0.1"
                value={metadata.loudness}
                onChange={(e) => updateMetadata('loudness', parseFloat(e.target.value))}
                className="w-full accent-[#1DB954]"
              />
              <p className="text-xs text-gray-500 mt-1">
                전체 음압 수준. 0에 가까울수록 더 큰 소리.
              </p>
            </div>

            {/* Danceability */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm text-gray-700">danceability (0.0–1.0)</label>
                <span className="text-sm text-gray-900">{metadata.danceability.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={metadata.danceability}
                onChange={(e) => updateMetadata('danceability', parseFloat(e.target.value))}
                className="w-full accent-[#1DB954]"
              />
              <p className="text-xs text-gray-500 mt-1">
                리듬감과 춤추기 좋은 정도.
              </p>
            </div>

            {/* Acousticness */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm text-gray-700">acousticness (0.0–1.0)</label>
                <span className="text-sm text-gray-900">{metadata.acousticness.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={metadata.acousticness}
                onChange={(e) => updateMetadata('acousticness', parseFloat(e.target.value))}
                className="w-full accent-[#1DB954]"
              />
              <p className="text-xs text-gray-500 mt-1">
                어쿠스틱 음색 비율. 1에 가까울수록 더 어쿠스틱.
              </p>
            </div>

            {/* Speechiness */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm text-gray-700">speechiness (0.0–1.0)</label>
                <span className="text-sm text-gray-900">{metadata.speechiness.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={metadata.speechiness}
                onChange={(e) => updateMetadata('speechiness', parseFloat(e.target.value))}
                className="w-full accent-[#1DB954]"
              />
              <p className="text-xs text-gray-500 mt-1">
                말(랩, 스피치) 성분 비율.
              </p>
            </div>
          </div>

          {/* Advanced Options */}
          <div className="mb-8">
            <button
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="flex items-center gap-2 text-gray-700 hover:text-[#1DB954] transition-colors mb-4"
            >
              {showAdvanced ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              고급 옵션
            </button>

            {showAdvanced && (
              <div className="space-y-4 pl-6 border-l-2 border-gray-200">
                <div>
                  <label className="block text-sm text-gray-700 mb-2">tempo (BPM)</label>
                  <input
                    type="number"
                    value={metadata.tempo}
                    onChange={(e) => updateMetadata('tempo', parseFloat(e.target.value))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1DB954] focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-2">duration_min (분)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={metadata.duration_min}
                    onChange={(e) => updateMetadata('duration_min', parseFloat(e.target.value))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1DB954] focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-2">track_age (발매 후 경과 연수)</label>
                  <input
                    type="number"
                    value={metadata.track_age}
                    onChange={(e) => updateMetadata('track_age', parseFloat(e.target.value))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1DB954] focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-2">popularity (0–100)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={metadata.popularity}
                    onChange={(e) => updateMetadata('popularity', parseFloat(e.target.value))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1DB954] focus:border-transparent"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Save to DB Checkbox */}
          <div className="mb-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={saveToDb}
                onChange={(e) => setSaveToDb(e.target.checked)}
                className="w-4 h-4 text-[#1DB954] border-gray-300 rounded focus:ring-[#1DB954]"
              />
              <span className="text-sm text-gray-700">
                이 곡을 나의 감정 사전에 저장하기 (DB 연동 시 사용)
              </span>
            </label>
          </div>

          {/* Predict Button */}
          <button
            onClick={predictMood}
            className="w-full bg-[#1DB954] text-white py-3 rounded-lg hover:bg-[#1ed760] transition-colors"
          >
            무드 예측하기
          </button>

          <p className="text-xs text-gray-500 mt-3 text-center">
            입력한 메타데이터를 바탕으로 MOOD8 무드를 예측하고, 오른쪽에서 규칙 기반 설명을 제공합니다.
          </p>
        </div>

        {/* Right Column - Prediction Results */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
            <h3 className="text-gray-900 mb-6">
              예측 결과 (Prediction Result)
            </h3>

            {!prediction ? (
              <div className="bg-gray-50 rounded-lg p-8 text-center text-gray-500">
                아직 예측 결과가 없습니다. 왼쪽에서 메타데이터를 입력하고 '무드 예측하기'를 눌러주세요.
              </div>
            ) : (
              <div className="space-y-6">
                {/* Mood Badge */}
                <div
                  className="p-6 rounded-xl border-2"
                  style={{ backgroundColor: prediction.color, borderColor: prediction.color }}
                >
                  <div className="text-gray-900 mb-2">
                    이 곡은 <span className="font-bold">{prediction.mood} ({prediction.moodEnglish})</span> 무드의 곡입니다.
                  </div>
                  <div className="text-sm text-gray-600">
                    MOOD8 ID: {prediction.moodId}
                  </div>
                </div>

                {/* Emotion Coordinate Mini Diagram */}
                <div className="bg-gray-50 p-6 rounded-xl">
                  <div className="text-sm text-gray-900 mb-3">
                    Valence–Energy Space
                  </div>
                  <div className="text-sm text-gray-600">
                    밝기(valence)와 에너지(energy)가 모두 높은 영역 → {prediction.mood}/{prediction.moodEnglish} 계열
                  </div>
                </div>

                {/* Rule-based Explanation */}
                <div>
                  <h4 className="text-gray-900 mb-4">
                    왜 이 무드인가요? (규칙 기반 설명)
                  </h4>

                  <div className="space-y-4">
                    {/* Applied Rules */}
                    <div>
                      <div className="text-sm text-gray-700 mb-2">적용된 대표 규칙</div>
                      <div className="space-y-1">
                        {prediction.rules.map((rule, index) => (
                          <div key={index} className="text-sm bg-gray-100 px-3 py-2 rounded">
                            <code className="text-gray-800">{rule}</code>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Input vs Rules */}
                    <div>
                      <div className="text-sm text-gray-700 mb-2">입력값 vs 규칙</div>
                      <div className="space-y-2">
                        {prediction.ruleResults.map((result, index) => (
                          <div
                            key={index}
                            className="flex items-center gap-2 text-sm"
                          >
                            {result.satisfied ? (
                              <CheckCircle className="w-4 h-4 text-green-600" />
                            ) : (
                              <XCircle className="w-4 h-4 text-gray-400" />
                            )}
                            <span className="text-gray-700">
                              {result.rule} = {result.value}
                              {result.satisfied && ' → 규칙 만족 ✅'}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Natural Language Explanation */}
                    <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                      <p className="text-sm text-gray-700 leading-relaxed">
                        {prediction.explanation}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Model Information Card */}
          <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <h4 className="text-gray-900 mb-3">
              모델 및 규칙 정보
            </h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-[#1DB954] mt-0.5">•</span>
                <span>
                  예측은 Spotify 메타데이터(13개 피처)에 대해 학습된 HistGradientBoosting 모델을 기반으로 합니다.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#1DB954] mt-0.5">•</span>
                <span>
                  규칙은 surrogate decision tree(최대 깊이 5, min_samples_leaf=200)에서 추출되었습니다.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#1DB954] mt-0.5">•</span>
                <span>
                  규칙 기반 모델 단독 성능: Accuracy ≈ 0.49, Macro-F1 ≈ 0.47 (원래 모델 대비 약 95% 수준).
                </span>
              </li>
            </ul>

            {/* Reference Rules */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="text-xs text-gray-500 mb-2">참고: 전체 무드별 규칙</div>
              <div className="space-y-1 text-xs text-gray-600">
                <div>• 경쾌(Cheerful): loudness &gt; −11.4 & acousticness ≤ 0.30 & danceability &gt; 0.60</div>
                <div>• 긴장(Tense): speechiness &gt; 0.04 & danceability ≤ 0.60</div>
                <div>• 분노(Angry): acousticness ≤ 0.20 & loudness &gt; −6.4</div>
                <div>• 우울(Somber): loudness ≤ −11.4 & danceability ≤ 0.43 & acousticness ≤ 0.56</div>
                <div>• 슬픔(Sad): loudness ≤ −15.1 & speechiness ≤ 0.05</div>
                <div>• 평온(Calm): acousticness &gt; 0.53 & danceability ≤ 0.60 & duration_min ≤ 3.6</div>
                <div>• 느긋(Relaxed): acousticness &gt; 0.81 & loudness ≤ −15.9</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
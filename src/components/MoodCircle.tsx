export function MoodCircle() {
  const moods = [
    { name: '신남', english: 'Elated', angle: 0 },
    { name: '경쾌', english: 'Cheerful', angle: 45 },
    { name: '긴장', english: 'Tense', angle: 90 },
    { name: '분노', english: 'Angry', angle: 135 },
    { name: '우울', english: 'Somber', angle: 180 },
    { name: '슬픔', english: 'Sad', angle: 225 },
    { name: '평온', english: 'Calm', angle: 270 },
    { name: '느긋', english: 'Relaxed', angle: 315 },
  ];

  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
      <div className="relative w-80 h-80">
        {/* Center Circle */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full border-2 border-[#1DB954] flex items-center justify-center bg-gradient-to-br from-[#1DB954] from-0% to-[#1ed760] to-100% bg-opacity-5">
          <div className="text-center">
            <div className="text-gray-900 mb-1">MOOD8</div>
            <div className="text-sm text-gray-500">(Valence–Energy)</div>
          </div>
        </div>

        {/* Mood Labels Around Circle */}
        {moods.map((mood) => {
          const radius = 140;
          // 12시 방향을 0도로, 시계방향으로 회전 (일반 삼각함수 각도로 변환)
          const radian = ((mood.angle - 90) * Math.PI) / 180;
          const x = Math.cos(radian) * radius;
          const y = Math.sin(radian) * radius;

          return (
            <div
              key={mood.name}
              className="absolute"
              style={{
                left: '50%',
                top: '50%',
                transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
              }}
            >
              <div className="bg-white px-3 py-2 rounded-lg shadow-sm border border-gray-200 text-center whitespace-nowrap">
                <div className="text-sm text-gray-900">{mood.name}</div>
                <div className="text-xs text-gray-500">{mood.english}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
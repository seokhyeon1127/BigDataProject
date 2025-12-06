export function MoodCircleSmall() {
  const moods = [
    { name: '신남', angle: 0 },
    { name: '경쾌', angle: 45 },
    { name: '긴장', angle: 90 },
    { name: '분노', angle: 135 },
    { name: '우울', angle: 180 },
    { name: '슬픔', angle: 225 },
    { name: '평온', angle: 270 },
    { name: '느긋', angle: 315 },
  ];

  return (
    <div className="inline-block bg-white p-6 rounded-xl shadow-sm border border-gray-200">
      <div className="text-center mb-4 text-gray-900">
        Valence–Energy Space
      </div>
      <div className="relative w-64 h-64">
        {/* Center Circle */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border-2 border-[#1DB954] bg-[#1DB954] bg-opacity-5" />

        {/* Mood Labels Around Circle */}
        {moods.map((mood) => {
          const radius = 100;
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
              <div className="bg-white px-2 py-1 rounded shadow-sm border border-gray-200 text-center whitespace-nowrap">
                <div className="text-xs text-gray-900">{mood.name}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
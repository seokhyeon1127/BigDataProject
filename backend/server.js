import express from "express";
import cors from "cors";
import mysql from "mysql2/promise";

const app = express();
app.use(cors());
app.use(express.json());

// MySQL 연결
const db = await mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root",
  database: "mood8",
});

// 규칙 기반 예측 함수
function predictMood(input) {
  const { loudness, danceability, acousticness, speechiness, duration_min } = input;

  if (loudness > -16.3 && danceability > 0.58) return 0; // 신남
  if (loudness > -11.4 && acousticness <= 0.30 && danceability > 0.60) return 1; // 경쾌
  if (speechiness > 0.04 && danceability <= 0.60) return 2; // 긴장
  if (acousticness <= 0.20 && loudness > -6.4) return 3; // 분노
  if (loudness <= -11.4 && danceability <= 0.43 && acousticness <= 0.56) return 4; // 우울
  if (loudness <= -15.1 && speechiness <= 0.05) return 5; // 슬픔
  if (acousticness > 0.53 && danceability <= 0.60 && duration_min <= 3.6) return 6; // 평온
  if (acousticness > 0.81 && loudness <= -15.9) return 7; // 느긋
  return null;
}

// ping
app.get("/ping", (req, res) => {
  res.json({ message: "server alive" });
});

// 감정 사전 조회
app.get("/moods", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM moods");
  res.json(rows);
});

// 감정 예측
app.post("/predict", (req, res) => {
  try {
    const moodId = predictMood(req.body);
    if (moodId === null) {
      return res.json({ mood_id: null, mood_name: "Unknown" });
    }
    res.json({ mood_id: moodId });
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: "Invalid input" });
  }
});

// 새 곡 저장
app.post("/tracks", async (req, res) => {
  const data = req.body;

  const sql = `
    INSERT INTO tracks
    (track_name, artist_name, release_year, loudness, danceability, acousticness,
     speechiness, duration_min, track_age, mood_id, source)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'user')
  `;

  const params = [
    data.track_name, data.artist_name, data.release_year,
    data.loudness, data.danceability, data.acousticness,
    data.speechiness, data.duration_min, data.track_age,
    data.mood_id,
  ];

  await db.query(sql, params);
  res.json({ status: "ok" });
});

// ★★ 포트 3002 ★★
app.listen(3002, () => console.log("Backend running on http://localhost:3002"));

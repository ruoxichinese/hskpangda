/**
 * BẢNG THƯỞNG MĂNG TRE (竹笋 zhúsǔn) — sửa số ở đây để chỉnh mức thưởng.
 * Số măng KHÔNG lưu riêng: luôn tính lại từ tiến độ học (xem bamboo.ts).
 */
export const REWARDS = {
  /** học xong một bài (completed) */
  lesson: 20,
  /** bài tập về nhà: điểm cao nhất ≥ hwPassScore */
  hwPass: 15,
  hwPassScore: 80,
  /** thêm khi bài tập về nhà đạt 100% */
  hwPerfect: 10,
  /** đề ôn tập (id bắt đầu "on-tap") đạt */
  reviewExam: 20,
  /** đề thi thử (id bắt đầu "thi-thu") đạt */
  mockExam: 40,
  /** mỗi game trong bài chơi lần đầu */
  game: 2,
  /** tối đa số game được thưởng mỗi bài (chống "cày") */
  gameCapPerLesson: 3,
  /** chuỗi ngày học: mốc (ngày) → măng. Mốc đã nhận lưu trong badges "streak-N" */
  streak: { 3: 10, 7: 25, 14: 50, 30: 100 } as Record<number, number>,
  /** trò "Tìm Đồ Vật" trong phòng: mỗi lần tìm đúng */
  find: 2,
  /** số lần tìm đúng được thưởng mỗi ngày */
  findCapPerDay: 5,
} as const;

export const STREAK_MILESTONES = Object.keys(REWARDS.streak).map(Number);

// HangulNote — SM-2 Spaced Repetition System (Quên / Khó / Ổn / Dễ)

export const SRS_RATINGS = [
  { key: 'again', label: 'Quên', quality: 1, hint: 'Ôn lại ngay (10 phút)', cls: 'badge-rose' },
  { key: 'hard', label: 'Khó', quality: 3, hint: '1 ngày', cls: 'badge-amber' },
  { key: 'good', label: 'Ổn', quality: 4, hint: '3–6 ngày', cls: 'badge-teal' },
  { key: 'easy', label: 'Dễ', quality: 5, hint: '7+ ngày', cls: 'badge-sage' }
];

export function computeNextSRS(card = {}, quality = 4) {
  const now = Date.now();
  let reps = card.reps || 0;
  let interval = card.interval || 0; // days
  let ease = card.ease || 2.5;

  if (quality < 3) {
    reps = 0;
    interval = 0;
    const nextReviewAt = now + 10 * 60 * 1000; // 10 minutes
    return { reps, interval, ease: Math.max(1.3, ease - 0.2), nextReviewAt, lastReviewedAt: now };
  }

  if (reps === 0) {
    interval = quality === 3 ? 1 : quality === 5 ? 4 : 1;
  } else if (reps === 1) {
    interval = quality === 3 ? 2 : quality === 5 ? 7 : 4;
  } else {
    interval = Math.round(interval * ease * (quality === 3 ? 0.8 : quality === 5 ? 1.3 : 1));
  }

  reps += 1;
  ease = Math.max(1.3, ease + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)));

  const nextReviewAt = now + interval * 24 * 60 * 60 * 1000;
  return { reps, interval, ease: Number(ease.toFixed(2)), nextReviewAt, lastReviewedAt: now };
}

export function isDueForSRS(vocabItem, srsMap) {
  const rec = srsMap[vocabItem.id];
  if (!rec) return vocabItem.status !== 'mastered';
  return (rec.nextReviewAt || 0) <= Date.now();
}

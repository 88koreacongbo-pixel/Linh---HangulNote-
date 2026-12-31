// HangulNote — Resilient Gemini AI Client (Auto Model Fallback + Retry + Safe JSON) + Smart Offline Fallback

import { store } from './store.js';
import { analyzePhonetics, extractKoreanRoot } from './phonetics.js';
import { HANJA_DB } from './data.js';

const MODEL_FALLBACK_CHAIN = [
  'gemini-2.5-flash',
  'gemini-2.5-flash-lite',
  'gemini-2.0-flash',
  'gemini-2.0-flash-lite',
  'gemini-1.5-flash'
];

export function hasGeminiKey() {
  return Boolean(store.state.settings.geminiApiKey && store.state.settings.geminiApiKey.replace(/\s+/g, '').length > 10);
}

function extractJsonFromText(text) {
  const cleaned = (text || '').replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/```$/i, '').trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    const start = cleaned.indexOf('{');
    const end = cleaned.lastIndexOf('}');
    if (start >= 0 && end > start) {
      return JSON.parse(cleaned.slice(start, end + 1));
    }
    throw new Error('AI trả về định dạng chưa chuẩn JSON.');
  }
}

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function callGemini(prompt, systemInstruction = '', expectJson = false) {
  const apiKey = (store.state.settings.geminiApiKey || '').replace(/\s+/g, '');
  if (!apiKey) throw new Error('Chưa nhập Gemini API Key! Bấm ⚙️ Cài đặt góc trên phải để dán API Key miễn phí từ aistudio.google.com.');

  const preferred = store.state.settings.geminiModel || 'gemini-2.5-flash';
  const modelsToTry = [preferred, ...MODEL_FALLBACK_CHAIN.filter((m) => m !== preferred)];
  let lastError = null;

  for (const model of modelsToTry) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const buildBody = (useJsonMime) => {
      const b = {
        contents: [{ role: 'user', parts: [{ text: expectJson && !useJsonMime ? `${prompt}\n\nCHỈ TRẢ VỀ JSON HỢP LỆ, KHÔNG THÊM CHỮ NGOÀI JSON.` : prompt }] }],
        generationConfig: {
          temperature: 0.4,
          ...(useJsonMime ? { responseMimeType: 'application/json' } : {})
        }
      };
      if (systemInstruction) {
        b.systemInstruction = { parts: [{ text: systemInstruction }] };
      }
      return b;
    };

    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const useMime = expectJson && attempt === 0;
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(buildBody(useMime))
        });

        if (res.status === 400 || res.status === 403) {
          const errText = await res.text();
          if (errText.toLowerCase().includes('api key') || errText.toLowerCase().includes('api_key_invalid')) {
            throw new Error('Gemini API Key không hợp lệ hoặc đã bị thu hồi. Hãy tạo Key mới miễn phí tại aistudio.google.com/apikey.');
          }
          if (expectJson && attempt === 0) {
            continue; // Retry same model without responseMimeType
          }
          lastError = new Error(`Model ${model} từ chối yêu cầu (${res.status}).`);
          break;
        }

        if (res.status === 404) {
          lastError = new Error(`Model ${model} không khả dụng (404).`);
          break;
        }

        if (res.status === 429 || res.status === 503) {
          lastError = new Error(`Gemini đang quá tải hoặc chạm giới hạn miễn phí (${res.status}).`);
          if (attempt === 0) {
            await sleep(1200);
            continue;
          }
          break;
        }

        if (!res.ok) {
          const errText = await res.text();
          lastError = new Error(`Gemini API lỗi (${res.status}): ${errText.slice(0, 120)}`);
          break;
        }

        const data = await res.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
        if (!text) {
          lastError = new Error('Gemini trả về phản hồi rỗng.');
          break;
        }
        return expectJson ? extractJsonFromText(text) : text;
      } catch (err) {
        lastError = err;
        if (err.message.includes('API Key không hợp lệ')) throw err;
        if (attempt === 0) await sleep(700);
      }
    }
  }

  throw lastError || new Error('Không thể kết nối Gemini API lúc này. Kiểm tra lại mạng và API Key trong Cài đặt.');
}

// Generate a deep 8-15 question Mastery Drill for a specific video timestamp/segment
export async function generateVideoSegmentDrillAI(lectureTitle, timestamp, segmentTopic, count = 10) {
  if (hasGeminiKey()) {
    const json = await callGemini(
      `Người học đang xem bài giảng "${lectureTitle}"${timestamp ? ` ở đoạn ${timestamp}` : ''} về nội dung: "${segmentTopic}".
Hãy tạo ${count} câu bài tập ôn tập chuyên sâu, đa dạng (trắc nghiệm chọn đáp án, chọn câu đúng/sai (O/X), điền tiểu từ/chia đuôi, biến âm, dịch nhanh) để học viên luyện ĐẾN LÚC THÀNH THẠO phần này.
Trả về JSON:
{
  "segmentTitle": "Tiêu đề ngắn gọn cho bộ luyện tập",
  "questions": [
    {"q": "Câu hỏi rõ ràng", "options": ["A", "B", "C", "D"], "answer": 0, "explain": "Giải thích chi tiết bằng tiếng Việt"}
  ]
}`,
      'Bạn là gia sư tiếng Hàn tạo bài tập khoan sâu (mastery drill) bám sát đúng đoạn bài giảng, không lặp câu.',
      true
    );
    if (Array.isArray(json?.questions) && json.questions.length) {
      return { source: 'gemini', segmentTitle: json.segmentTitle || segmentTopic, questions: json.questions };
    }
  }

  // Rich offline mastery bank tailored by topic keywords
  const topicLower = (segmentTopic + ' ' + lectureTitle).toLowerCase();
  const bank = [];

  if (topicLower.includes('nguyên âm') || topicLower.includes('phụ âm') || topicLower.includes('hangeul')) {
    bank.push(
      { q: 'Nguyên âm nào đọc tròn môi là "ô"?', options: ['ㅓ', 'ㅗ', 'ㅜ', 'ㅡ'], answer: 1, explain: 'ㅗ = ô (tròn môi), ㅓ = ơ (mở dọc).' },
      { q: 'Nguyên âm ghép ㅘ được tạo từ cặp nào?', options: ['ㅗ + ㅏ', 'ㅜ + ㅓ', 'ㅗ + ㅣ', 'ㅡ + ㅣ'], answer: 0, explain: 'ㅗ + ㅏ = ㅘ (oa).' },
      { q: 'Nguyên âm ghép ㅝ đọc là gì?', options: ['oa', 'uơ', 'uê', 'ưi'], answer: 1, explain: 'ㅜ + ㅓ = ㅝ (uơ).' },
      { q: 'Nguyên âm ㅢ được ghép từ:', options: ['ㅡ + ㅣ', 'ㅗ + ㅣ', 'ㅜ + ㅣ', 'ㅏ + ㅣ'], answer: 0, explain: 'ㅡ + ㅣ = ㅢ (ưi).' },
      { q: 'Nhóm phụ âm BẬT HƠI gồm những chữ nào?', options: ['ㄱ ㄷ ㅂ ㅈ', 'ㄲ ㄸ ㅃ ㅉ', 'ㅋ ㅌ ㅍ ㅊ', 'ㄴ ㄹ ㅁ ㅇ'], answer: 2, explain: 'ㅋ, ㅌ, ㅍ, ㅊ là phụ âm bật hơi.' },
      { q: 'Nhóm phụ âm CĂNG gồm những chữ nào?', options: ['ㄲ ㄸ ㅃ ㅆ ㅉ', 'ㅋ ㅌ ㅍ ㅊ', 'ㄱ ㄴ ㄷ ㄹ', 'ㅁ ㅂ ㅅ ㅇ'], answer: 0, explain: '5 phụ âm căng: ㄲ, ㄸ, ㅃ, ㅆ, ㅉ.' },
      { q: 'Phụ âm cuối (받침) trong tiếng Hàn quy về mấy âm đại diện?', options: ['5 âm', '7 âm (ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅇ)', '9 âm', '14 âm'], answer: 1, explain: 'Chỉ có 7 âm đại diện ở vị trí patchim.' },
      { q: 'Chữ "꽃" (hoa) khi đứng một mình đọc theo âm cuối đại diện nào?', options: ['ㄱ', 'ㄷ ([꼳])', 'ㅂ', 'ㅇ'], answer: 1, explain: 'ㅊ ở cuối quy về ㄷ → [꼳].' },
      { q: 'Chữ "부엌" (nhà bếp) đọc là:', options: ['[부억]', '[부엍]', '[부업]', '[부얼]'], answer: 0, explain: 'ㅋ ở cuối quy về ㄱ → [부억].' },
      { q: 'Chữ "앞" (phía trước) đọc là:', options: ['[악]', '[앋]', '[압]', '[암]'], answer: 2, explain: 'ㅍ ở cuối quy về ㅂ → [압].' }
    );
  } else if (topicLower.includes('phát âm') || topicLower.includes('biến âm')) {
    bank.push(
      { q: 'Nối âm: "한국어" đọc là gì?', options: ['[한국어]', '[한구거]', '[한궁어]', '[한구어]'], answer: 1, explain: 'ㄱ nối sang 어 → [한구거].' },
      { q: 'Mũi hoá: "한국말" đọc là gì?', options: ['[한국말]', '[한구말]', '[한궁말]', '[한군말]'], answer: 2, explain: 'ㄱ + ㅁ → ㅇ + ㅁ → [한궁말].' },
      { q: 'Vòm hoá: "같이" đọc là gì?', options: ['[가티]', '[가치]', '[가지]', '[가시]'], answer: 1, explain: 'ㅌ + 이 → 치 → [가치].' },
      { q: 'Căng hoá: "학교" đọc là gì?', options: ['[학교]', '[학꾜]', '[항교]', '[하꾜]'], answer: 1, explain: 'ㄱ + ㄱ → [학꾜].' },
      { q: 'Căng hoá: "식당" đọc là gì?', options: ['[식당]', '[식땅]', '[싱당]', '[시땅]'], answer: 1, explain: 'ㄱ + ㄷ → [식땅].' },
      { q: 'Bật hơi hoá: "좋다" đọc là gì?', options: ['[조다]', '[조타]', '[종다]', '[좋타]'], answer: 1, explain: 'ㅎ + ㄷ → ㅌ → [조타].' },
      { q: 'Lỏng hoá: "연락" đọc là gì?', options: ['[연락]', '[연낙]', '[열락]', '[여락]'], answer: 2, explain: 'ㄴ + ㄹ → ㄹ + ㄹ → [열락].' },
      { q: 'Mũi hoá: "국물" đọc là gì?', options: ['[국물]', '[궁물]', '[구물]', '[군물]'], answer: 1, explain: 'ㄱ + ㅁ → ㅇ + ㅁ → [궁물].' },
      { q: 'Mũi hoá: "작년" đọc là gì?', options: ['[작년]', '[장년]', '[잔년]', '[자년]'], answer: 1, explain: 'ㄱ + ㄴ → ㅇ + ㄴ → [장년].' },
      { q: 'Thêm âm ㄴ + Lỏng hoá: "서울역" đọc là gì?', options: ['[서울역]', '[서울억]', '[서울력]', '[서우력]'], answer: 2, explain: '서울역 → [서울력].' }
    );
  } else if (topicLower.includes('nhà hàng') || topicLower.includes('cửa hàng') || topicLower.includes('số đếm') || topicLower.includes('đơn vị')) {
    bank.push(
      { q: 'Đơn vị đếm ly cà phê / cốc nước là:', options: ['명', '권', '잔', '병'], answer: 2, explain: '잔 = ly/cốc (커피 한 잔).' },
      { q: 'Đơn vị đếm chai nước / chai bia là:', options: ['병', '잔', '개', '마리'], answer: 0, explain: '병 = chai (물 두 병).' },
      { q: 'Đơn vị đếm bát cơm / tô canh là:', options: ['그릇', '권', '대', '장'], answer: 0, explain: '그릇 = bát/tô (비빔밥 한 그릇).' },
      { q: 'Cách nói "1 quả táo" chuẩn là:', options: ['사과 하나 개', '사과 한 개', '사과 일 개', '사과 한 명'], answer: 1, explain: '하나 rút gọn thành 한 trước đơn vị đếm.' },
      { q: 'Cách nói "2 ly cà phê" chuẩn là:', options: ['커피 둘 잔', '커피 두 잔', '커피 이 잔', '커피 두 개'], answer: 1, explain: '둘 → 두 + 잔 = 커피 두 잔.' },
      { q: 'Cách nói "3 người" chuẩn là:', options: ['셋 명', '세 명', '삼 명', '세 개'], answer: 1, explain: '셋 → 세 + 명 = 세 명.' },
      { q: 'Cách nói "4 quyển sách" chuẩn là:', options: ['넷 권', '네 권', '사 권', '네 개'], answer: 1, explain: '넷 → 네 + 권 = 네 권.' },
      { q: 'Hỏi giá tiền "Cái này bao nhiêu tiền?" nói là:', options: ['이거 어디예요?', '이거 얼마예요?', '이거 누구예요?', '이거 뭐예요?'], answer: 1, explain: '얼마예요? = Bao nhiêu tiền?' },
      { q: 'Yêu cầu lịch sự "Cho tôi một phần Bulgogi":', options: ['불고기 일인분 주세요.', '불고기 일인분 있어요.', '불고기 일인분 가요.', '불고기 일인분 해요.'], answer: 0, explain: 'N + 주세요 = Hãy cho tôi N.' },
      { q: 'Đơn vị đếm tờ giấy / vé xem phim là:', options: ['장', '대', '켤레', '벌'], answer: 0, explain: '표 두 장 = 2 tấm vé.' }
    );
  } else if (topicLower.includes('ngày') || topicLower.includes('thứ') || topicLower.includes('tương lai')) {
    bank.push(
      { q: 'Thứ Hai trong tiếng Hàn là:', options: ['월요일', '화요일', '수요일', '목요일'], answer: 0, explain: '월요일 = Thứ Hai.' },
      { q: 'Thứ Năm trong tiếng Hàn là:', options: ['화요일', '수요일', '목요일', '금요일'], answer: 2, explain: '목요일 = Thứ Năm.' },
      { q: 'Thứ Bảy trong tiếng Hàn là:', options: ['금요일', '토요일', '일요일', '월요일'], answer: 1, explain: '토요일 = Thứ Bảy.' },
      { q: 'Tháng 6 đọc đặc biệt là:', options: ['육월', '유월', '육얼', '오월'], answer: 1, explain: '6월 = 유월 (bỏ ㄱ).' },
      { q: 'Tháng 10 đọc đặc biệt là:', options: ['십월', '시월', '십얼', '구월'], answer: 1, explain: '10월 = 시월 (bỏ ㅂ).' },
      { q: 'Thì tương lai -(으)ㄹ 거예요 của "가다" là:', options: ['갈 거예요', '가을 거예요', '갔어요', '가요'], answer: 0, explain: '가다 không patchim + ㄹ 거예요 → 갈 거예요.' },
      { q: 'Thì tương lai của "먹다" là:', options: ['먹ㄹ 거예요', '먹을 거예요', '먹어요', '먹었어요'], answer: 1, explain: '먹다 có patchim + 을 거예요 → 먹을 거예요.' },
      { q: 'Thì tương lai của "만들다" (patchim ㄹ) là:', options: ['만들을 거예요', '만들 거예요', '만드을 거예요', '만들었어요'], answer: 1, explain: 'Patchim ㄹ chỉ cộng 거예요 → 만들 거예요.' },
      { q: 'Điền tiểu từ thời gian: "토요일___ 친구를 만날 거예요."', options: ['에', '에서', '을', '이'], answer: 0, explain: 'Mốc thời gian (thứ/ngày/giờ) đi với tiểu từ 에.' },
      { q: 'Từ nào KHÔNG gắn tiểu từ 에?', options: ['오늘 (hôm nay)', '토요일 (thứ Bảy)', '오전 9시 (9h sáng)', '5월 5일 (ngày 5/5)'], answer: 0, explain: '어제, 오늘, 내일, 모레 KHÔNG dùng tiểu từ 에!' }
    );
  } else {
    // General core Seoul K1 grammar/vocab mastery bank
    bank.push(
      { q: 'Điền đúng: "저는 베트남 사람___." (Lịch sự)', options: ['이에요', '예요', '은', '가'], answer: 0, explain: '사람 có patchim ㅁ → 이에요.' },
      { q: 'Điền đúng: "제 친구는 의사___." (Lịch sự)', options: ['이에요', '예요', '입니다', '입니까'], answer: 1, explain: '의사 không patchim → 예요.' },
      { q: 'Phủ định đúng của "학생이에요" là:', options: ['학생 아니에요', '학생이 아니에요', '학생가 아니에요', '학생은 아니에요'], answer: 1, explain: 'N + 이/가 아니에요.' },
      { q: 'Điền đúng: "누가 왔어요? — 민수 씨___ 왔어요."', options: ['은', '는', '이', '가'], answer: 3, explain: 'Nhấn mạnh chủ ngữ trả lời "Ai?" → 가.' },
      { q: 'Điền đúng: "사과___ 싸요. 포도___ 비싸요." (Đối chiếu)', options: ['가 / 가', '는 / 는', '이 / 가', '을 / 를'], answer: 1, explain: 'So sánh đối chiếu 2 vế dùng 은/는.' },
      { q: 'Điền đúng: "지금 도서관___ 있어요." (Vị trí tĩnh)', options: ['에', '에서', '을', '으로'], answer: 0, explain: 'Địa điểm tĩnh + 에 + 있다.' },
      { q: 'Điền đúng: "도서관___ 한국어를 공부해요." (Hành động)', options: ['에', '에서', '이', '은'], answer: 1, explain: 'Hành động diễn ra tại địa điểm dùng 에서.' },
      { q: 'Chia đuôi -아/어요 của "보다" (xem):', options: ['보아요', '봐요', '보어요', '뵈요'], answer: 1, explain: '보 + 아요 rút gọn → 봐요.' },
      { q: 'Chia đuôi -아/어요 của "마시다" (uống):', options: ['마시아요', '마셔요', '마사요', '마시어요'], answer: 1, explain: '마시 + 어요 rút gọn → 마셔요.' },
      { q: 'Điền tiểu từ tân ngữ: "카페에서 커피___ 마셔요."', options: ['을', '를', '이', '가'], answer: 1, explain: '커피 không patchim → 를.' }
    );
  }

  const shuffled = [...bank].sort(() => Math.random() - 0.5).slice(0, Math.min(count, bank.length));
  return {
    source: 'offline',
    segmentTitle: `${segmentTopic}${timestamp ? ` (${timestamp})` : ''}`,
    questions: shuffled
  };
}

// Generate a complete 3-page GoodNotes-style Korean TOPIK Reading Lesson
export async function generateTopikReadingLessonAI(levelLabel = 'TOPIK I (Cấp 1–2)', topic = 'Đời sống hằng ngày') {
  if (!hasGeminiKey()) {
    throw new Error('Hãy dán Gemini API Key (miễn phí tại aistudio.google.com) vào ⚙️ Cài đặt để AI tự tạo bài đọc TOPIK mới!');
  }
  return await callGemini(
    `Tạo 1 bài luyện đọc tiếng Hàn chuẩn ${levelLabel} về chủ đề "${topic}" theo cấu trúc 3 trang (Trang 1: Đoạn văn 4–6 câu tự nhiên; Trang 2: 4 câu hỏi đọc hiểu A/B/C/D bằng tiếng Hàn; Trang 3: Từ vựng trọng tâm & bản dịch tiếng Việt).
Trả về JSON:
{
  "title": "Tiêu đề bài đọc (Việt + Hàn)",
  "level": "${levelLabel}",
  "lines": [{"kr": "câu 1 tiếng Hàn", "vi": "dịch câu 1 tiếng Việt"}],
  "questions": [
    {"q": "Câu hỏi tiếng Hàn", "qVi": "dịch câu hỏi", "options": ["A", "B", "C", "D"], "answer": 0, "explain": "giải thích tiếng Việt"}
  ],
  "keyVocab": [{"kr": "từ mới", "vi": "nghĩa tiếng Việt"}]
}`,
    'Bạn là giáo viên luyện thi TOPIK tạo bài đọc chuẩn trình độ cho người Việt.',
    true
  );
}

export async function testGeminiConnection() {
  const reply = await callGemini('Chỉ trả lời đúng 1 dòng ngắn: "Kết nối Gemini HangulNote thành công!"', '', false);
  return reply.trim();
}

// 1. Dictionary & Hanja-Viet Auto-fill
export async function lookupAndEnrichWord(rawWord) {
  const { clean, root, suffix } = extractKoreanRoot(rawWord);
  const query = clean || rawWord.trim();
  const phoneticInfo = analyzePhonetics(query);

  const localHit = store.state.vocab.find((v) => v.korean === query || v.korean === root);
  const localHanja = Array.from(root || query)
    .filter((ch) => HANJA_DB[ch])
    .map((ch) => ({ char: ch, ...HANJA_DB[ch] }));

  if (localHit) {
    return {
      source: 'local',
      korean: localHit.korean,
      root,
      suffix,
      phonetic: phoneticInfo.phonetic,
      rulesApplied: phoneticInfo.rulesApplied,
      meaning: localHit.meaning,
      partOfSpeech: localHit.partOfSpeech,
      hanja: localHit.hanja?.length ? localHit.hanja : localHanja,
      examples: localHit.examples || [],
      tip: localHit.tip || '',
      imageUrl: localHit.imageUrl || ''
    };
  }

  if (hasGeminiKey()) {
    try {
      const json = await callGemini(
        `Phân tích từ tiếng Hàn "${query}" (gốc gợi ý: "${root}") cho người Việt học tiếng Hàn.
Trả về JSON:
{
  "korean": "dạng từ điển chuẩn",
  "meaning": "nghĩa tiếng Việt ngắn gọn, dễ hiểu",
  "partOfSpeech": "Danh từ / Động từ / Tính từ / Phó từ / Biểu hiện",
  "hanja": [{"char":"학","hanja":"學","hanViet":"Học","meaning":"học tập","related":["학생","학교"]}],
  "examples": [{"kr":"câu ví dụ tiếng Hàn tự nhiên","vi":"dịch tiếng Việt"}],
  "tip": "mẹo nhớ hoặc lưu ý ngữ cảnh ngắn gọn"
}`,
        'Bạn là từ điển Hàn-Việt chuyên sâu cho ứng dụng HangulNote. Nếu từ không phải gốc Hán thì để hanja là [].',
        true
      );
      return {
        source: 'gemini',
        korean: json.korean || root || query,
        root: json.korean || root || query,
        suffix,
        phonetic: phoneticInfo.phonetic,
        rulesApplied: phoneticInfo.rulesApplied,
        meaning: json.meaning || 'Chưa rõ nghĩa',
        partOfSpeech: json.partOfSpeech || 'Từ vựng',
        hanja: Array.isArray(json.hanja) && json.hanja.length ? json.hanja : localHanja,
        examples: Array.isArray(json.examples) ? json.examples : [],
        tip: json.tip || ''
      };
    } catch (e) {
      console.warn('Gemini lookup fallback:', e);
    }
  }

  return {
    source: 'offline',
    korean: root || query,
    root: root || query,
    suffix,
    phonetic: phoneticInfo.phonetic,
    rulesApplied: phoneticInfo.rulesApplied,
    meaning: localHanja.length
      ? `Gốc Hán-Việt: ${localHanja.map((h) => `${h.char}(${h.hanViet})`).join(' + ')} — bấm Naver/Papago hoặc gắn Gemini API key để tự động điền đầy đủ.`
      : 'Từ chưa có trong kho offline — bấm Naver Dict / Papago bên dưới hoặc thêm Gemini API key trong Cài đặt để AI tự điền.',
    partOfSpeech: suffix ? 'Từ đã chia đuôi' : 'Từ vựng',
    hanja: localHanja,
    examples: [{ kr: `${query}를/을 공부하고 있어요.`, vi: `Tôi đang học từ "${query}".` }],
    tip: suffix ? `Đã tự động tách đuôi "${suffix}" → gốc "${root}".` : 'Bấm Lưu vào kho SRS để ôn tập lặp lại ngắt quãng.'
  };
}

// 2. Research all Grammar usages & Social Media (TikTok / FB / YouTube) tips via Gemini
export async function researchGrammarSocialTips(grammarTitle) {
  if (hasGeminiKey()) {
    try {
      return await callGemini(
        `Hãy tổng hợp TẤT CẢ các cách dùng, mẹo nhớ viral dễ hiểu hay được các thầy cô tiếng Hàn chia sẻ trên TikTok, Facebook, YouTube và ví dụ phân biệt rõ ràng cho ngữ pháp: "${grammarTitle}".
Trả về JSON:
{
  "coreRule": "1 câu quy tắc vàng ngắn gọn nhất để phân biệt",
  "usages": [{"case": "Trường hợp áp dụng", "kr": "ví dụ tiếng Hàn", "vi": "dịch tiếng Việt", "note": "giải thích sắc thái"}],
  "socialTips": ["mẹo nhớ nhanh kiểu TikTok/Facebook 1", "mẹo nhớ nhanh 2", "mẹo nhớ nhanh 3"]
}`,
        'Bạn là chuyên gia sư phạm tiếng Hàn cho người Việt, tổng hợp kiến thức thực chiến, dễ nhớ, có ví dụ đối chiếu rõ ràng.',
        true
      );
    } catch (e) {
      console.warn('Grammar research fallback:', e);
    }
  }

  return {
    source: 'offline',
    coreRule: 'Gắn Gemini API Key trong Cài đặt (⚙️) để AI tự tổng hợp thêm mọi trường hợp đặc biệt và mẹo viral mới nhất cho cấu trúc này!',
    usages: [
      { case: 'Mẹo thực chiến', kr: 'Hãy dùng các nút tìm nhanh TikTok / YouTube / Facebook bên dưới', vi: 'Xem ngay video giáo viên bản xứ & cộng đồng tiếng Hàn giải thích trực quan.', note: 'Kết hợp nghe khẩu hình và ví dụ đời thực.' }
    ],
    socialTips: [
      'Luôn học ngữ pháp theo CẶP ví dụ đối lập thay vì học thuộc lòng định nghĩa.',
      'Đọc to ví dụ kèm biến âm 3 lần rồi tự thay chủ ngữ thành tên của mình.'
    ]
  };
}

// 3. Grade Sentence (Đặt câu / Tự viết lại câu)
export async function gradeSentenceAI(targetWord, userSentence) {
  if (hasGeminiKey()) {
    try {
      return await callGemini(
        `Người học Việt Nam đang tập đặt câu với mục tiêu "${targetWord.korean}" (${targetWord.meaning}).
Câu người học viết: "${userSentence}"
Trả về JSON:
{
  "score": 0-100,
  "criteria": {"grammar": 0-100, "context": 0-100, "naturalness": 0-100},
  "grammar_fixes": [{"issue": "chỗ sai", "fix": "sửa lại", "reason": "giải thích tiếng Việt"}],
  "minimal_fix": "câu sửa tối thiểu cho đúng ngữ pháp",
  "natural_version": "câu người Hàn nói tự nhiên nhất",
  "natural_vi": "dịch nghĩa tiếng Việt của câu tự nhiên",
  "used_target_words": ["${targetWord.korean}"],
  "error_category": "Ngữ pháp" | "Từ vựng" | "띄어쓰기" | "Độ lịch sự" | "Không có lỗi",
  "comment": "nhận xét khích lệ ngắn gọn bằng tiếng Việt"
}`,
        'Bạn là giáo viên tiếng Hàn bản xứ dạy người Việt. Chấm kỹ tiểu từ, chia đuôi, 띄어쓰기 và độ tự nhiên.',
        true
      );
    } catch (e) {
      console.warn('Gemini sentence grading fallback:', e);
    }
  }

  const trimmed = userSentence.trim();
  const rootNoDa = (targetWord.korean || '').replace(/다$/, '');
  const usedTarget = !rootNoDa || trimmed.includes(targetWord.korean) || (rootNoDa.length >= 1 && trimmed.includes(rootNoDa));
  const hasEnding = /(요|습니다|ㅂ니다|다|네요|어요|아요|해요|까요)[.!?]?$/.test(trimmed);
  const hasSpaces = trimmed.includes(' ');
  const fixes = [];

  if (!usedTarget) {
    fixes.push({
      issue: `Chưa dùng từ mục tiêu "${targetWord.korean}"`,
      fix: `Hãy đưa "${targetWord.korean}" vào trong câu`,
      reason: 'Bài tập yêu cầu vận dụng đúng từ vựng mục tiêu.'
    });
  }
  if (!hasEnding) {
    fixes.push({
      issue: 'Thiếu đuôi kết thúc câu chuẩn (-아/어요 hoặc -습니다)',
      fix: trimmed + '요.',
      reason: 'Câu tiếng Hàn hoàn chỉnh nên kết thúc bằng đuôi lịch sự -아/어요 hoặc trang trọng -습니다.'
    });
  }
  if (trimmed.length > 8 && !hasSpaces) {
    fixes.push({
      issue: 'Lỗi khoảng trắng (띄어쓰기)',
      fix: 'Tách khoảng trắng giữa chủ ngữ, tân ngữ và động từ',
      reason: 'Trong tiếng Hàn cần cách giữa các từ độc lập để đúng chuẩn TOPIK.'
    });
  }

  const score = Math.max(40, Math.min(96, (usedTarget ? 45 : 15) + (hasEnding ? 30 : 10) + (hasSpaces ? 18 : 8)));
  const naturalExample = targetWord.examples?.[0]?.kr || `오늘 ${targetWord.korean}에 대해 배웠어요.`;
  const naturalVi = targetWord.examples?.[0]?.vi || `Hôm nay tôi đã học về "${targetWord.meaning}".`;

  return {
    source: 'offline',
    score,
    criteria: {
      grammar: hasEnding ? 85 : 55,
      context: usedTarget ? 90 : 40,
      naturalness: hasSpaces && usedTarget ? 82 : 60
    },
    grammar_fixes: fixes,
    minimal_fix: hasEnding ? trimmed : `${trimmed}요.`,
    natural_version: naturalExample,
    natural_vi: naturalVi,
    used_target_words: usedTarget ? [targetWord.korean] : [],
    error_category: !usedTarget ? 'Từ vựng' : !hasEnding ? 'Ngữ pháp' : !hasSpaces ? '띄어쓰기' : 'Không có lỗi',
    comment: fixes.length === 0
      ? 'Câu rõ ràng, đúng cấu trúc lịch sự!'
      : 'Bạn đã đặt câu rất tốt! Hãy xem các góp ý bên dưới để câu tự nhiên hơn.'
  };
}

// 4. Generate extra TOPIK question with Gemini
export async function generateTopikQuestionAI(level = 'topik1') {
  if (!hasGeminiKey()) {
    throw new Error('Hãy gắn Gemini API Key trong Cài đặt (⚙️) để AI tự sinh thêm câu hỏi TOPIK mới không giới hạn!');
  }
  const lvLabel = level === 'topik1' ? 'TOPIK I (Cấp 1-2)' : 'TOPIK II (Cấp 3-5)';
  return await callGemini(
    `Tạo 1 câu hỏi thi thử ${lvLabel} hoàn toàn mới theo đúng chuẩn đề thi thật của NIIED Hàn Quốc (chọn ngẫu nhiên dạng Ngữ pháp / Từ vựng / Đọc hiểu đoạn ngắn).
Trả về JSON:
{
  "skill": "Đọc (AI sinh mới)",
  "prompt": "Nội dung câu hỏi tiếng Hàn rõ ràng",
  "options": ["Đáp án 1", "Đáp án 2", "Đáp án 3", "Đáp án 4"],
  "answer": 0,
  "explain": "Giải thích chi tiết bằng tiếng Việt vì sao đúng và các đáp án khác sai"
}`,
    'Bạn là chuyên gia ra đề thi thử TOPIK chuẩn NIIED.',
    true
  );
}

// 5. Role-play Conversation Reply + Final Evaluation
export async function roleplayReplyAI(scenario, history, userMsg) {
  if (hasGeminiKey()) {
    try {
      const transcript = history.map((m) => `${m.role === 'ai' ? scenario.aiRole : 'Học viên'}: ${m.kr}`).join('\n');
      return await callGemini(
        `Bối cảnh: ${scenario.title} — ${scenario.setting}
Vai của bạn: ${scenario.aiRole}.
Các từ mục tiêu học viên cần dùng: ${scenario.targetWords.join(', ')}.
Lịch sử hội thoại:
${transcript}
Học viên vừa nói: "${userMsg}"

Trả về JSON:
{
  "ai_kr": "câu trả lời tiếp theo tự nhiên bằng tiếng Hàn (1-2 câu ngắn)",
  "ai_vi": "dịch tiếng Việt câu trả lời của bạn",
  "quick_tip": "nhận xét ngắn (1 câu) chỉnh câu của học viên nếu còn dịch Việt->Hàn",
  "natural_rewrite": "cách nói tự nhiên hơn cho câu học viên vừa nói"
}`,
        'Bạn là đối tác nhập vai người Hàn thân thiện, nói tự nhiên và sửa lỗi tinh tế cho người Việt.',
        true
      );
    } catch (e) {
      console.warn('Gemini roleplay fallback:', e);
    }
  }

  const turnIndex = history.filter((m) => m.role === 'user').length;
  const script = scenario.fallbackReplies || [
    { kr: '네, 알겠습니다! 혹시 더 필요하신 게 있으세요?', vi: 'Vâng, tôi hiểu rồi! Bạn có cần thêm gì nữa không?' }
  ];
  const pick = script[Math.min(turnIndex, script.length - 1)];
  const hasPolite = /(요|습니다|ㅂ니다|세요)[.!?]?$/.test(userMsg.trim());

  return {
    source: 'offline',
    ai_kr: pick.kr,
    ai_vi: pick.vi,
    quick_tip: hasPolite
      ? 'Đuôi câu lịch sự rất ổn! Hãy thử lồng thêm các từ mục tiêu còn lại nhé.'
      : 'Lưu ý dùng đuôi lịch sự (-아/어요 hoặc -습니다) trong tình huống này nhé.',
    natural_rewrite: hasPolite ? userMsg : `${userMsg.trim()}요.`
  };
}

export async function evaluateRoleplayAI(scenario, history) {
  const userUtterances = history.filter((m) => m.role === 'user').map((m) => m.kr);
  const fullUserText = userUtterances.join(' ');
  const used = scenario.targetWords.filter((w) => {
    const stem = w.replace(/다$/, '');
    return fullUserText.includes(w) || (stem.length >= 2 && fullUserText.includes(stem));
  });

  if (hasGeminiKey()) {
    try {
      const transcript = history.map((m) => `${m.role === 'ai' ? 'AI' : 'Học viên'}: ${m.kr}`).join('\n');
      return await callGemini(
        `Đánh giá buổi Role-play "${scenario.title}".
Từ mục tiêu: ${scenario.targetWords.join(', ')}
Hội thoại:
${transcript}
Trả về JSON:
{
  "score": 0-100,
  "used_target_words": ["..."],
  "grammar_fixes": [{"issue":"câu học viên nói chưa tự nhiên","fix":"cách người Hàn nói","reason":"giải thích"}],
  "natural_version": "một câu mẫu đắt giá nhất cho tình huống này",
  "error_category": "Ngữ pháp" | "Từ vựng" | "Độ lịch sự" | "Không có lỗi",
  "summary": "tổng kết ngắn gọn điểm mạnh & cần cải thiện"
}`,
        'Bạn là giám khảo giao tiếp tiếng Hàn cho người Việt.',
        true
      );
    } catch (e) {
      console.warn('Gemini roleplay eval fallback:', e);
    }
  }

  const ratio = scenario.targetWords.length ? used.length / scenario.targetWords.length : 1;
  const score = Math.round(60 + ratio * 35);
  return {
    source: 'offline',
    score,
    used_target_words: used,
    grammar_fixes: used.length < scenario.targetWords.length
      ? [{
          issue: `Chưa dùng hết từ mục tiêu (${used.length}/${scenario.targetWords.length})`,
          fix: `Thử lồng thêm: ${scenario.targetWords.filter((w) => !used.includes(w)).join(', ')}`,
          reason: 'Vận dụng chủ động từ mới vào ngữ cảnh giúp nhớ lâu gấp 3 lần.'
        }]
      : [],
    natural_version: scenario.sampleBestLine || '아이스 아메리카노 한 잔 주세요. 여기서 마실게요.',
    error_category: used.length < scenario.targetWords.length ? 'Từ vựng' : 'Không có lỗi',
    summary: `Bạn đã hoàn thành ${userUtterances.length} lượt thoại và vận dụng ${used.length}/${scenario.targetWords.length} cụm từ mục tiêu.`
  };
}

// 6. Writing Evaluator (Instant built-in Korean grader + optional Gemini deep grading)
export async function gradeWritingAI(promptObj, text) {
  if (hasGeminiKey()) {
    try {
      const res = await callGemini(
        `Chấm bài viết đoạn văn tiếng Hàn theo đề: "${promptObj.title}" (${promptObj.level || 'Sơ-Trung cấp'}).
Yêu cầu: ${promptObj.guide || 'Viết đoạn văn tiếng Hàn đúng ngữ pháp, tự nhiên.'}
Bài viết của học viên:
"${text}"

Trả về JSON:
{
  "score": 0-100,
  "spacing_notes": "nhận xét chi tiết về lỗi khoảng trắng (띄어쓰기)",
  "ending_consistency": "nhận xét sự nhất quán đuôi câu",
  "grammar_fixes": [{"issue":"đoạn sai","fix":"sửa lại","reason":"lý do"}],
  "natural_version": "đoạn văn viết lại tự nhiên như người bản xứ",
  "error_category": "띄어쓰기" | "Ngữ pháp" | "Độ lịch sự" | "Từ vựng"
}`,
        'Bạn là giáo viên chấm viết TOPIK chuyên nghiệp cho người Việt.',
        true
      );
      return { ...res, source: 'gemini' };
    } catch (e) {
      console.warn('Gemini writing fallback:', e);
    }
  }

  const trimmed = (text || '').trim();
  const hangulChars = (trimmed.match(/[\uAC00-\uD7A3]/g) || []).length;
  const sentences = trimmed.split(/[.!?。\n]+/).map((s) => s.trim()).filter(Boolean);
  const hasFormal = sentences.some((s) => /(습니다|ㅂ니다|습니까|ㅂ니까)$/.test(s));
  const hasPolite = sentences.some((s) => /(아요|어요|해요|예요|이에요|요|세요)$/.test(s));
  const hasPlain = sentences.some((s) => /(는다|ㄴ다|다)$/.test(s) && !/(습니다|ㅂ니다)$/.test(s));
  const hasEndingAtAll = hasFormal || hasPolite || hasPlain;

  const mixedEndings = [hasFormal, hasPolite, hasPlain].filter(Boolean).length > 1;
  const tokens = trimmed.split(/\s+/).filter(Boolean);
  const longNoSpace = tokens.filter((tok) => tok.length >= 9);
  const detachedParticles = tokens.filter((tok) => /^(은|는|이|가|을|를|에|에서|도|만|부터|까지)$/.test(tok));

  const keywords = Array.isArray(promptObj?.keywords) ? promptObj.keywords : [];
  const usedKeywords = keywords.filter((kw) => {
    const stem = kw.replace(/다$/, '');
    return trimmed.includes(kw) || (stem.length >= 2 && trimmed.includes(stem));
  });
  const missingKeywords = keywords.filter((kw) => !usedKeywords.includes(kw));

  const fixes = [];
  if (hangulChars < 5) {
    fixes.push({
      issue: 'Bài viết còn ít chữ tiếng Hàn (Hangul)',
      fix: 'Hãy viết bằng chữ Hangul (bật ⌨️ Phím Hàn nếu cần)',
      reason: 'Cần tối thiểu 1–2 câu tiếng Hàn hoàn chỉnh để chấm ngữ pháp và khoảng trắng.'
    });
  }
  if (!hasEndingAtAll && hangulChars >= 5) {
    fixes.push({
      issue: 'Thiếu đuôi kết thúc câu chuẩn (-아/어요 hoặc -습니다)',
      fix: 'Kết thúc câu bằng -아요/어요 (lịch sự) hoặc -습니다/ㅂ니다 (trang trọng)',
      reason: 'Trong tiếng Hàn, động từ/tính từ đứng cuối câu cần chia đuôi hoàn chỉnh.'
    });
  }
  if (mixedEndings) {
    fixes.push({
      issue: 'Lẫn lộn đuôi câu (-습니다 và -아/어요 hoặc -는다/다)',
      fix: 'Chọn thống nhất 1 phong cách duy nhất cho toàn bộ đoạn văn',
      reason: 'Trong bài viết tiếng Hàn (đặc biệt TOPIK), cần nhất quán 1 dạng đuôi câu từ đầu đến cuối.'
    });
  }
  if (detachedParticles.length > 0) {
    fixes.push({
      issue: `Tiểu từ bị viết tách khỏi danh từ: "${detachedParticles.join(', ')}"`,
      fix: 'Viết dính tiểu từ ngay sau danh từ (VD: "저는", "학교에", "밥을")',
      reason: 'Quy tắc 띄어쓰기: tiểu từ (조사) luôn viết LIỀN với danh từ đứng trước, không có dấu cách.'
    });
  }
  if (longNoSpace.length > 0) {
    fixes.push({
      issue: `Cụm viết liền quá dài: "${longNoSpace[0]}"`,
      fix: 'Tách khoảng trắng giữa chủ ngữ, tân ngữ và động từ',
      reason: 'Tiểu từ viết dính vào danh từ, nhưng giữa các từ độc lập phải có dấu cách.'
    });
  }
  if (keywords.length > 0 && usedKeywords.length === 0) {
    fixes.push({
      issue: `Chưa dùng từ khoá gợi ý của đề (${keywords.slice(0, 3).join(', ')})`,
      fix: `Thử lồng ghép thêm: ${missingKeywords.slice(0, 3).join(', ')}`,
      reason: 'Dùng đúng từ vựng mục tiêu giúp bài viết bám sát chủ đề và ghi nhớ sâu hơn.'
    });
  }

  let score = 92;
  score -= fixes.length * 11;
  if (sentences.length >= 2 && hangulChars >= 20) score += 4;
  if (usedKeywords.length >= 2) score += 4;
  score = Math.max(35, Math.min(98, score));

  const spacingParts = [];
  if (detachedParticles.length) spacingParts.push(`Phát hiện tiểu từ viết rời (${detachedParticles.join(', ')}) — cần viết dính sau danh từ.`);
  if (longNoSpace.length) spacingParts.push(`Có ${longNoSpace.length} cụm dài dễ bị dính chữ (${longNoSpace.join(', ')}).`);

  return {
    source: 'builtin',
    score,
    used_keywords: usedKeywords,
    spacing_notes: spacingParts.length
      ? spacingParts.join(' ')
      : 'Khoảng trắng (띄어쓰기) nhìn chung thoáng, rõ ràng và đúng quy tắc tiểu từ.',
    ending_consistency: !hasEndingAtAll
      ? 'Chưa thấy đuôi kết thúc câu chuẩn (-아/어요 hoặc -습니다).'
      : mixedEndings
        ? 'Đang bị trộn lẫn các đuôi câu khác nhau (-습니다 / -아/어요 / -다). Cần đồng bộ lại.'
        : `Đuôi câu nhất quán tốt (${hasFormal ? 'trang trọng -습니다' : hasPolite ? 'lịch sự -아/어요' : 'văn viết -다'}) xuyên suốt ${sentences.length} câu.`,
    grammar_fixes: fixes,
    natural_version: promptObj?.sampleAnswer || trimmed,
    error_category: detachedParticles.length || longNoSpace.length ? '띄어쓰기' : mixedEndings ? 'Độ lịch sự' : fixes.length ? 'Ngữ pháp' : 'Đạt chuẩn'
  };
}

// 7. Global AI Tutor Chat (Supports full multi-turn conversation for deep follow-up questions)
export async function askTutorAI(question, contextHint = '', history = []) {
  if (hasGeminiKey()) {
    try {
      const apiKey = (store.state.settings.geminiApiKey || '').replace(/\s+/g, '');
      const preferred = store.state.settings.geminiModel || 'gemini-2.5-flash';
      const modelsToTry = [preferred, ...MODEL_FALLBACK_CHAIN.filter((m) => m !== preferred)];
      const sysText = `Bạn là Gia sư AI tiếng Hàn chuyên sâu trong ứng dụng HangulNote dành cho người Việt. Ngữ cảnh hiện tại: ${contextHint || 'Học tiếng Hàn tổng quát'}. Trả lời rõ ràng, có cấu trúc, luôn kèm [phiên âm biến âm] khi có ví dụ tiếng Hàn, giải thích sắc thái thực tế như người Hàn bản xứ, và sẵn sàng đào sâu khi học viên hỏi tiếp.`;

      const recentTurns = (history || [])
        .filter((m) => m.text && m.text !== 'Đang suy nghĩ...')
        .slice(-10)
        .map((m) => ({
          role: m.role === 'user' ? 'user' : 'model',
          parts: [{ text: m.text }]
        }));
      if (!recentTurns.length || recentTurns[recentTurns.length - 1].role !== 'user') {
        recentTurns.push({ role: 'user', parts: [{ text: question }] });
      }

      let lastErr = null;
      for (const model of modelsToTry) {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
        try {
          const res = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: sysText }] },
              contents: recentTurns,
              generationConfig: { temperature: 0.5 }
            })
          });
          if (res.status === 400 || res.status === 403) {
            const errText = await res.text();
            if (errText.toLowerCase().includes('api key') || errText.toLowerCase().includes('api_key_invalid')) {
              throw new Error('Gemini API Key không hợp lệ hoặc đã hết hạn. Bấm ⚙️ Cài đặt để kiểm tra lại Key.');
            }
            lastErr = new Error(`Model ${model} lỗi (${res.status})`);
            continue;
          }
          if (!res.ok) {
            lastErr = new Error(`Gemini lỗi (${res.status})`);
            continue;
          }
          const data = await res.json();
          const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
          if (reply) return reply;
        } catch (err) {
          lastErr = err;
          if (err.message.includes('API Key không hợp lệ')) throw err;
        }
      }
      if (lastErr) throw lastErr;
    } catch (e) {
      return `⚠️ ${e.message}`;
    }
  }

  const q = question.toLowerCase();
  if (q.includes('은/는') || q.includes('이/가')) {
    return `**Quy tắc vàng phân biệt 은/는 và 이/가:**\n• **N + 은/는** → Nhấn mạnh **vế đằng sau** (thông tin mô tả, vị ngữ, hoặc so sánh đối chiếu).\n• **N + 이/가** → Nhấn mạnh **chính chủ ngữ đằng trước** (chỉ đích danh AI / CÁI GÌ làm việc đó).\n\nVD: "누가 먹었어요?" → **제가** 먹었어요! (Nhấn mạnh CHÍNH TÔI ăn).`;
  }
  const ph = analyzePhonetics(question);
  if (/[\uAC00-\uD7A3]/.test(question)) {
    return `Phân tích câu tiếng Hàn bạn gửi:\n• **Biến âm**: [${ph.phonetic}]\n• **Quy tắc**: ${ph.rulesApplied.length ? ph.rulesApplied.map((r) => r.name).join(', ') : 'Đọc bình thường'}\n\n💡 Gắn **Gemini API Key** trong Cài đặt (⚙️) để hỏi sâu hơn về ngữ pháp, sắc thái và đặt thêm ví dụ nhé!`;
  }
  return `Mình đang ở **Chế độ Offline thông minh**. Bấm nút **"⚙️ Gắn Gemini API Key"** bên trên để mở khoá Gia sư AI hỏi đáp chuyên sâu nhiều lượt nhé!`;
}

// 8. Long-sentence Korean Voice -> Vietnamese Translation
export async function translateKoreanSentence(krText) {
  const ph = analyzePhonetics(krText);
  if (hasGeminiKey()) {
    try {
      const json = await callGemini(
        `Dịch câu tiếng Hàn sau sang tiếng Việt tự nhiên và nhận xét ngắn về ngữ pháp/kính ngữ: "${krText}"
Trả về JSON: {"vi":"bản dịch tiếng Việt tự nhiên","level":"Trang trọng / Lịch sự / Thân mật","note":"giải thích ngữ pháp/từ vựng nổi bật trong câu"}`,
        'Bạn là phiên dịch viên Hàn-Việt.',
        true
      );
      return { ...json, phonetic: ph.phonetic, rulesApplied: ph.rulesApplied, source: 'gemini' };
    } catch (e) {
      console.warn('Translate fallback:', e);
    }
  }
  return {
    vi: 'Đã nhận diện giọng nói tiếng Hàn! Bấm "Mở Papago" bên dưới hoặc gắn Gemini API Key trong Cài đặt để dịch câu dài tự động ngay trong app.',
    level: /(습니다|ㅂ니다)/.test(krText) ? 'Trang trọng (-습니다)' : /요/.test(krText) ? 'Lịch sự (-아/어요)' : 'Thân mật (반말)',
    note: ph.rulesApplied.length
      ? `Câu có ${ph.rulesApplied.length} quy tắc biến âm: ${ph.rulesApplied.map((r) => r.name).join(', ')}.`
      : 'Câu rõ ràng, không có biến âm phức tạp.',
    phonetic: ph.phonetic,
    rulesApplied: ph.rulesApplied,
    source: 'offline'
  };
}

// 9. Korean TTS & Speech Recognition + Audio Recorder helpers
export function speakKorean(text, rate = null) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'ko-KR';
  utter.rate = rate ?? (store.state.settings.ttsRate || 0.95);
  const voices = window.speechSynthesis.getVoices();
  const koVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('ko'));
  if (koVoice) utter.voice = koVoice;
  window.speechSynthesis.speak(utter);
}

// Dedicated standalone audio recorder (for "Nghe lại giọng bạn" without conflicting with Android SpeechRecognition)
export function startAudioRecorderOnly({ onAudioReady, onError, onEnd }) {
  if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
    onError?.('Thiết bị/trình duyệt này không hỗ trợ ghi âm trực tiếp.');
    onEnd?.(null);
    return null;
  }
  let mediaRecorder = null;
  let mediaStream = null;
  let chunks = [];
  let stopped = false;

  navigator.mediaDevices.getUserMedia({ audio: true })
    .then((stream) => {
      if (stopped) {
        stream.getTracks().forEach((t) => t.stop());
        onEnd?.(null);
        return;
      }
      mediaStream = stream;
      const preferred = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'];
      const mime = preferred.find((t) => MediaRecorder.isTypeSupported?.(t));
      mediaRecorder = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
      chunks = [];
      mediaRecorder.ondataavailable = (e) => { if (e.data && e.data.size > 0) chunks.push(e.data); };
      mediaRecorder.onstop = () => {
        let url = null;
        try {
          if (chunks.length) {
            const blob = new Blob(chunks, { type: mediaRecorder.mimeType || 'audio/webm' });
            url = URL.createObjectURL(blob);
            onAudioReady?.(url);
          }
        } catch {}
        mediaStream?.getTracks().forEach((t) => t.stop());
        mediaStream = null;
        onEnd?.(url);
      };
      mediaRecorder.start(250);
    })
    .catch(() => {
      onError?.('Chưa cấp quyền Micro! Bấm ổ khoá cạnh URL → Cho phép Microphone rồi thử lại.');
      onEnd?.(null);
    });

  return {
    stop: () => {
      stopped = true;
      try {
        if (mediaRecorder && mediaRecorder.state !== 'inactive') mediaRecorder.stop();
        else {
          mediaStream?.getTracks().forEach((t) => t.stop());
          onEnd?.(null);
        }
      } catch {
        onEnd?.(null);
      }
    }
  };
}

// Resilient Korean Speech Recognition (Android-safe: never locks mic with getUserMedia while recognizing)
export function startKoreanRecognition({ onInterim, onResult, onAudioReady, onError, onEnd, continuous = false }) {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '');

  let recognition = null;
  let mediaRecorder = null;
  let mediaStream = null;
  let audioChunks = [];
  let audioUrl = null;
  let stopped = false;
  let finalized = false;
  let finalTranscript = '';
  let lastInterim = '';

  const stopRecorder = () => new Promise((resolve) => {
    if (!mediaRecorder || mediaRecorder.state === 'inactive') {
      if (mediaStream) {
        mediaStream.getTracks().forEach((t) => t.stop());
        mediaStream = null;
      }
      resolve(audioUrl);
      return;
    }
    mediaRecorder.onstop = () => {
      try {
        if (audioChunks.length) {
          const mime = mediaRecorder.mimeType || 'audio/webm';
          const blob = new Blob(audioChunks, { type: mime });
          audioUrl = URL.createObjectURL(blob);
          onAudioReady?.(audioUrl);
        }
      } catch {}
      if (mediaStream) {
        mediaStream.getTracks().forEach((t) => t.stop());
        mediaStream = null;
      }
      resolve(audioUrl);
    };
    try {
      mediaRecorder.stop();
    } catch {
      resolve(audioUrl);
    }
  });

  const finishAll = async () => {
    if (finalized) return;
    finalized = true;
    const url = await stopRecorder();
    const combined = `${finalTranscript} ${lastInterim}`.replace(/\s+/g, ' ').trim();
    if (combined) {
      onResult?.(combined, url);
    }
    onEnd?.(url);
  };

  // On Desktop only, capture audio in parallel for instant playback.
  // On Android/Mobile, NEVER open getUserMedia alongside SpeechRecognition because Android locks the mic and silences SpeechRecognition!
  const startAudioCapture = async () => {
    if (isMobile || !navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') return;
    try {
      mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (stopped) {
        mediaStream.getTracks().forEach((t) => t.stop());
        mediaStream = null;
        return;
      }
      const preferredTypes = ['audio/webm;codecs=opus', 'audio/webm', 'audio/ogg'];
      const supportedType = preferredTypes.find((t) => MediaRecorder.isTypeSupported?.(t));
      mediaRecorder = supportedType ? new MediaRecorder(mediaStream, { mimeType: supportedType }) : new MediaRecorder(mediaStream);
      audioChunks = [];
      mediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) audioChunks.push(e.data);
      };
      mediaRecorder.start(250);
    } catch {
      // Ignore optional recorder failure so SpeechRecognition always succeeds
    }
  };

  if (!SpeechRecognition) {
    onError?.('Trình duyệt này (như Safari iPhone) không hỗ trợ chấm giọng tự động. Hãy dùng Chrome/Edge hoặc dùng nút 🎙️ Thu nghe lại / ô nhập giọng nói bàn phím!');
    onEnd?.(null);
    return null;
  }

  const startRec = () => {
    if (stopped || finalized) return;
    try {
      recognition = new SpeechRecognition();
      recognition.lang = 'ko-KR';
      recognition.continuous = isMobile ? false : continuous;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      recognition.onresult = (e) => {
        let interim = '';
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const t = e.results[i][0]?.transcript || '';
          if (e.results[i].isFinal) {
            finalTranscript += (finalTranscript ? ' ' : '') + t.trim();
            lastInterim = '';
          } else {
            interim += t;
          }
        }
        if (interim) lastInterim = interim.trim();
        const preview = `${finalTranscript} ${lastInterim}`.replace(/\s+/g, ' ').trim();
        if (preview) onInterim?.(preview);
      };

      recognition.onerror = (e) => {
        if (stopped && (e.error === 'aborted' || e.error === 'no-speech')) return;
        const errMap = {
          'not-allowed': 'Chưa cấp quyền Micro! Bấm biểu tượng ổ khoá cạnh thanh địa chỉ → Cho phép Microphone rồi thử lại.',
          'service-not-allowed': 'Trình duyệt chặn nhận diện giọng nói. Hãy mở trang bằng Chrome/Edge trên HTTPS.',
          'no-speech': 'Chưa nghe thấy tiếng Hàn — hãy nói to, rõ và sát micro hơn nhé!',
          'audio-capture': 'Không tìm thấy micro trên thiết bị. Hãy kiểm tra tai nghe/micro của máy.',
          'network': 'Lỗi kết nối mạng khi gửi giọng nói tiếng Hàn. Kiểm tra Wi-Fi/4G rồi thử lại!'
        };
        if (e.error !== 'aborted') {
          onError?.(errMap[e.error] || `Lỗi micro (${e.error}). Hãy thử lại bằng Chrome/Edge.`);
        }
        if (['not-allowed', 'service-not-allowed', 'audio-capture', 'network'].includes(e.error)) {
          stopped = true;
        }
      };

      recognition.onend = () => {
        if (!stopped && continuous && isMobile && !finalized) {
          if (lastInterim) {
            finalTranscript += (finalTranscript ? ' ' : '') + lastInterim;
            lastInterim = '';
          }
          setTimeout(() => startRec(), 120);
          return;
        }
        finishAll();
      };

      recognition.start();
    } catch (err) {
      onError?.(`Không thể khởi động micro: ${err.message}`);
      finishAll();
    }
  };

  // Start SpeechRecognition immediately on user gesture (critical for Chrome/Mobile!), and attach MediaRecorder in parallel
  startRec();
  startAudioCapture();

  return {
    stop: () => {
      stopped = true;
      try { recognition?.stop(); } catch {}
      // Safety net in case onend doesn't fire promptly
      setTimeout(() => finishAll(), 450);
    }
  };
}


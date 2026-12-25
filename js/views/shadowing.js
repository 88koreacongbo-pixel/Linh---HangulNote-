// View 5: Shadowing Phim (Bilingual + Phonetic Subtitles, 0.5x–1.5x Speed, A-B Loop, Mic Shadowing, .srt Importer)

import { store } from '../store.js';
import { RUNNING_MAN_SCENES } from '../data_extra.js';
import { analyzePhonetics, makeInteractiveKorean, isHangulSyllable } from '../phonetics.js';
import { speakKorean, startKoreanRecognition } from '../ai.js';

let selectedSceneId = null;
let activeLineIdx = 0;
let speed = 0.9;
let showKr = true;
let showPh = true;
let showVi = true;
let loopLine = false;
let isShadowingMic = false;
let shadowScore = null;
let attachedVideoUrl = '';
let attachedLocalVideo = '';

export function renderShadowing(container, ctx) {
  const scenes = [...RUNNING_MAN_SCENES, ...store.getAllScenes()];
  if (!selectedSceneId || !scenes.some((s) => s.id === selectedSceneId)) {
    selectedSceneId = scenes[0].id;
  }
  const scene = scenes.find((s) => s.id === selectedSceneId);
  const line = scene.lines[activeLineIdx] || scene.lines[0];
  const linePh = analyzePhonetics(line.kr);
  const activeYtId = attachedVideoUrl || scene.youtubeId;

  container.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
      <!-- Left Scene List -->
      <div class="lg:col-span-4 hn-card p-4 space-y-3">
        <div class="flex items-center justify-between">
          <div class="text-xs font-bold text-[#607377] uppercase">Kho cảnh phim & Vlog</div>
          <button id="btn-import-srt" class="hn-btn-soft px-2.5 py-1 text-xs cursor-pointer">+ Nhập .SRT / Phim</button>
        </div>
        <div class="space-y-2">
          ${scenes.map((s) => `
            <button data-scene-id="${s.id}" class="w-full text-left p-3 rounded-xl border cursor-pointer transition ${
              s.id === scene.id ? 'bg-[#e7f2f3] border-[#15535e]' : 'bg-white border-[#e1ebea] hover:bg-[#f9fbfb]'
            }">
              <div class="flex items-center gap-2">
                <span class="text-xl">${s.backdrop || '🎬'}</span>
                <div class="min-w-0">
                  <div class="font-bold text-xs sm:text-sm text-[#172b30] truncate">${s.title}</div>
                  <div class="text-[11px] text-[#607377]">${s.source} · ${s.level}</div>
                </div>
              </div>
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Right Shadowing Stage -->
      <div class="lg:col-span-8 space-y-4">
        <!-- Quick Attach YouTube / Running Man / Local MP4 Video Bar -->
        <div class="hn-card p-3.5 flex flex-wrap items-center gap-2 bg-[#f9fbfb]">
          <input id="sh-attach-yt" type="text" placeholder="Dán link YouTube phim / Running Man để phát video ngay tại đây..." class="flex-1 min-w-[200px] px-3 py-1.5 text-xs border border-[#e1ebea] rounded-xl bg-white" />
          <button id="sh-apply-yt" class="hn-btn-primary px-3 py-1.5 text-xs cursor-pointer">▶ Gắn YouTube</button>
          <label class="hn-btn-outline px-3 py-1.5 text-xs cursor-pointer">
            📁 Video MP4 máy
            <input id="sh-local-mp4" type="file" accept="video/*" class="hidden" />
          </label>
          <a href="${scene.youtubeSearchUrl || 'https://www.youtube.com/@SBSRunningMan/videos'}" target="_blank" rel="noopener" class="hn-btn-soft px-3 py-1.5 text-xs">🏃‍♂️ Kênh Running Man</a>
        </div>

        <div class="hn-card overflow-hidden">
          <!-- Video / Visual Stage -->
          ${attachedLocalVideo ? `
            <div class="aspect-video bg-black">
              <video id="sh-html5-video" src="${attachedLocalVideo}" controls class="w-full h-full"></video>
            </div>
          ` : activeYtId ? `
            <div class="aspect-video bg-black">
              <iframe class="w-full h-full" src="https://www.youtube.com/embed/${activeYtId}" title="${scene.title}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
            </div>
          ` : ''}

          <div class="bg-gradient-to-br from-[#15535e] to-[#0f3f48] text-white p-5 space-y-2.5">
            <div class="flex items-center justify-between text-xs opacity-85">
              <span>${scene.source}</span>
              <span>Câu ${activeLineIdx + 1} / ${scene.lines.length}</span>
            </div>
            <div class="py-2 text-center space-y-1.5">
              ${showKr ? `<div class="text-lg sm:text-2xl font-extrabold kr leading-snug">${makeInteractiveKorean(line.kr)}</div>` : '<div class="text-sm italic opacity-60">Đã ẩn phụ đề tiếng Hàn</div>'}
              ${showPh ? `<div class="text-sm kr text-[#a9dfe4] font-medium">[${linePh.phonetic}]</div>` : ''}
              ${showVi ? `<div class="text-sm text-white/85">${line.vi}</div>` : '<div class="text-xs italic opacity-60">Đã ẩn phụ đề tiếng Việt</div>'}
            </div>
          </div>

          <!-- Controls Bar -->
          <div class="p-4 bg-white space-y-3 border-t border-[#e1ebea]">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-1.5">
                <button id="sh-prev" class="hn-btn-outline px-2.5 py-1.5 text-xs cursor-pointer">← Câu trước</button>
                <button id="sh-play" class="hn-btn-primary px-3.5 py-1.5 text-xs flex items-center gap-1.5 cursor-pointer">
                  <i data-lucide="play" class="w-3.5 h-3.5"></i> Nghe mẫu (${speed}x)
                </button>
                <button id="sh-next" class="hn-btn-outline px-2.5 py-1.5 text-xs cursor-pointer">Câu sau →</button>
                <button id="sh-loop" class="px-2.5 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${loopLine ? 'bg-[#15535e] text-white' : 'hn-btn-outline'}">🔁 Lặp A–B</button>
              </div>

              <button id="sh-mic" class="px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
                isShadowingMic ? 'bg-[#b43c32] text-white recording-pulse' : 'hn-btn-soft'
              }">
                <i data-lucide="mic" class="w-3.5 h-3.5"></i> ${isShadowingMic ? 'Đang thu shadowing...' : 'Ghi âm Shadowing'}
              </button>
            </div>

            <!-- Speed & Subtitle Toggles -->
            <div class="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#e1ebea] text-xs">
              <div class="flex items-center gap-1.5">
                <span class="text-[#607377] font-semibold">Tốc độ:</span>
                ${[0.5, 0.75, 0.9, 1.0, 1.25, 1.5].map((sp) => `
                  <button data-sh-speed="${sp}" class="px-2 py-1 rounded-lg font-semibold cursor-pointer ${
                    speed === sp ? 'bg-[#15535e] text-white' : 'bg-[#f4f7f7] text-[#607377]'
                  }">${sp}x</button>
                `).join('')}
              </div>

              <div class="flex items-center gap-2">
                <label class="flex items-center gap-1 cursor-pointer"><input type="checkbox" id="tog-kr" ${showKr ? 'checked' : ''} class="accent-[#15535e]" /> Hàn</label>
                <label class="flex items-center gap-1 cursor-pointer"><input type="checkbox" id="tog-ph" ${showPh ? 'checked' : ''} class="accent-[#15535e]" /> Biến âm</label>
                <label class="flex items-center gap-1 cursor-pointer"><input type="checkbox" id="tog-vi" ${showVi ? 'checked' : ''} class="accent-[#15535e]" /> Việt</label>
              </div>
            </div>

            ${shadowScore ? `
              <div class="p-3 rounded-xl bg-[#edf7f1] border border-[#c7e6d4] text-xs flex items-center justify-between gap-2">
                <div>
                  <span class="font-bold text-[#1c6b45]">Kết quả Shadowing: ${shadowScore.score}%</span>
                  <div class="kr text-[#172b30] mt-0.5">Bạn đọc: "${shadowScore.spoken}"</div>
                </div>
                <span class="font-bold text-[#1c6b45]">${shadowScore.score >= 80 ? '🔥 Rất khớp nhịp!' : '💪 Thử lại 0.75x nhé'}</span>
              </div>
            ` : ''}
          </div>
        </div>

        <!-- Full Interactive Script -->
        <div class="hn-card p-4 space-y-2.5">
          <div class="flex items-center justify-between">
            <div class="text-xs font-bold text-[#607377] uppercase">Kịch bản song ngữ (Chạm từ bất kỳ để tra & lưu SRS)</div>
            ${scene.cultureNote ? `<span class="text-[11px] badge-amber px-2 py-0.5 rounded-full">💡 Ghi chú văn hoá</span>` : ''}
          </div>
          ${scene.cultureNote ? `<div class="text-xs text-[#8c6209] bg-[#fdf7e6] border border-[#f0dfa8] p-2.5 rounded-xl">${scene.cultureNote}</div>` : ''}
          <div class="space-y-1.5">
            ${scene.lines.map((l, idx) => {
              const p = analyzePhonetics(l.kr);
              const isAct = idx === activeLineIdx;
              return `
                <div data-pick-line="${idx}" class="p-3 rounded-xl border cursor-pointer transition ${
                  isAct ? 'bg-[#e7f2f3] border-[#15535e]' : 'bg-white border-[#e1ebea] hover:bg-[#f9fbfb]'
                }">
                  <div class="flex items-start justify-between gap-2">
                    <div class="space-y-0.5">
                      ${showKr ? `<div class="kr font-bold text-sm text-[#172b30]">${makeInteractiveKorean(l.kr)}</div>` : ''}
                      ${showPh ? `<div class="kr text-xs text-[#15535e]">[${p.phonetic}]</div>` : ''}
                      ${showVi ? `<div class="text-xs text-[#607377]">${l.vi}</div>` : ''}
                    </div>
                    <button data-play-line="${idx}" class="hn-btn-outline p-1.5 shrink-0 cursor-pointer"><i data-lucide="volume-2" class="w-3.5 h-3.5"></i></button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    </div>

    <!-- Import SRT / Custom Movie Modal -->
    <div id="srt-modal" class="hidden fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div class="bg-white w-full max-w-md rounded-2xl border border-[#e1ebea] p-5 space-y-3 shadow-2xl">
        <div class="flex items-center justify-between">
          <h3 class="font-bold text-sm text-[#172b30]">Tạo bài Shadowing từ file .SRT hoặc Kịch bản</h3>
          <button id="close-srt-modal" class="p-1 cursor-pointer"><i data-lucide="x" class="w-4 h-4"></i></button>
        </div>
        <input id="srt-title" type="text" placeholder="Tên phim / Video (VD: Queen of Tears - Tập 1)" class="w-full px-3 py-2 text-sm border border-[#e1ebea] rounded-xl" />
        <input id="srt-yt" type="text" placeholder="Link YouTube hoặc Video ID (tuỳ chọn)" class="w-full px-3 py-2 text-sm border border-[#e1ebea] rounded-xl" />
        <textarea id="srt-script" rows="5" placeholder="Dán kịch bản theo dạng mỗi dòng: Câu tiếng Hàn | Nghĩa tiếng Việt&#10;VD: 오늘 날씨가 좋아요 | Hôm nay thời tiết đẹp" class="w-full px-3 py-2 text-xs kr border border-[#e1ebea] rounded-xl"></textarea>
        <button id="save-srt-scene" class="w-full hn-btn-primary py-2.5 text-sm cursor-pointer">Tạo bài Shadowing</button>
      </div>
    </div>
  `;

  const playCurrent = () => {
    speakKorean(line.kr, speed);
    if (loopLine) {
      setTimeout(() => {
        if (loopLine) speakKorean(line.kr, speed);
      }, Math.max(2200, line.kr.length * 190 / speed));
    }
  };

  document.getElementById('sh-apply-yt')?.addEventListener('click', () => {
    const raw = document.getElementById('sh-attach-yt').value.trim();
    if (!raw) return ctx.showToast('Hãy dán link YouTube (VD: youtube.com/watch?v=...).', 'error');
    const m = raw.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([A-Za-z0-9_-]{11})/);
    const id = m ? m[1] : (raw.length === 11 ? raw : '');
    if (!id) return ctx.showToast('Không nhận diện được Video ID YouTube.', 'error');
    attachedLocalVideo = '';
    attachedVideoUrl = id;
    ctx.showToast('Đã gắn video YouTube vào khung Shadowing!', 'success');
    renderShadowing(container, ctx);
  });

  document.getElementById('sh-local-mp4')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    attachedVideoUrl = '';
    attachedLocalVideo = URL.createObjectURL(file);
    ctx.showToast(`Đã tải video "${file.name}" vào khung Shadowing!`, 'success');
    renderShadowing(container, ctx);
  });

  container.querySelectorAll('[data-scene-id]').forEach((b) =>
    b.addEventListener('click', () => {
      selectedSceneId = b.dataset.sceneId;
      activeLineIdx = 0;
      shadowScore = null;
      attachedVideoUrl = '';
      renderShadowing(container, ctx);
    })
  );
  container.querySelectorAll('[data-pick-line]').forEach((el) =>
    el.addEventListener('click', (e) => {
      if (e.target.closest('.kr-token')) return;
      activeLineIdx = Number(el.dataset.pickLine);
      shadowScore = null;
      renderShadowing(container, ctx);
    })
  );
  container.querySelectorAll('[data-play-line]').forEach((b) =>
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = Number(b.dataset.playLine);
      activeLineIdx = idx;
      speakKorean(scene.lines[idx].kr, speed);
    })
  );
  document.getElementById('sh-play')?.addEventListener('click', playCurrent);
  document.getElementById('sh-prev')?.addEventListener('click', () => {
    activeLineIdx = Math.max(0, activeLineIdx - 1);
    shadowScore = null;
    renderShadowing(container, ctx);
  });
  document.getElementById('sh-next')?.addEventListener('click', () => {
    activeLineIdx = Math.min(scene.lines.length - 1, activeLineIdx + 1);
    shadowScore = null;
    renderShadowing(container, ctx);
  });
  document.getElementById('sh-loop')?.addEventListener('click', () => {
    loopLine = !loopLine;
    renderShadowing(container, ctx);
  });
  container.querySelectorAll('[data-sh-speed]').forEach((b) =>
    b.addEventListener('click', () => {
      speed = Number(b.dataset.shSpeed);
      renderShadowing(container, ctx);
    })
  );
  document.getElementById('tog-kr')?.addEventListener('change', (e) => { showKr = e.target.checked; renderShadowing(container, ctx); });
  document.getElementById('tog-ph')?.addEventListener('change', (e) => { showPh = e.target.checked; renderShadowing(container, ctx); });
  document.getElementById('tog-vi')?.addEventListener('change', (e) => { showVi = e.target.checked; renderShadowing(container, ctx); });

  document.getElementById('sh-mic')?.addEventListener('click', () => {
    if (isShadowingMic) return;
    isShadowingMic = true;
    renderShadowing(container, ctx);
    startKoreanRecognition({
      onResult: (spoken) => {
        const target = Array.from(line.kr).filter(isHangulSyllable);
        const got = new Set(Array.from(spoken).filter(isHangulSyllable));
        const hits = target.filter((c) => got.has(c)).length;
        shadowScore = { spoken, score: target.length ? Math.round((hits / target.length) * 100) : 0 };
      },
      onError: (msg) => ctx.showToast(msg, 'error'),
      onEnd: () => {
        isShadowingMic = false;
        renderShadowing(container, ctx);
      }
    });
  });

  const srtModal = document.getElementById('srt-modal');
  document.getElementById('btn-import-srt')?.addEventListener('click', () => srtModal.classList.remove('hidden'));
  document.getElementById('close-srt-modal')?.addEventListener('click', () => srtModal.classList.add('hidden'));
  document.getElementById('save-srt-scene')?.addEventListener('click', () => {
    const title = document.getElementById('srt-title').value.trim();
    const ytRaw = document.getElementById('srt-yt').value.trim();
    const rawLines = document.getElementById('srt-script').value.split('\n').map((s) => s.trim()).filter(Boolean);
    if (!title || !rawLines.length) return ctx.showToast('Nhập tên phim và ít nhất 1 dòng kịch bản.', 'error');
    const ytMatch = ytRaw.match(/(?:v=|youtu\.be\/)([A-Za-z0-9_-]{11})/);
    const youtubeId = ytMatch ? ytMatch[1] : (ytRaw.length === 11 ? ytRaw : '');
    const lines = rawLines.map((row, idx) => {
      const [kr, vi] = row.split('|').map((s) => s.trim());
      return { start: idx * 4, end: (idx + 1) * 4, kr: kr || row, vi: vi || '(Chưa có dịch Việt)' };
    });
    store.addCustomScene({ title, source: 'Tự nhập (.SRT)', level: 'Tuỳ chỉnh', youtubeId, backdrop: '🎞️', lines });
    selectedSceneId = store.getAllScenes()[0].id;
    activeLineIdx = 0;
    srtModal.classList.add('hidden');
    ctx.showToast('Đã tạo bài Shadowing mới!', 'success');
    renderShadowing(container, ctx);
  });
}

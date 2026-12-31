// View 5: Shadowing Phim & Show (YouTube IFrame API Sync + Auto-Pause After Each Sentence to Read + Live Korean Subtitle + Mic Grading & Replay)

import { store } from '../store.js';
import { RUNNING_MAN_SCENES } from '../data_extra.js';
import { analyzePhonetics, makeInteractiveKorean } from '../phonetics.js';
import { speakKorean, startKoreanRecognition, startAudioRecorderOnly } from '../ai.js';
import { evaluateReadingSpeech, renderSpeechEvalCardHTML } from '../reading_analyzer.js';

let selectedSceneId = null;
let activeLineIdx = 0;
let speed = 1.0;
let videoSize = 'lg'; // 'sm' | 'md' | 'lg'
let showKr = true;
let showPh = true;
let showVi = true;
let autoPauseAfterLine = true; // Automatically pause video at line.end so learner can finish reading!
let loopLine = false;
let isShadowingMic = false;
let shadowMicHandle = null;
let isReplayRec = false;
let replayRecHandle = null;
let replayAudioUrl = null;
let shadowScore = null;
let attachedVideoUrl = '';
let attachedLocalVideo = '';
let pausedForReading = false;

// YouTube IFrame API singleton state
let ytApiReadyPromise = null;
let ytPlayer = null;
let ytPollTimer = null;
let currentMountedYtId = null;
let lastAutoPausedIdx = -1;

function ensureYouTubeAPI() {
  if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
  if (ytApiReadyPromise) return ytApiReadyPromise;
  ytApiReadyPromise = new Promise((resolve) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev?.();
      resolve(window.YT);
    };
    if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      document.head.appendChild(tag);
    }
  });
  return ytApiReadyPromise;
}

function cleanupPlayer() {
  if (ytPollTimer) { clearInterval(ytPollTimer); ytPollTimer = null; }
  if (ytPlayer) {
    try { ytPlayer.destroy(); } catch {}
    ytPlayer = null;
  }
  currentMountedYtId = null;
}

function seekAndPlayLine(line, idx) {
  pausedForReading = false;
  lastAutoPausedIdx = -1;
  const html5 = document.getElementById('sh-html5-video');
  if (html5) {
    html5.currentTime = Math.max(0, line.start || 0);
    html5.playbackRate = speed;
    html5.play().catch(() => {});
    return;
  }
  if (ytPlayer && typeof ytPlayer.seekTo === 'function') {
    ytPlayer.seekTo(Math.max(0, line.start || 0), true);
    try { ytPlayer.setPlaybackRate(speed); } catch {}
    ytPlayer.playVideo();
  } else {
    speakKorean(line.kr, speed);
  }
}

function toggleVideoPause() {
  const html5 = document.getElementById('sh-html5-video');
  if (html5) {
    if (html5.paused) { html5.play().catch(() => {}); pausedForReading = false; }
    else { html5.pause(); pausedForReading = true; }
    return;
  }
  if (ytPlayer && typeof ytPlayer.getPlayerState === 'function') {
    const st = ytPlayer.getPlayerState();
    if (st === 1) {
      ytPlayer.pauseVideo();
      pausedForReading = true;
    } else {
      pausedForReading = false;
      ytPlayer.playVideo();
    }
  }
}

function rewindVideo(seconds = 3) {
  const html5 = document.getElementById('sh-html5-video');
  if (html5) {
    html5.currentTime = Math.max(0, html5.currentTime - seconds);
    return;
  }
  if (ytPlayer && typeof ytPlayer.getCurrentTime === 'function') {
    const t = ytPlayer.getCurrentTime() || 0;
    ytPlayer.seekTo(Math.max(0, t - seconds), true);
  }
}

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
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <!-- Left Scene List -->
      <div class="lg:col-span-4 hn-card p-4 space-y-3">
        <div class="flex items-center justify-between">
          <div>
            <div class="text-xs font-bold text-[#607377] uppercase">Kho video Shadowing có sẵn</div>
            <div class="text-[11px] text-[#607377]">Tự hiện câu tiếng Hàn khớp video & tự dừng để đọc</div>
          </div>
          <button id="btn-import-srt" class="hn-btn-soft px-2.5 py-1 text-xs cursor-pointer">+ Nhập .SRT</button>
        </div>
        <div class="space-y-2 max-h-[65vh] overflow-y-auto pr-1">
          ${scenes.map((s) => `
            <button data-scene-id="${s.id}" class="w-full text-left p-3 rounded-xl border cursor-pointer transition ${
              s.id === scene.id ? 'bg-[#e7f2f3] border-[#15535e] shadow-xs' : 'bg-white border-[#e1ebea] hover:bg-[#f9fbfb]'
            }">
              <div class="flex items-center gap-2.5">
                <span class="text-xl shrink-0">${s.backdrop || '🎬'}</span>
                <div class="min-w-0 flex-1">
                  <div class="font-bold text-xs sm:text-sm text-[#172b30] line-clamp-2">${s.title}</div>
                  <div class="flex items-center gap-1.5 mt-0.5 text-[11px] text-[#607377]">
                    <span class="truncate">${s.source}</span>
                    ${s.youtubeId ? `<span class="px-1.5 py-0.2 rounded bg-[#f7ffe0] text-[#4c6b22] font-bold text-[10px] shrink-0">▶ ${s.lines.length} câu</span>` : ''}
                  </div>
                </div>
              </div>
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Right Shadowing Stage -->
      <div id="shadowing-workspace" class="lg:col-span-8 space-y-4 scroll-mt-20">
        <div class="hn-card overflow-hidden">
          <!-- Built-in Video Player Stage (YouTube IFrame API or Local MP4) + Resize & Speed Bar -->
          <div class="px-3 py-2 bg-[#fbfaf8] border-b border-[#e1ebea] flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <div class="flex items-center gap-1.5">
              <span class="font-bold text-[#607377]">🎬 Cỡ video:</span>
              <div class="inline-flex items-center rounded-lg border border-[#e1ebea] bg-white overflow-hidden">
                ${[
                  { id: 'sm', label: 'Nhỏ' },
                  { id: 'md', label: 'Vừa' },
                  { id: 'lg', label: 'To' }
                ].map((sz) => `
                  <button data-sh-vsize="${sz.id}" class="px-2 py-1 font-bold cursor-pointer ${videoSize === sz.id ? 'bg-[#15535e] text-white' : 'text-[#607377] hover:bg-[#f6f4f0]'}">${sz.label}</button>
                `).join('')}
              </div>
            </div>
            <div class="flex items-center gap-1 flex-wrap">
              <span class="font-bold text-[#607377]">⚡ Tốc độ:</span>
              ${[0.5, 0.75, 1.0, 1.25, 1.5].map((sp) => `
                <button data-sh-speed="${sp}" class="px-2 py-1 rounded-lg font-bold cursor-pointer transition ${
                  speed === sp ? 'bg-[#15535e] text-white' : 'bg-white border border-[#e1ebea] text-[#607377] hover:bg-[#f6f4f0]'
                }">${sp}x</button>
              `).join('')}
            </div>
          </div>
          ${attachedLocalVideo ? `
            <div id="sh-video-frame" class="${videoSize === 'sm' ? 'h-[165px]' : videoSize === 'md' ? 'h-[240px] sm:h-[300px]' : 'aspect-video'} bg-black transition-all">
              <video id="sh-html5-video" src="${attachedLocalVideo}" controls class="w-full h-full"></video>
            </div>
          ` : activeYtId ? `
            <div id="sh-video-frame" class="${videoSize === 'sm' ? 'h-[165px]' : videoSize === 'md' ? 'h-[240px] sm:h-[300px]' : 'aspect-video'} bg-black relative transition-all">
              <div id="sh-yt-player-host" class="w-full h-full"></div>
            </div>
          ` : ''}

          <!-- Live Korean Subtitle Stage right under the video -->
          <div class="bg-gradient-to-br from-[#15535e] to-[#0f3f48] text-white p-4 sm:p-5 space-y-2.5">
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs opacity-90">
              <span>${scene.source} · ${scene.level}</span>
              <div class="flex items-center gap-2">
                <span id="sh-time-badge" class="px-2 py-0.5 rounded-full bg-white/15 font-mono text-[11px]">${formatSec(line.start)} – ${formatSec(line.end)}</span>
                <span class="font-bold">Câu ${activeLineIdx + 1} / ${scene.lines.length}</span>
              </div>
            </div>

            <div class="py-2 text-center space-y-1.5">
              ${showKr ? `<div id="sh-sub-kr" class="text-xl sm:text-2xl font-extrabold kr leading-snug">${makeInteractiveKorean(line.kr)}</div>` : '<div class="text-sm italic opacity-60">Đã ẩn phụ đề tiếng Hàn</div>'}
              ${showPh ? `<div id="sh-sub-ph" class="text-sm kr text-[#a9dfe4] font-medium">[${linePh.phonetic}]</div>` : ''}
              ${showVi ? `<div id="sh-sub-vi" class="text-sm text-white/90">${line.vi}</div>` : '<div class="text-xs italic opacity-60">Đã ẩn phụ đề tiếng Việt</div>'}
            </div>

            <div id="sh-pause-banner" class="${pausedForReading ? '' : 'hidden'} text-center text-xs bg-white/15 border border-white/25 rounded-xl px-3 py-2 font-semibold">
              ⏸ Đã tạm dừng để bạn đọc xong câu trên — đọc xong bấm <strong>▶ Câu tiếp theo</strong> hoặc <strong>🔁 Nghe lại câu này</strong>!
            </div>
          </div>

          <!-- Controls Bar -->
          <div class="p-4 bg-white space-y-3 border-t border-[#e1ebea]">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex flex-wrap items-center gap-1.5">
                <button id="sh-prev" class="hn-btn-outline px-2.5 py-1.5 text-xs cursor-pointer">← Câu trước</button>
                <button id="sh-pause-video" class="hn-btn-soft px-3 py-1.5 text-xs font-bold cursor-pointer" title="Tạm dừng / Tiếp tục video để đọc cho xong">⏸ Dừng / Phát video</button>
                <button id="sh-rewind-3s" class="hn-btn-outline px-2.5 py-1.5 text-xs cursor-pointer" title="Lùi video 3 giây">⏪ -3s</button>
                <button id="sh-play" class="hn-btn-primary px-3 py-1.5 text-xs flex items-center gap-1 cursor-pointer" title="Phát đúng đoạn video của câu này">
                  ▶ Phát câu này
                </button>
                <button id="sh-tts" class="hn-btn-outline px-2.5 py-1.5 text-xs cursor-pointer" title="Nghe giọng đọc chuẩn chậm của câu này">🔊 Đọc mẫu</button>
                <button id="sh-next" class="hn-btn-outline px-2.5 py-1.5 text-xs cursor-pointer">Câu sau →</button>
              </div>
            </div>

            <!-- Auto-Pause + Mic + Replay Row -->
            <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#e1ebea]">
              <div class="flex flex-wrap items-center gap-2 text-xs">
                <label class="flex items-center gap-1.5 font-bold text-[#15535e] bg-[#f9edf1] border border-[#efd5de] px-2.5 py-1.5 rounded-xl cursor-pointer">
                  <input type="checkbox" id="sh-auto-pause" ${autoPauseAfterLine ? 'checked' : ''} class="accent-[#15535e]" />
                  ⏸ Tự dừng sau mỗi câu để đọc
                </label>
                <button id="sh-loop" class="px-2.5 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${loopLine ? 'bg-[#15535e] text-white' : 'hn-btn-outline'}">🔁 Lặp câu này</button>
              </div>

              <div class="flex flex-wrap items-center gap-1.5">
                <button id="sh-replay-rec" class="px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${isReplayRec ? 'bg-[#b43c32] text-white recording-pulse' : 'hn-btn-outline'}">
                  ${isReplayRec ? '⏹ Dừng thu' : '🎙️ Thu nghe lại'}
                </button>
                <button id="sh-mic" class="px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
                  isShadowingMic ? 'bg-[#b43c32] text-white recording-pulse' : 'hn-btn-primary'
                }">
                  <i data-lucide="mic" class="w-3.5 h-3.5"></i> ${isShadowingMic ? '⏹ Dừng & Chấm' : '🎤 Chấm Shadowing'}
                </button>
              </div>
            </div>

            ${isShadowingMic ? `<div class="p-2.5 rounded-xl bg-[#fdebf0] border border-[#fcb7c7] text-xs text-[#a83d5d] font-semibold">🎙️ Đang nghe bạn đọc câu ${activeLineIdx + 1}... <span id="sh-live-interim" class="kr text-[#2b1d23]">(Đọc to, rõ câu tiếng Hàn trên)</span></div>` : ''}

            ${replayAudioUrl && !shadowScore?.audioUrl ? `
              <div class="p-2.5 rounded-xl bg-[#f9fbfb] border border-[#e1ebea] flex flex-wrap items-center gap-2 text-xs">
                <span class="font-bold text-[#15535e] shrink-0">🎧 Nghe lại giọng bạn:</span>
                <audio controls src="${replayAudioUrl}" class="h-8 flex-1 min-w-[200px]"></audio>
              </div>
            ` : ''}

            <!-- Speed & Subtitle Toggles -->
            <div class="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#e1ebea] text-xs">
              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="text-[#607377] font-semibold">Tốc độ video:</span>
                ${[0.5, 0.75, 1.0, 1.25, 1.5].map((sp) => `
                  <button data-sh-speed="${sp}" class="px-2 py-1 rounded-lg font-semibold cursor-pointer ${
                    speed === sp ? 'bg-[#15535e] text-white' : 'bg-[#f4f7f7] text-[#607377]'
                  }">${sp}x</button>
                `).join('')}
              </div>

              <div class="flex items-center gap-2.5">
                <label class="flex items-center gap-1 cursor-pointer"><input type="checkbox" id="tog-kr" ${showKr ? 'checked' : ''} class="accent-[#15535e]" /> Hàn</label>
                <label class="flex items-center gap-1 cursor-pointer"><input type="checkbox" id="tog-ph" ${showPh ? 'checked' : ''} class="accent-[#15535e]" /> Biến âm</label>
                <label class="flex items-center gap-1 cursor-pointer"><input type="checkbox" id="tog-vi" ${showVi ? 'checked' : ''} class="accent-[#15535e]" /> Việt</label>
              </div>
            </div>

            ${shadowScore ? renderSpeechEvalCardHTML(shadowScore, { compact: true }) : ''}

            <!-- Optional Custom Video / MP4 Attach -->
            <details class="rounded-xl border border-[#e1ebea] bg-[#f9fbfb] text-xs">
              <summary class="px-3 py-2 font-semibold text-[#607377] cursor-pointer select-none">🔗 Gắn video YouTube khác hoặc chọn file MP4 máy</summary>
              <div class="p-3 pt-2 border-t border-[#e1ebea] flex flex-wrap items-center gap-2">
                <input id="sh-attach-yt" type="text" placeholder="Dán link YouTube khác..." class="flex-1 min-w-[180px] px-3 py-1.5 text-xs border border-[#e1ebea] rounded-xl bg-white" />
                <button id="sh-apply-yt" class="hn-btn-primary px-3 py-1.5 text-xs cursor-pointer">▶ Đổi video</button>
                <label class="hn-btn-outline px-3 py-1.5 text-xs cursor-pointer">
                  📁 Chọn MP4 máy
                  <input id="sh-local-mp4" type="file" accept="video/*" class="hidden" />
                </label>
              </div>
            </details>
          </div>
        </div>

        <!-- Full Interactive Script (Click any sentence to jump video straight to that line!) -->
        <div class="hn-card p-4 space-y-2.5">
          <div class="flex items-center justify-between">
            <div class="text-xs font-bold text-[#607377] uppercase">Các câu trong video (Chạm câu để nhảy video đúng giây · Chạm từ để tra)</div>
            ${scene.cultureNote ? `<span class="text-[11px] badge-amber px-2 py-0.5 rounded-full">💡 Ghi chú</span>` : ''}
          </div>
          ${scene.cultureNote ? `<div class="text-xs text-[#5b6d1f] bg-[#f7ffe0]/80 border border-[#dce8b0] p-2.5 rounded-xl">${scene.cultureNote}</div>` : ''}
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
                      <div class="text-[10px] font-bold text-[#607377]">Câu ${idx + 1} · ${formatSec(l.start)} – ${formatSec(l.end)}</div>
                      ${showKr ? `<div class="kr font-bold text-sm text-[#172b30]">${makeInteractiveKorean(l.kr)}</div>` : ''}
                      ${showPh ? `<div class="kr text-xs text-[#15535e]">[${p.phonetic}]</div>` : ''}
                      ${showVi ? `<div class="text-xs text-[#607377]">${l.vi}</div>` : ''}
                    </div>
                    <div class="flex gap-1 shrink-0">
                      <button data-jump-line="${idx}" class="hn-btn-soft px-2 py-1 text-[11px] cursor-pointer" title="Phát đoạn video của câu này">▶ Video</button>
                      <button data-play-line="${idx}" class="hn-btn-outline p-1.5 cursor-pointer" title="Nghe giọng đọc chuẩn"><i data-lucide="volume-2" class="w-3.5 h-3.5"></i></button>
                    </div>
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
        <textarea id="srt-script" rows="5" placeholder="Mỗi dòng: Câu tiếng Hàn | Nghĩa Việt | giây_bắt_đầu-giây_kết_thúc (tuỳ chọn)&#10;VD: 오늘 날씨가 좋아요 | Hôm nay thời tiết đẹp | 10-15" class="w-full px-3 py-2 text-xs kr border border-[#e1ebea] rounded-xl"></textarea>
        <button id="save-srt-scene" class="w-full hn-btn-primary py-2.5 text-sm cursor-pointer">Tạo bài Shadowing</button>
      </div>
    </div>
  `;

  // Mount YouTube IFrame Player API with live subtitle sync & auto-pause after each sentence
  if (!attachedLocalVideo && activeYtId) {
    mountYouTubePlayer(activeYtId, scene, container, ctx);
  } else {
    cleanupPlayer();
  }

  // Bindings
  document.getElementById('sh-apply-yt')?.addEventListener('click', () => {
    const raw = document.getElementById('sh-attach-yt').value.trim();
    if (!raw) return ctx.showToast('Hãy dán link YouTube (VD: youtube.com/watch?v=...).', 'error');
    const m = raw.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([A-Za-z0-9_-]{11})/);
    const id = m ? m[1] : (raw.length === 11 ? raw : '');
    if (!id) return ctx.showToast('Không nhận diện được Video ID YouTube.', 'error');
    attachedLocalVideo = '';
    attachedVideoUrl = id;
    cleanupPlayer();
    ctx.showToast('Đã đổi video YouTube vào khung Shadowing!', 'success');
    renderShadowing(container, ctx);
  });

  document.getElementById('sh-local-mp4')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    attachedVideoUrl = '';
    attachedLocalVideo = URL.createObjectURL(file);
    cleanupPlayer();
    ctx.showToast(`Đã tải video "${file.name}" vào khung Shadowing!`, 'success');
    renderShadowing(container, ctx);
  });

  container.querySelectorAll('[data-scene-id]').forEach((b) =>
    b.addEventListener('click', () => {
      if (shadowMicHandle) { shadowMicHandle.stop(); shadowMicHandle = null; isShadowingMic = false; }
      if (replayRecHandle) { replayRecHandle.stop(); replayRecHandle = null; isReplayRec = false; }
      selectedSceneId = b.dataset.sceneId;
      activeLineIdx = 0;
      shadowScore = null;
      replayAudioUrl = null;
      pausedForReading = false;
      lastAutoPausedIdx = -1;
      attachedVideoUrl = '';
      attachedLocalVideo = '';
      cleanupPlayer();
      renderShadowing(container, ctx);
      ctx.scrollToWorkspace?.('shadowing-workspace');
    })
  );

  container.querySelectorAll('[data-pick-line]').forEach((el) =>
    el.addEventListener('click', (e) => {
      if (e.target.closest('.kr-token') || e.target.closest('button')) return;
      activeLineIdx = Number(el.dataset.pickLine);
      shadowScore = null;
      pausedForReading = false;
      lastAutoPausedIdx = -1;
      renderShadowing(container, ctx);
    })
  );
  container.querySelectorAll('[data-jump-line]').forEach((b) =>
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = Number(b.dataset.jumpLine);
      activeLineIdx = idx;
      shadowScore = null;
      updateSubtitleOverlay(scene, idx);
      seekAndPlayLine(scene.lines[idx], idx);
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
  container.querySelectorAll('[data-speak-word]').forEach((b) =>
    b.addEventListener('click', () => speakKorean(b.dataset.speakWord, 0.78))
  );

  document.getElementById('sh-play')?.addEventListener('click', () => seekAndPlayLine(line, activeLineIdx));
  document.getElementById('sh-tts')?.addEventListener('click', () => speakKorean(line.kr, speed));
  document.getElementById('sh-pause-video')?.addEventListener('click', () => {
    toggleVideoPause();
    const banner = document.getElementById('sh-pause-banner');
    if (banner) banner.classList.toggle('hidden', !pausedForReading);
  });
  document.getElementById('sh-rewind-3s')?.addEventListener('click', () => rewindVideo(3));
  document.getElementById('sh-prev')?.addEventListener('click', () => {
    activeLineIdx = Math.max(0, activeLineIdx - 1);
    shadowScore = null;
    pausedForReading = false;
    lastAutoPausedIdx = -1;
    updateSubtitleOverlay(scene, activeLineIdx);
    seekAndPlayLine(scene.lines[activeLineIdx], activeLineIdx);
  });
  document.getElementById('sh-next')?.addEventListener('click', () => {
    activeLineIdx = Math.min(scene.lines.length - 1, activeLineIdx + 1);
    shadowScore = null;
    pausedForReading = false;
    lastAutoPausedIdx = -1;
    updateSubtitleOverlay(scene, activeLineIdx);
    seekAndPlayLine(scene.lines[activeLineIdx], activeLineIdx);
  });
  document.getElementById('sh-auto-pause')?.addEventListener('change', (e) => {
    autoPauseAfterLine = e.target.checked;
    ctx.showToast(autoPauseAfterLine ? '⏸ Đã bật: Tự dừng sau mỗi câu để bạn đọc cho xong!' : 'Đã tắt tự dừng sau mỗi câu.');
  });
  document.getElementById('sh-loop')?.addEventListener('click', () => {
    loopLine = !loopLine;
    renderShadowing(container, ctx);
  });
  container.querySelectorAll('[data-sh-vsize]').forEach((b) =>
    b.addEventListener('click', () => {
      videoSize = b.dataset.shVsize;
      const frame = document.getElementById('sh-video-frame');
      if (frame) {
        frame.classList.remove('h-[165px]', 'h-[240px]', 'sm:h-[300px]', 'aspect-video');
        if (videoSize === 'sm') frame.classList.add('h-[165px]');
        else if (videoSize === 'md') frame.classList.add('h-[240px]', 'sm:h-[300px]');
        else frame.classList.add('aspect-video');
      }
      container.querySelectorAll('[data-sh-vsize]').forEach((btn) => {
        const act = btn.dataset.shVsize === videoSize;
        btn.classList.toggle('bg-[#15535e]', act);
        btn.classList.toggle('text-white', act);
        btn.classList.toggle('text-[#607377]', !act);
      });
    })
  );
  container.querySelectorAll('[data-sh-speed]').forEach((b) =>
    b.addEventListener('click', () => {
      speed = Number(b.dataset.shSpeed);
      try { ytPlayer?.setPlaybackRate(speed); } catch {}
      const html5 = document.getElementById('sh-html5-video');
      if (html5) html5.playbackRate = speed;
      container.querySelectorAll('[data-sh-speed]').forEach((btn) => {
        const act = Number(btn.dataset.shSpeed) === speed;
        btn.classList.toggle('bg-[#15535e]', act);
        btn.classList.toggle('text-white', act);
        btn.classList.toggle('text-[#607377]', !act);
      });
      ctx.showToast(`⚡ Tốc độ phát: ${speed}x`);
    })
  );
  document.getElementById('tog-kr')?.addEventListener('change', (e) => { showKr = e.target.checked; renderShadowing(container, ctx); });
  document.getElementById('tog-ph')?.addEventListener('change', (e) => { showPh = e.target.checked; renderShadowing(container, ctx); });
  document.getElementById('tog-vi')?.addEventListener('change', (e) => { showVi = e.target.checked; renderShadowing(container, ctx); });

  document.getElementById('sh-replay-rec')?.addEventListener('click', () => {
    if (isReplayRec) {
      replayRecHandle?.stop();
      isReplayRec = false;
      return;
    }
    if (shadowMicHandle) { shadowMicHandle.stop(); shadowMicHandle = null; isShadowingMic = false; }
    try { ytPlayer?.pauseVideo(); } catch {}
    isReplayRec = true;
    renderShadowing(container, ctx);
    replayRecHandle = startAudioRecorderOnly({
      onAudioReady: (url) => {
        replayAudioUrl = url;
        if (shadowScore) shadowScore.audioUrl = url;
      },
      onError: (m) => ctx.showToast(m, 'error'),
      onEnd: () => {
        isReplayRec = false;
        replayRecHandle = null;
        renderShadowing(container, ctx);
      }
    });
  });

  document.getElementById('sh-mic')?.addEventListener('click', () => {
    if (isShadowingMic) {
      shadowMicHandle?.stop();
      isShadowingMic = false;
      return;
    }
    if (replayRecHandle) { replayRecHandle.stop(); replayRecHandle = null; isReplayRec = false; }
    try { ytPlayer?.pauseVideo(); } catch {}
    isShadowingMic = true;
    renderShadowing(container, ctx);
    let capturedUrl = replayAudioUrl || null;
    shadowMicHandle = startKoreanRecognition({
      continuous: false,
      onInterim: (txt) => {
        const el = document.getElementById('sh-live-interim');
        if (el) el.textContent = `"${txt}"`;
      },
      onAudioReady: (url) => {
        capturedUrl = url;
        replayAudioUrl = url;
      },
      onResult: (spoken, audioUrl) => {
        const finalUrl = audioUrl || capturedUrl || replayAudioUrl || null;
        shadowScore = evaluateReadingSpeech(line.kr, spoken, finalUrl);
      },
      onError: (msg) => ctx.showToast(msg, 'error'),
      onEnd: () => {
        isShadowingMic = false;
        shadowMicHandle = null;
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
    const ytMatch = ytRaw.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([A-Za-z0-9_-]{11})/);
    const youtubeId = ytMatch ? ytMatch[1] : (ytRaw.length === 11 ? ytRaw : '');
    const lines = rawLines.map((row, idx) => {
      const [kr, vi, ts] = row.split('|').map((s) => s.trim());
      let start = idx * 6;
      let end = (idx + 1) * 6;
      if (ts && ts.includes('-')) {
        const [a, b] = ts.split('-').map((x) => Number(x.trim()));
        if (!Number.isNaN(a) && !Number.isNaN(b) && b > a) { start = a; end = b; }
      }
      return { start, end, kr: kr || row, vi: vi || '(Chưa có dịch Việt)' };
    });
    store.addCustomScene({ title, source: 'Tự nhập (.SRT)', level: 'Tuỳ chỉnh', youtubeId, backdrop: '🎞️', lines });
    selectedSceneId = store.getAllScenes()[0].id;
    activeLineIdx = 0;
    srtModal.classList.add('hidden');
    cleanupPlayer();
    ctx.showToast('Đã tạo bài Shadowing mới!', 'success');
    renderShadowing(container, ctx);
  });
}

function formatSec(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, '0')}`;
}

function updateSubtitleOverlay(scene, idx) {
  const line = scene.lines[idx];
  if (!line) return;
  const ph = analyzePhonetics(line.kr);
  const krEl = document.getElementById('sh-sub-kr');
  const phEl = document.getElementById('sh-sub-ph');
  const viEl = document.getElementById('sh-sub-vi');
  const tmEl = document.getElementById('sh-time-badge');
  if (krEl) krEl.innerHTML = makeInteractiveKorean(line.kr);
  if (phEl) phEl.textContent = `[${ph.phonetic}]`;
  if (viEl) viEl.textContent = line.vi;
  if (tmEl) tmEl.textContent = `${formatSec(line.start)} – ${formatSec(line.end)}`;

  // Highlight active line card in script without re-mounting YouTube player
  document.querySelectorAll('[data-pick-line]').forEach((el) => {
    const isAct = Number(el.dataset.pickLine) === idx;
    el.classList.toggle('bg-[#e7f2f3]', isAct);
    el.classList.toggle('border-[#15535e]', isAct);
    el.classList.toggle('bg-white', !isAct);
    el.classList.toggle('border-[#e1ebea]', !isAct);
  });
}

function mountYouTubePlayer(videoId, scene) {
  const host = document.getElementById('sh-yt-player-host');
  if (!host) return;
  ensureYouTubeAPI().then((YT) => {
    if (!document.getElementById('sh-yt-player-host')) return;
    cleanupPlayer();
    currentMountedYtId = videoId;
    ytPlayer = new YT.Player('sh-yt-player-host', {
      videoId,
      playerVars: { rel: 0, modestbranding: 1, playsinline: 1, cc_load_policy: 1, cc_lang_pref: 'ko', hl: 'ko' },
      events: {
        onReady: () => {
          try { ytPlayer.setPlaybackRate(speed); } catch {}
        }
      }
    });

    // Poll player time to sync Korean subtitle & auto-pause after each sentence!
    ytPollTimer = setInterval(() => {
      if (!ytPlayer || typeof ytPlayer.getPlayerState !== 'function') return;
      if (ytPlayer.getPlayerState() !== 1) return; // Only while playing
      const t = ytPlayer.getCurrentTime() || 0;
      const curLine = scene.lines[activeLineIdx];

      // Auto-pause at end of current sentence so learner can read it completely
      if (curLine && curLine.end > 0 && t >= curLine.end - 0.15 && t <= curLine.end + 1.2) {
        if (loopLine) {
          ytPlayer.seekTo(Math.max(0, curLine.start || 0), true);
          return;
        }
        if (autoPauseAfterLine && lastAutoPausedIdx !== activeLineIdx) {
          lastAutoPausedIdx = activeLineIdx;
          pausedForReading = true;
          ytPlayer.pauseVideo();
          const banner = document.getElementById('sh-pause-banner');
          if (banner) banner.classList.remove('hidden');
          return;
        }
      }

      // Sync active line when user scrubs video manually
      const matchedIdx = scene.lines.findIndex((l) => t >= l.start && t < l.end);
      if (matchedIdx >= 0 && matchedIdx !== activeLineIdx) {
        activeLineIdx = matchedIdx;
        pausedForReading = false;
        const banner = document.getElementById('sh-pause-banner');
        if (banner) banner.classList.add('hidden');
        updateSubtitleOverlay(scene, matchedIdx);
      }
    }, 300);
  });
}

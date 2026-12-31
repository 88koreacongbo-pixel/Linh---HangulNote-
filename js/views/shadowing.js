// View 5: Shadowing Phim & Show (YouTube IFrame API Sync + Auto-Pause After Each Sentence to Read + Live Korean Subtitle + Mic Grading & Replay)

import { store } from '../store.js';
import { SHADOWING_CHANNELS, SHADOWING_LIBRARY } from '../shadowing_library.js';
import { analyzePhonetics, makeInteractiveKorean } from '../phonetics.js';
import { speakKorean, startKoreanRecognition, startAudioRecorderOnly } from '../ai.js';
import { evaluateReadingSpeech, renderSpeechEvalCardHTML, renderGrammarAndVocabAnalysisHTML, renderIntonationAndPhoneticsHTML } from '../reading_analyzer.js';

let selectedSceneId = null;
let activeLineIdx = 0;
let channelFilter = 'all'; // 'all' | 'easykorean' | 'teukiteuki' | 'kdrama'
let playlistFilter = 'all';
let diffFilter = 'all'; // 'all' | '1' | '2' | '3'
let listCollapsed = false;
let studyTab = 'vocab'; // 'vocab' | 'speak' | 'write' | 'intonation' | 'exercises'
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
let dictationVals = {}; // { [`${sceneId}-${idx}`]: string }
let dictationEvals = {}; // { [`${sceneId}-${idx}`]: evalObj }
let transVals = {}; // { [`${sceneId}-${idx}`]: string }
let transChecked = {}; // { [`${sceneId}-${idx}`]: bool }
let fillVals = {}; // { [`${sceneId}-${fi}`]: string }
let fillChecked = {}; // { [sceneId]: bool }
let rewriteVals = {}; // { [`${sceneId}-${ri}`]: string }
let rewriteEvals = {}; // { [`${sceneId}-${ri}`]: evalObj }

// Persistent Shadowing Progress ("Lưu lại đoạn đã học & buổi sau học tiếp")
function getShadowProgress() {
  if (!store.state.shadowingProgress) {
    store.state.shadowingProgress = { lastSceneId: null, lastLineIdx: 0, completedLines: {}, updatedAt: null };
  }
  return store.state.shadowingProgress;
}

function saveShadowCursor(sceneId, lineIdx) {
  const prog = getShadowProgress();
  prog.lastSceneId = sceneId;
  prog.lastLineIdx = lineIdx;
  prog.updatedAt = new Date().toISOString();
  store.save();
}

function markLineCompleted(sceneId, lineIdx, toggle = false) {
  const prog = getShadowProgress();
  const arr = new Set(prog.completedLines[sceneId] || []);
  if (toggle && arr.has(lineIdx)) arr.delete(lineIdx);
  else arr.add(lineIdx);
  prog.completedLines[sceneId] = Array.from(arr).sort((a, b) => a - b);
  prog.lastSceneId = sceneId;
  prog.lastLineIdx = lineIdx;
  prog.updatedAt = new Date().toISOString();
  store.save();
}

function gradeShadowDictation(userRaw, targetKr) {
  const norm = (s) => (s || '').trim().replace(/[.?!,~·]+$/g, '').replace(/\s+/g, ' ').trim();
  const compact = (s) => (s || '').replace(/[\s.?!,~·]/g, '');
  const u = norm(userRaw);
  const t = norm(targetKr);
  if (!u) return { score: 0, verdict: 'Hãy gõ lại câu tiếng Hàn trước khi chấm.', wordChecks: [], spacingIssue: false };
  if (u === t) {
    return { score: 100, verdict: 'Chính xác 100%! Đúng cả chính tả và khoảng trắng.', wordChecks: t.split(' ').map((w) => ({ word: w, ok: true })), spacingIssue: false };
  }
  if (compact(u) === compact(t)) {
    return { score: 88, verdict: 'Đúng hết chữ nhưng sai khoảng trắng (띄어쓰기)!', wordChecks: t.split(' ').map((w) => ({ word: w, ok: u.split(' ').includes(w) })), spacingIssue: true };
  }
  const expWords = t.split(' ').filter(Boolean);
  const usrWords = u.split(' ').filter(Boolean);
  const wordChecks = expWords.map((ew, i) => ({ word: ew, ok: usrWords[i] === ew || usrWords.includes(ew) }));
  const expChars = Array.from(compact(t));
  const usrChars = Array.from(compact(u));
  let hits = 0;
  const used = new Set();
  for (const ch of expChars) {
    const p = usrChars.findIndex((uc, idx) => uc === ch && !used.has(idx));
    if (p >= 0) { used.add(p); hits++; }
  }
  const score = expChars.length ? Math.round((hits / Math.max(expChars.length, usrChars.length)) * 100) : 0;
  return {
    score,
    verdict: score >= 75 ? `Gần đúng (${score}%) — sửa các từ tô đỏ bên dưới!` : `Đạt ${score}% — đối chiếu kỹ từng từ với câu chuẩn nhé.`,
    wordChecks,
    spacingIssue: false
  };
}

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
  const allScenes = [...SHADOWING_LIBRARY, ...store.getAllScenes().map((s) => ({ channelId: 'kdrama', playlist: 'Tự nhập (.SRT)', difficulty: 2, diffLabel: '🟡 Tự nhập', ...s }))]
    .sort((a, b) => (a.difficulty || 2) - (b.difficulty || 2));
  const prog = getShadowProgress();

  // Auto-restore last studied scene & line on first open
  if (!selectedSceneId) {
    if (prog.lastSceneId && allScenes.some((s) => s.id === prog.lastSceneId)) {
      selectedSceneId = prog.lastSceneId;
      activeLineIdx = prog.lastLineIdx || 0;
    } else {
      selectedSceneId = allScenes[0].id;
    }
  } else if (!allScenes.some((s) => s.id === selectedSceneId)) {
    selectedSceneId = allScenes[0].id;
    activeLineIdx = 0;
  }

  // Filter by Channel -> Playlist -> Difficulty
  const byChannel = channelFilter === 'all' ? allScenes : allScenes.filter((s) => s.channelId === channelFilter);
  const availablePlaylists = Array.from(new Set(byChannel.map((s) => s.playlist).filter(Boolean)));
  if (playlistFilter !== 'all' && !availablePlaylists.includes(playlistFilter)) playlistFilter = 'all';
  const byPlaylist = playlistFilter === 'all' ? byChannel : byChannel.filter((s) => s.playlist === playlistFilter);
  const scenes = diffFilter === 'all' ? byPlaylist : byPlaylist.filter((s) => String(s.difficulty || 2) === diffFilter);

  const scene = allScenes.find((s) => s.id === selectedSceneId) || allScenes[0];
  if (activeLineIdx >= scene.lines.length) activeLineIdx = 0;
  const line = scene.lines[activeLineIdx] || scene.lines[0];
  const linePh = analyzePhonetics(line.kr);
  const lineKey = `${scene.id}-${activeLineIdx}`;
  const completedSet = new Set(prog.completedLines[scene.id] || []);
  const isCurrentDone = completedSet.has(activeLineIdx);
  const activeYtId = attachedVideoUrl || scene.youtubeId;
  const resumeScene = prog.lastSceneId ? allScenes.find((s) => s.id === prog.lastSceneId) : null;

  container.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start pb-16">
      <!-- Left Channel + Playlist + Video Picker Panel -->
      <div class="lg:col-span-4 hn-card p-4 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <div>
            <div class="text-xs font-extrabold text-[#15535e] uppercase">Kho Video Shadowing (${allScenes.length} bài)</div>
            <div class="text-[11px] text-[#607377]">Phân theo Kênh · Danh sách phát · Dễ → Khó</div>
          </div>
          <button id="btn-import-srt" class="hn-btn-soft px-2.5 py-1 text-xs cursor-pointer shrink-0">+ Nhập .SRT</button>
        </div>

        ${resumeScene ? `
          <button id="sh-resume-last" class="w-full text-left p-2.5 rounded-xl bg-[#f7ffe0] border border-[#b9d999] text-xs cursor-pointer hover:brightness-95 transition">
            <div class="font-extrabold text-[#4c6b22]">🔖 Học tiếp buổi trước (Câu ${(prog.lastLineIdx || 0) + 1}/${resumeScene.lines.length})</div>
            <div class="text-[11px] text-[#2b1d23] truncate mt-0.5">${resumeScene.title}</div>
          </button>
        ` : ''}

        <!-- Channel Tabs (Easy Korean! | TeukiTeuki | K-Drama) -->
        <div class="p-2 rounded-xl bg-[#f4f7f7] border border-[#e1ebea] flex flex-wrap gap-1.5 text-[11px]">
          ${SHADOWING_CHANNELS.map((ch) => {
            const cnt = ch.id === 'all' ? allScenes.length : allScenes.filter((s) => s.channelId === ch.id).length;
            return `
              <button data-sh-ch="${ch.id}" class="px-2.5 py-1.5 rounded-lg font-bold cursor-pointer transition ${
                channelFilter === ch.id ? 'bg-[#15535e] text-white shadow-xs' : 'bg-white text-[#172b30] hover:bg-[#e7f2f3]'
              }">${ch.icon} ${ch.name} (${cnt})</button>
            `;
          }).join('')}
        </div>

        <!-- Playlist Pills for Selected Channel -->
        ${availablePlaylists.length > 1 ? `
          <div class="space-y-1">
            <div class="text-[10px] font-bold text-[#607377] uppercase">📂 Danh sách phát (Playlist):</div>
            <div class="flex flex-wrap gap-1 text-[11px]">
              <button data-sh-pl="all" class="px-2 py-1 rounded-lg font-semibold cursor-pointer ${
                playlistFilter === 'all' ? 'bg-[#15535e] text-white' : 'bg-white border border-[#e1ebea] text-[#607377]'
              }">Tất cả (${byChannel.length})</button>
              ${availablePlaylists.map((pl) => {
                const cnt = byChannel.filter((s) => s.playlist === pl).length;
                return `
                  <button data-sh-pl="${pl.replace(/"/g, '&quot;')}" class="px-2 py-1 rounded-lg font-semibold cursor-pointer ${
                    playlistFilter === pl ? 'bg-[#15535e] text-white' : 'bg-white border border-[#e1ebea] text-[#607377]'
                  }">${pl} (${cnt})</button>
                `;
              }).join('')}
            </div>
          </div>
        ` : ''}

        <!-- Level Filter Pills -->
        <div class="grid grid-cols-4 gap-1 text-[11px]">
          ${[
            { id: 'all', label: `Mọi level (${byPlaylist.length})` },
            { id: '1', label: '🟢 Dễ' },
            { id: '2', label: '🟡 Vừa' },
            { id: '3', label: '🔴 Khó' }
          ].map((f) => `
            <button data-sh-diff="${f.id}" class="py-1.5 rounded-lg font-bold cursor-pointer transition ${
              diffFilter === f.id ? 'bg-[#15535e] text-white' : 'bg-[#f4f7f7] text-[#607377] hover:bg-[#e7f2f3]'
            }">${f.label}</button>
          `).join('')}
        </div>

        <!-- Quick Video Picker Dropdown + Collapse Toggle -->
        <div class="space-y-1.5">
          <div class="flex items-center justify-between gap-2">
            <label class="text-[11px] font-bold text-[#15535e]">🎬 Chọn nhanh video học:</label>
            <button id="sh-toggle-list" class="hn-btn-outline px-2.5 py-1 text-[11px] font-bold cursor-pointer">
              ${listCollapsed ? `📖 Mở danh sách bài (${scenes.length}) ▼` : `📖 Thu gọn danh sách bài ▲`}
            </button>
          </div>
          <select id="sh-video-select" class="w-full px-3 py-2 text-xs font-bold border border-[#15535e]/40 rounded-xl bg-white text-[#172b30]">
            ${scenes.map((s) => `
              <option value="${s.id}" ${s.id === scene.id ? 'selected' : ''}>${s.diffLabel || ''} · ${s.title}</option>
            `).join('')}
          </select>
        </div>

        ${!listCollapsed ? `
          <div class="space-y-2 max-h-[55vh] overflow-y-auto pr-1">
            ${scenes.map((s) => {
              const doneCnt = (prog.completedLines[s.id] || []).length;
              return `
                <button data-scene-id="${s.id}" class="w-full text-left p-3 rounded-xl border cursor-pointer transition ${
                  s.id === scene.id ? 'bg-[#e7f2f3] border-[#15535e] shadow-xs' : 'bg-white border-[#e1ebea] hover:bg-[#f9fbfb]'
                }">
                  <div class="flex items-start gap-2.5">
                    <span class="text-xl shrink-0">${s.backdrop || '🎬'}</span>
                    <div class="min-w-0 flex-1 space-y-1">
                      <div class="flex flex-wrap items-center gap-1">
                        <span class="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-white border border-[#e1ebea] text-[#172b30]">${s.diffLabel || '🟡 Trung bình'}</span>
                        ${doneCnt > 0 ? `<span class="text-[10px] font-bold px-1.5 py-0.5 rounded-full badge-sage">✓ ${doneCnt}/${s.lines.length}</span>` : `<span class="text-[10px] text-[#607377]">${s.lines.length} câu</span>`}
                      </div>
                      <div class="font-bold text-xs sm:text-sm text-[#172b30] line-clamp-2">${s.title}</div>
                      <div class="text-[10px] text-[#607377] truncate">📂 ${s.playlist || s.source}</div>
                    </div>
                  </div>
                </button>
              `;
            }).join('')}
          </div>
        ` : ''}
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

            <!-- Save Progress Bar for Current Sentence -->
            <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#e1ebea] text-xs">
              <span class="text-[#607377]">Tiến độ video này: <strong class="text-[#15535e]">${completedSet.size}/${scene.lines.length} câu đã học</strong></span>
              <button id="sh-mark-done" class="px-3 py-1.5 rounded-xl font-bold cursor-pointer transition ${
                isCurrentDone ? 'bg-[#f7ffe0] border border-[#4c6b22] text-[#4c6b22]' : 'hn-btn-soft'
              }">
                ${isCurrentDone ? '✅ Đã lưu hoàn thành câu này' : '💾 Đánh dấu đã học xong câu này & Lưu'}
              </button>
            </div>

            ${shadowScore ? renderSpeechEvalCardHTML(shadowScore, { compact: true }) : ''}

            <!-- 5-Tab Full Video Study Workbench (Từ mới & Ngữ pháp | Nói | Viết & Dịch | Ngữ điệu | Bài tập vận dụng) -->
            <div class="pt-2 border-t border-[#e1ebea] space-y-3">
              <div class="grid grid-cols-2 sm:grid-cols-5 gap-1.5 text-[11px]">
                ${[
                  { id: 'vocab', label: '0. 📚 Từ mới & Ngữ pháp' },
                  { id: 'speak', label: '1. 🎤 Nói & Chấm' },
                  { id: 'write', label: '2. ✍️ Nghe chép & Dịch' },
                  { id: 'intonation', label: '3. 🎵 Ngữ điệu & Nối âm' },
                  { id: 'exercises', label: '4. 📝 Bài tập vận dụng' }
                ].map((tab) => `
                  <button data-sh-stab="${tab.id}" class="py-2 px-2 rounded-xl font-bold cursor-pointer transition ${
                    studyTab === tab.id ? 'bg-[#15535e] text-white' : 'bg-[#f4f7f7] text-[#607377] hover:bg-[#e7f2f3]'
                  }">${tab.label}</button>
                `).join('')}
              </div>

              ${studyTab === 'vocab' ? `
                <div class="space-y-3 text-xs">
                  <!-- Key Vocab in Video -->
                  <div class="p-3.5 rounded-xl bg-[#fdfbf7] border border-[#e1ebea] space-y-2">
                    <div class="flex items-center justify-between">
                      <span class="font-extrabold text-[#15535e] uppercase">📚 Từ mới trọng tâm trong video (${(scene.vocab || []).length} từ)</span>
                      <span class="text-[10px] text-[#607377]">Chạm 🔊 để nghe · + Lưu để thêm vào Kho từ</span>
                    </div>
                    ${(scene.vocab || []).length ? `
                      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        ${scene.vocab.map((v, vi) => {
                          const vPh = analyzePhonetics(v.kr);
                          return `
                            <div class="p-2.5 rounded-xl bg-white border border-[#e1ebea] flex items-center justify-between gap-2">
                              <div class="min-w-0">
                                <div class="kr font-extrabold text-sm text-[#172b30]">${v.kr} <span class="text-[11px] font-normal text-[#15535e]">[${vPh.phonetic}]</span></div>
                                <div class="text-[#2b1d23]">${v.vi}${v.hanViet ? ` <span class="text-[10px] px-1.5 py-0.2 rounded bg-[#f7ffe0] text-[#4c6b22] font-bold">${v.hanViet}</span>` : ''}</div>
                              </div>
                              <div class="flex gap-1 shrink-0">
                                <button data-speak-word="${v.kr}" class="hn-btn-soft px-2 py-1 text-[11px] cursor-pointer">🔊</button>
                                <button data-sh-save-vocab="${vi}" class="hn-btn-outline px-2 py-1 text-[11px] cursor-pointer" title="Lưu vào Kho từ vựng">+ Lưu</button>
                              </div>
                            </div>
                          `;
                        }).join('')}
                      </div>
                    ` : '<div class="text-[#607377]">Chạm trực tiếp vào bất kỳ từ tiếng Hàn nào trong phụ đề để tra và lưu từ mới!</div>'}
                  </div>

                  <!-- Applied Grammar in Video -->
                  ${(scene.grammars || []).length ? `
                    <div class="p-3.5 rounded-xl bg-white border border-[#e1ebea] space-y-2">
                      <div class="font-extrabold text-[#15535e] uppercase">📐 Ngữ pháp đã áp dụng trong video (${scene.grammars.length})</div>
                      ${scene.grammars.map((g) => `
                        <div class="p-2.5 rounded-xl bg-[#f9fbfb] border border-[#e1ebea] space-y-1">
                          <div class="font-extrabold kr text-[#15535e]">${g.title}</div>
                          <div class="text-[#2b1d23]">${g.desc}</div>
                          ${g.example ? `<div class="flex items-center justify-between gap-2 pt-1 border-t border-[#e1ebea]"><span class="kr font-semibold text-[#172b30]">VD: ${g.example}</span><button data-speak-word="${g.example}" class="hn-btn-soft px-2 py-0.5 text-[10px] cursor-pointer shrink-0">🔊</button></div>` : ''}
                        </div>
                      `).join('')}
                    </div>
                  ` : ''}

                  <!-- Auto-detected Grammar in Current Sentence -->
                  ${renderGrammarAndVocabAnalysisHTML(line.kr)}
                </div>
              ` : studyTab === 'speak' ? `
                <div class="p-3 rounded-xl bg-[#f9fbfb] border border-[#e1ebea] text-xs space-y-1.5">
                  <div class="font-bold text-[#15535e]">🎤 Luyện nói câu ${activeLineIdx + 1}:</div>
                  <div class="text-[#607377]">Bấm <strong>▶ Phát câu này</strong> để nghe ngữ cảnh trong video (video tự dừng cuối câu) → bấm <strong>🎤 Chấm Shadowing</strong> để chấm phát âm từng âm tiết, hoặc <strong>🎙️ Thu nghe lại</strong> để so giọng mình với bản gốc!</div>
                </div>
              ` : studyTab === 'write' ? (() => {
                const dVal = dictationVals[lineKey] || '';
                const dEv = dictationEvals[lineKey];
                const tVal = transVals[lineKey] || '';
                const tChk = transChecked[lineKey];
                return `
                  <div class="space-y-3 text-xs">
                    <!-- Dictation / Rewrite Korean Sentence -->
                    <div class="p-3.5 rounded-xl bg-[#fdfbf7] border border-[#e1ebea] space-y-2">
                      <div class="flex items-center justify-between gap-2">
                        <span class="font-extrabold text-[#15535e]">✍️ Nghe chép lại câu ${activeLineIdx + 1} (Chính tả & Khoảng trắng)</span>
                        <button id="sh-write-kb" class="hn-btn-outline px-2 py-0.5 text-[11px] cursor-pointer">⌨️ Phím Hàn</button>
                      </div>
                      <input id="sh-dictation-in" type="text" value="${dVal.replace(/"/g, '&quot;')}" placeholder="Nghe video rồi gõ lại câu tiếng Hàn tại đây..." class="w-full px-3 py-2 text-sm kr border border-[#e1ebea] rounded-xl bg-white focus:outline-none focus:border-[#15535e]" />
                      <div class="flex flex-wrap items-center gap-2">
                        <button id="sh-dictation-check" class="hn-btn-primary px-3.5 py-1.5 text-xs cursor-pointer">✓ Chấm viết câu</button>
                        <button id="sh-dictation-play" class="hn-btn-soft px-3 py-1.5 text-xs cursor-pointer">🔊 Nghe đọc lại chậm</button>
                      </div>
                      ${dEv ? `
                        <div class="p-2.5 rounded-xl bg-white border border-[#e1ebea] space-y-1.5">
                          <div class="font-extrabold ${dEv.score === 100 ? 'text-[#4c6b22]' : dEv.score >= 75 ? 'text-[#9a6300]' : 'text-[#a83d5d]'}">
                            Điểm viết: ${dEv.score}/100 — ${dEv.verdict}
                          </div>
                          ${dEv.wordChecks.length ? `
                            <div class="flex flex-wrap gap-1">
                              ${dEv.wordChecks.map((w) => `<span class="px-2 py-0.5 rounded-md kr font-bold ${w.ok ? 'badge-sage' : 'badge-rose'}">${w.ok ? '✓' : '✗'} ${w.word}</span>`).join('')}
                            </div>
                          ` : ''}
                          <div class="text-[#15535e] font-bold kr pt-1 border-t border-[#f0f0f0]">Câu chuẩn: ${line.kr}</div>
                        </div>
                      ` : ''}
                    </div>

                    <!-- Vietnamese Translation Practice -->
                    <div class="p-3.5 rounded-xl bg-white border border-[#e1ebea] space-y-2">
                      <div class="font-extrabold text-[#15535e]">🇻🇳 Luyện dịch câu ${activeLineIdx + 1} sang tiếng Việt</div>
                      <input id="sh-trans-in" type="text" value="${tVal.replace(/"/g, '&quot;')}" placeholder="Tự gõ bản dịch tiếng Việt của bạn rồi bấm đối chiếu..." class="w-full px-3 py-2 text-xs border border-[#e1ebea] rounded-xl bg-[#f9fbfb]" />
                      <button id="sh-trans-check" class="hn-btn-soft px-3.5 py-1.5 text-xs cursor-pointer">👁️ Đối chiếu bản dịch chuẩn</button>
                      ${tChk ? `
                        <div class="p-2.5 rounded-xl bg-[#f7ffe0]/80 border border-[#dce8b0] space-y-1">
                          <div class="text-[#607377]">Bản dịch của bạn: <strong class="text-[#172b30]">${tVal || '(chưa nhập)'}</strong></div>
                          <div class="text-[#4c6b22] font-bold">✓ Bản dịch chuẩn: ${line.vi}</div>
                        </div>
                      ` : ''}
                    </div>
                  </div>
                `;
              })() : studyTab === 'intonation' ? `
                <div class="p-3.5 rounded-xl bg-[#fdfbf7] border border-[#e1ebea] space-y-2">
                  <div class="font-extrabold text-xs text-[#15535e] uppercase">🎵 Phân tích ngữ điệu, cao độ & quy tắc nối âm câu ${activeLineIdx + 1}</div>
                  ${renderIntonationAndPhoneticsHTML(evaluateReadingSpeech(line.kr, line.kr))}
                </div>
              ` : (() => {
                const ex = scene.exercises || { fills: [], rewrites: [] };
                const fills = ex.fills || [];
                const rewrites = ex.rewrites || [];
                const fChecked = Boolean(fillChecked[scene.id]);
                const fCorrect = fills.filter((f, fi) => (fillVals[`${scene.id}-${fi}`] || '').trim() === f.answer.trim()).length;
                return `
                  <div class="space-y-4 text-xs">
                    <!-- Part A: Fill-in-the-blank (Điền khuyết) -->
                    <div class="p-3.5 rounded-xl bg-[#fdfbf7] border border-[#e1ebea] space-y-2.5">
                      <div class="flex flex-wrap items-center justify-between gap-2">
                        <span class="font-extrabold text-[#15535e] uppercase">A. Bài tập Điền khuyết (${fills.length} câu)</span>
                        <div class="flex gap-1.5">
                          <button id="sh-ex-kb" class="hn-btn-outline px-2 py-1 text-[11px] cursor-pointer">⌨️ Phím Hàn</button>
                          <button id="sh-fill-check-all" class="hn-btn-primary px-3 py-1 text-[11px] font-bold cursor-pointer">✅ Chấm điền khuyết${fChecked ? ` (${fCorrect}/${fills.length})` : ''}</button>
                        </div>
                      </div>
                      ${fills.length ? fills.map((f, fi) => {
                        const fKey = `${scene.id}-${fi}`;
                        const val = fillVals[fKey] || '';
                        const ok = fChecked && val.trim() === f.answer.trim();
                        return `
                          <div class="p-3 rounded-xl border ${fChecked ? (ok ? 'border-[#b9d999] bg-[#f7ffe0]/50' : 'border-[#f0bccb] bg-[#fdebf0]/50') : 'border-[#e1ebea] bg-white'} space-y-1.5">
                            <div class="kr text-sm font-bold text-[#172b30] flex flex-wrap items-center gap-1.5">
                              <span>${fi + 1}. ${f.before}</span>
                              <input data-sh-fill="${fi}" type="text" value="${val.replace(/"/g, '&quot;')}" placeholder="${f.hint || '...'}" class="w-28 sm:w-36 px-2.5 py-1 text-sm kr border border-[#15535e]/40 rounded-lg bg-white text-center font-bold" />
                              <span>${f.after}</span>
                            </div>
                            <div class="text-[11px] text-[#607377]">💡 Gợi ý: ${f.hint}</div>
                            ${fChecked ? `
                              <div class="text-[11px] font-bold ${ok ? 'text-[#4c6b22]' : 'text-[#a83d5d]'}">
                                ${ok ? '✓ Chính xác!' : `✗ Đáp án đúng: <span class="kr underline">${f.answer}</span>`} · ${f.explain}
                              </div>
                            ` : ''}
                          </div>
                        `;
                      }).join('') : '<div class="text-[#607377]">Video này chưa có bài điền khuyết — hãy luyện tab Nghe chép nhé!</div>'}
                    </div>

                    <!-- Part B: Rewrite / Translation Drills (Viết lại câu) -->
                    <div class="p-3.5 rounded-xl bg-white border border-[#e1ebea] space-y-2.5">
                      <div class="flex flex-wrap items-center justify-between gap-2">
                        <span class="font-extrabold text-[#15535e] uppercase">B. Bài tập Viết lại câu vận dụng (${rewrites.length} câu)</span>
                        <button id="sh-rw-check-all" class="hn-btn-soft px-3 py-1 text-[11px] font-bold cursor-pointer">✅ Chấm tất cả viết lại câu</button>
                      </div>
                      ${rewrites.length ? rewrites.map((rw, ri) => {
                        const rKey = `${scene.id}-${ri}`;
                        const rVal = rewriteVals[rKey] || '';
                        const rEv = rewriteEvals[rKey];
                        return `
                          <div class="p-3 rounded-xl border ${rEv ? (rEv.score === 100 ? 'border-[#b9d999] bg-[#f7ffe0]/40' : 'border-[#f0bccb] bg-[#fdebf0]/40') : 'border-[#e1ebea] bg-[#f9fbfb]'} space-y-2">
                            <div class="font-bold text-[#172b30]">Câu ${ri + 1}: ${rw.prompt}</div>
                            <input data-sh-rw-in="${ri}" type="text" value="${rVal.replace(/"/g, '&quot;')}" placeholder="Gõ câu tiếng Hàn hoàn chỉnh..." class="w-full px-3 py-2 text-sm kr border border-[#e1ebea] rounded-xl bg-white" />
                            <button data-sh-rw-check="${ri}" class="hn-btn-soft px-3 py-1 text-[11px] font-bold cursor-pointer">✓ Chấm câu này</button>
                            ${rEv ? `
                              <div class="p-2.5 rounded-xl bg-white border border-[#e1ebea] space-y-1">
                                <div class="font-extrabold ${rEv.score === 100 ? 'text-[#4c6b22]' : rEv.score >= 75 ? 'text-[#9a6300]' : 'text-[#a83d5d]'}">
                                  Điểm: ${rEv.score}/100 — ${rEv.verdict}
                                </div>
                                ${rEv.wordChecks.length ? `
                                  <div class="flex flex-wrap gap-1">
                                    ${rEv.wordChecks.map((w) => `<span class="px-1.5 py-0.5 rounded kr font-bold ${w.ok ? 'badge-sage' : 'badge-rose'}">${w.ok ? '✓' : '✗'} ${w.word}</span>`).join('')}
                                  </div>
                                ` : ''}
                                <div class="text-[#15535e] font-bold kr">🎯 Đáp án chuẩn: ${rw.expected[0]}</div>
                                <div class="text-[#607377]">💡 ${rw.explain}</div>
                              </div>
                            ` : ''}
                          </div>
                        `;
                      }).join('') : '<div class="text-[#607377]">Hãy luyện viết câu ở tab 2 (Nghe chép & Dịch)!</div>'}
                    </div>
                  </div>
                `;
              })()}
            </div>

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
              const isDone = completedSet.has(idx);
              return `
                <div data-pick-line="${idx}" class="p-3 rounded-xl border cursor-pointer transition ${
                  isAct ? 'bg-[#e7f2f3] border-[#15535e]' : isDone ? 'bg-[#f7ffe0]/40 border-[#b9d999]' : 'bg-white border-[#e1ebea] hover:bg-[#f9fbfb]'
                }">
                  <div class="flex items-start justify-between gap-2">
                    <div class="space-y-0.5">
                      <div class="flex items-center gap-1.5 text-[10px] font-bold text-[#607377]">
                        <span>Câu ${idx + 1} · ${formatSec(l.start)} – ${formatSec(l.end)}</span>
                        ${isDone ? '<span class="px-1.5 py-0.2 rounded-full badge-sage">✓ Đã học</span>' : ''}
                      </div>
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
  const selectVideoById = (newId) => {
    if (shadowMicHandle) { shadowMicHandle.stop(); shadowMicHandle = null; isShadowingMic = false; }
    if (replayRecHandle) { replayRecHandle.stop(); replayRecHandle = null; isReplayRec = false; }
    selectedSceneId = newId;
    const doneArr = getShadowProgress().completedLines[selectedSceneId] || [];
    const targetScene = allScenes.find((s) => s.id === selectedSceneId);
    const nextIdx = targetScene ? targetScene.lines.findIndex((_, idx) => !doneArr.includes(idx)) : 0;
    activeLineIdx = nextIdx >= 0 ? nextIdx : 0;
    saveShadowCursor(selectedSceneId, activeLineIdx);
    shadowScore = null;
    replayAudioUrl = null;
    pausedForReading = false;
    lastAutoPausedIdx = -1;
    attachedVideoUrl = '';
    attachedLocalVideo = '';
    cleanupPlayer();
    renderShadowing(container, ctx);
    ctx.scrollToWorkspace?.('shadowing-workspace');
  };

  container.querySelectorAll('[data-sh-ch]').forEach((b) =>
    b.addEventListener('click', () => {
      channelFilter = b.dataset.shCh;
      playlistFilter = 'all';
      renderShadowing(container, ctx);
    })
  );
  container.querySelectorAll('[data-sh-pl]').forEach((b) =>
    b.addEventListener('click', () => {
      playlistFilter = b.dataset.shPl;
      renderShadowing(container, ctx);
    })
  );
  document.getElementById('sh-toggle-list')?.addEventListener('click', () => {
    listCollapsed = !listCollapsed;
    renderShadowing(container, ctx);
  });
  document.getElementById('sh-video-select')?.addEventListener('change', (e) => {
    if (e.target.value) selectVideoById(e.target.value);
  });

  // Save vocab from video into user's Vocab Bank
  container.querySelectorAll('[data-sh-save-vocab]').forEach((b) =>
    b.addEventListener('click', () => {
      const v = (scene.vocab || [])[Number(b.dataset.shSaveVocab)];
      if (!v) return;
      if (store.state.vocab.some((x) => x.korean === v.kr)) {
        return ctx.showToast(`"${v.kr}" đã có trong Kho từ vựng rồi!`);
      }
      store.addVocab({
        korean: v.kr,
        meaning: v.vi,
        lessonId: scene.id,
        book: `Shadowing · ${scene.source}`,
        partOfSpeech: 'Từ vựng video',
        tip: v.hanViet ? `Hán-Hàn: ${v.hanViet}` : ''
      });
      ctx.showToast(`✓ Đã lưu "${v.kr}" vào Kho từ vựng!`, 'success');
    })
  );

  // Applied Exercises (Fill-in-the-blank & Rewrite)
  document.getElementById('sh-ex-kb')?.addEventListener('click', () => ctx.toggleKoreanKeyboard?.(true));
  container.querySelectorAll('[data-sh-fill]').forEach((inp) =>
    inp.addEventListener('input', (e) => {
      fillVals[`${scene.id}-${inp.dataset.shFill}`] = e.target.value;
    })
  );
  document.getElementById('sh-fill-check-all')?.addEventListener('click', () => {
    fillChecked[scene.id] = true;
    const fills = scene.exercises?.fills || [];
    const ok = fills.filter((f, fi) => (fillVals[`${scene.id}-${fi}`] || '').trim() === f.answer.trim()).length;
    ctx.showToast(`✅ Điền khuyết: Đúng ${ok}/${fills.length} câu!`, ok === fills.length ? 'success' : 'info');
    renderShadowing(container, ctx);
  });
  container.querySelectorAll('[data-sh-rw-in]').forEach((inp) =>
    inp.addEventListener('input', (e) => {
      rewriteVals[`${scene.id}-${inp.dataset.shRwIn}`] = e.target.value;
    })
  );
  const gradeRewriteItem = (ri) => {
    const rw = (scene.exercises?.rewrites || [])[ri];
    if (!rw) return;
    const val = rewriteVals[`${scene.id}-${ri}`] || '';
    let best = gradeShadowDictation(val, rw.expected[0] || '');
    for (const cand of (rw.expected || []).slice(1)) {
      const ev = gradeShadowDictation(val, cand);
      if (ev.score > best.score) best = ev;
    }
    rewriteEvals[`${scene.id}-${ri}`] = best;
    return best;
  };
  container.querySelectorAll('[data-sh-rw-check]').forEach((b) =>
    b.addEventListener('click', () => {
      const ri = Number(b.dataset.shRwCheck);
      const ev = gradeRewriteItem(ri);
      if (ev) ctx.showToast(ev.score === 100 ? '✓ Viết lại câu chính xác 100%!' : `Điểm viết lại câu ${ri + 1}: ${ev.score}/100`, ev.score === 100 ? 'success' : 'info');
      renderShadowing(container, ctx);
    })
  );
  document.getElementById('sh-rw-check-all')?.addEventListener('click', () => {
    const rws = scene.exercises?.rewrites || [];
    rws.forEach((_, ri) => gradeRewriteItem(ri));
    ctx.showToast(`✅ Đã chấm toàn bộ ${rws.length} câu viết lại!`, 'success');
    renderShadowing(container, ctx);
  });

  container.querySelectorAll('[data-sh-diff]').forEach((b) =>
    b.addEventListener('click', () => {
      diffFilter = b.dataset.shDiff;
      renderShadowing(container, ctx);
    })
  );

  document.getElementById('sh-resume-last')?.addEventListener('click', () => {
    const p = getShadowProgress();
    if (!p.lastSceneId) return;
    selectedSceneId = p.lastSceneId;
    activeLineIdx = p.lastLineIdx || 0;
    shadowScore = null;
    pausedForReading = false;
    cleanupPlayer();
    renderShadowing(container, ctx);
    ctx.scrollToWorkspace?.('shadowing-workspace');
    ctx.showToast(`🔖 Đã mở lại đúng Câu ${activeLineIdx + 1} của buổi học trước!`, 'success');
  });

  document.getElementById('sh-mark-done')?.addEventListener('click', () => {
    markLineCompleted(scene.id, activeLineIdx, true);
    const doneNow = (getShadowProgress().completedLines[scene.id] || []).includes(activeLineIdx);
    ctx.showToast(doneNow ? `✅ Đã lưu hoàn thành Câu ${activeLineIdx + 1} — buổi sau sẽ tự mở tiếp!` : `Đã bỏ đánh dấu Câu ${activeLineIdx + 1}.`, doneNow ? 'success' : 'info');
    renderShadowing(container, ctx);
  });

  container.querySelectorAll('[data-sh-stab]').forEach((b) =>
    b.addEventListener('click', () => {
      studyTab = b.dataset.shStab;
      renderShadowing(container, ctx);
    })
  );

  document.getElementById('sh-write-kb')?.addEventListener('click', () => ctx.toggleKoreanKeyboard?.(true));
  document.getElementById('sh-dictation-in')?.addEventListener('input', (e) => {
    dictationVals[lineKey] = e.target.value;
  });
  document.getElementById('sh-dictation-check')?.addEventListener('click', () => {
    const ev = gradeShadowDictation(dictationVals[lineKey] || '', line.kr);
    dictationEvals[lineKey] = ev;
    if (ev.score === 100) markLineCompleted(scene.id, activeLineIdx, false);
    ctx.showToast(ev.score === 100 ? '✓ Viết chính xác 100% — đã lưu tiến độ!' : `Điểm viết lại câu: ${ev.score}/100`, ev.score === 100 ? 'success' : 'info');
    renderShadowing(container, ctx);
  });
  document.getElementById('sh-dictation-play')?.addEventListener('click', () => speakKorean(line.kr, 0.72));
  document.getElementById('sh-trans-in')?.addEventListener('input', (e) => {
    transVals[lineKey] = e.target.value;
  });
  document.getElementById('sh-trans-check')?.addEventListener('click', () => {
    transChecked[lineKey] = true;
    renderShadowing(container, ctx);
  });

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
      const doneArr = getShadowProgress().completedLines[selectedSceneId] || [];
      const targetScene = allScenes.find((s) => s.id === selectedSceneId);
      // Resume at first uncompleted line in this video!
      const nextIdx = targetScene ? targetScene.lines.findIndex((_, idx) => !doneArr.includes(idx)) : 0;
      activeLineIdx = nextIdx >= 0 ? nextIdx : 0;
      saveShadowCursor(selectedSceneId, activeLineIdx);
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
      saveShadowCursor(scene.id, activeLineIdx);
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
      saveShadowCursor(scene.id, idx);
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
      saveShadowCursor(scene.id, idx);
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
    saveShadowCursor(scene.id, activeLineIdx);
    shadowScore = null;
    pausedForReading = false;
    lastAutoPausedIdx = -1;
    updateSubtitleOverlay(scene, activeLineIdx);
    seekAndPlayLine(scene.lines[activeLineIdx], activeLineIdx);
  });
  document.getElementById('sh-next')?.addEventListener('click', () => {
    activeLineIdx = Math.min(scene.lines.length - 1, activeLineIdx + 1);
    saveShadowCursor(scene.id, activeLineIdx);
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

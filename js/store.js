// HangulNote — LocalStorage State Manager + JSON Backup/Restore

import { INITIAL_VOCAB, INITIAL_LESSONS, INITIAL_SCENES, INITIAL_NOTES, INITIAL_ERRORS } from './data.js';
import { computeNextSRS, isDueForSRS } from './srs.js';

const STORAGE_KEY = 'hangulnote_state_v1';

function createDefaultState() {
  return {
    version: 1,
    streak: 5,
    lastStudyDate: new Date().toISOString().slice(0, 10),
    dailyMinutes: 15,
    completedLessons: ['b1-1', 'b1-2', 'b1-3'],
    unlockedCheckpoints: [1], // Checkpoint 1 unlocked (lessons 1-3)
    vocab: INITIAL_VOCAB.map((v) => ({ ...v })),
    srs: {}, // { [vocabId]: { reps, interval, ease, nextReviewAt, lastReviewedAt } }
    customLessons: [],
    customScenes: [],
    notes: INITIAL_NOTES.map((n) => ({ ...n })),
    errors: INITIAL_ERRORS.map((e) => ({ ...e })),
    testedHashes: [],
    topikHistory: [],
    lessonTestRecords: {}, // { [lessonId]: { mcqs, fills, reading, wbPages, quizAnswers, fillAnswers, readPick, rewriteText, rewriteEval, submitted, lockedCorrect, score, total, updatedAt } }
    updatedAt: Date.now(),
    settings: {
      geminiApiKey: '',
      geminiModel: 'gemini-2.5-flash',
      ttsRate: 0.95,
      showPhonetics: true,
      firebaseConfig: null
    }
  };
}

class Store {
  constructor() {
    this.listeners = new Set();
    this.state = this.load();
  }

  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      const base = createDefaultState();
      const existingVocab = Array.isArray(parsed.vocab) ? parsed.vocab : base.vocab;
      const existingIds = new Set(existingVocab.map((v) => v.id));
      const mergedVocab = [...existingVocab, ...base.vocab.filter((v) => !existingIds.has(v.id))];
      return {
        ...base,
        ...parsed,
        vocab: mergedVocab,
        settings: { ...base.settings, ...(parsed.settings || {}) }
      };
    } catch {
      return createDefaultState();
    }
  }

  save() {
    this.state.updatedAt = Date.now();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch (err) {
      console.warn('Could not save state:', err);
    }
    this.listeners.forEach((fn) => fn(this.state));
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  touchStudyStreak() {
    const today = new Date().toISOString().slice(0, 10);
    if (this.state.lastStudyDate !== today) {
      this.state.streak = (this.state.streak || 0) + 1;
      this.state.lastStudyDate = today;
      this.save();
    }
  }

  getAllLessons() {
    return [...INITIAL_LESSONS, ...(this.state.customLessons || [])];
  }

  getAllScenes() {
    return [...INITIAL_SCENES, ...(this.state.customScenes || [])];
  }

  getDueSRSItems() {
    return this.state.vocab.filter((v) => isDueForSRS(v, this.state.srs));
  }

  reviewSRS(vocabId, quality) {
    const current = this.state.srs[vocabId] || {};
    this.state.srs[vocabId] = computeNextSRS(current, quality);
    const word = this.state.vocab.find((v) => v.id === vocabId);
    if (word) {
      if (quality >= 4 && this.state.srs[vocabId].reps >= 2) word.status = 'mastered';
      else if (quality >= 3) word.status = 'learning';
      else word.status = 'new';
    }
    this.touchStudyStreak();
    this.save();
  }

  setVocabStatus(vocabId, status) {
    const item = this.state.vocab.find((v) => v.id === vocabId);
    if (item) {
      item.status = status;
      this.save();
    }
  }

  addOrUpdateVocab(entry) {
    const existing = this.state.vocab.find((v) => v.korean === entry.korean);
    if (existing) {
      Object.assign(existing, entry);
      this.save();
      return { item: existing, created: false };
    }
    const newItem = {
      id: 'v-' + Date.now(),
      book: 'Nguồn ngoài',
      lessonId: 'custom',
      topikLevel: 1,
      partOfSpeech: 'Từ vựng',
      emoji: '📌',
      hanja: [],
      examples: [],
      tip: '',
      status: 'new',
      ...entry
    };
    this.state.vocab.unshift(newItem);
    this.save();
    return { item: newItem, created: true };
  }

  addCustomLesson(lesson) {
    this.state.customLessons.push({
      id: 'ext-' + Date.now(),
      book: 'external',
      source: 'Nguồn ngoài',
      ...lesson
    });
    this.save();
  }

  addCustomScene(scene) {
    this.state.customScenes.unshift({
      id: 'scene-' + Date.now(),
      ...scene
    });
    this.save();
  }

  completeLesson(lessonId) {
    if (!this.state.completedLessons.includes(lessonId)) {
      this.state.completedLessons.push(lessonId);
      this.touchStudyStreak();
      this.save();
    }
  }

  unlockCheckpoint(groupNum) {
    if (!this.state.unlockedCheckpoints.includes(groupNum)) {
      this.state.unlockedCheckpoints.push(groupNum);
      this.save();
    }
  }

  logError({ skill, prompt, userAnswer, correctAnswer, explanation, source = 'Luyện tập' }) {
    const exists = this.state.errors.find(
      (e) => !e.resolved && e.prompt === prompt && e.correctAnswer === correctAnswer
    );
    if (exists) {
      exists.count = (exists.count || 1) + 1;
      exists.userAnswer = userAnswer;
      exists.updatedAt = new Date().toISOString();
    } else {
      this.state.errors.unshift({
        id: 'err-' + Date.now() + '-' + Math.floor(Math.random() * 999),
        skill: skill || 'Ngữ pháp',
        prompt,
        userAnswer,
        correctAnswer,
        explanation,
        source,
        count: 1,
        resolved: false,
        createdAt: new Date().toISOString()
      });
    }
    this.save();
  }

  toggleErrorResolved(id) {
    const err = this.state.errors.find((e) => e.id === id);
    if (err) {
      err.resolved = !err.resolved;
      this.save();
    }
  }

  addNote({ title, content, tag = 'Ghi chú chung' }) {
    this.state.notes.unshift({
      id: 'note-' + Date.now(),
      title,
      content,
      tag,
      createdAt: new Date().toISOString().slice(0, 10)
    });
    this.save();
  }

  deleteNote(id) {
    this.state.notes = this.state.notes.filter((n) => n.id !== id);
    this.save();
  }

  recordTestedHashes(hashes) {
    const set = new Set([...(this.state.testedHashes || []), ...hashes]);
    this.state.testedHashes = Array.from(set).slice(-120);
    this.save();
  }

  recordTopikResult(result) {
    this.state.topikHistory.unshift({
      ...result,
      date: new Date().toISOString().slice(0, 10)
    });
    this.save();
  }

  getLessonTestRecord(lessonId) {
    if (!this.state.lessonTestRecords) this.state.lessonTestRecords = {};
    return this.state.lessonTestRecords[lessonId] || null;
  }

  saveLessonTestRecord(lessonId, record) {
    if (!this.state.lessonTestRecords) this.state.lessonTestRecords = {};
    this.state.lessonTestRecords[lessonId] = {
      ...record,
      updatedAt: new Date().toISOString().slice(0, 10)
    };
    this.save();
  }

  clearLessonTestRecord(lessonId) {
    if (!this.state.lessonTestRecords) return;
    delete this.state.lessonTestRecords[lessonId];
    this.save();
  }

  updateSettings(patch) {
    this.state.settings = { ...this.state.settings, ...patch };
    this.save();
  }

  exportJSON() {
    return JSON.stringify(this.state, null, 2);
  }

  importJSON(jsonText, skipUpdateTimestamp = false) {
    const parsed = JSON.parse(jsonText);
    if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.vocab)) {
      throw new Error('File JSON không đúng định dạng HangulNote.');
    }
    const base = createDefaultState();
    this.state = {
      ...base,
      ...parsed,
      settings: { ...base.settings, ...(parsed.settings || {}) }
    };
    if (!skipUpdateTimestamp) this.state.updatedAt = Date.now();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    this.listeners.forEach((fn) => fn(this.state));
  }
}

export const store = new Store();

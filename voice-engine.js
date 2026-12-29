/* ============================================================
   VaniDesk — Real-Time Browser Voice Engine (100% Free!)
   Uses built-in Web Speech API (STT + TTS in 7 Indian languages)
   + Web Audio API ambient background & ringtone synthesizer
   + Optional MediaRecorder live microphone audio capture
   ============================================================ */
(function (global) {
  const VD = (global.VD = global.VD || {});

  const SpeechRec = global.SpeechRecognition || global.webkitSpeechRecognition;
  let audioCtx = null;
  let ambientNode = null;
  let ambientGain = null;
  let currentRecognition = null;
  let mediaRecorder = null;
  let recordedChunks = [];
  let mediaStream = null;

  VD.voiceSupport = {
    stt: Boolean(SpeechRec),
    tts: "speechSynthesis" in global,
    audio: Boolean(global.AudioContext || global.webkitAudioContext),
    recorder: Boolean(global.MediaRecorder)
  };

  VD.listVoices = function () {
    if (!VD.voiceSupport.tts) return [];
    return global.speechSynthesis.getVoices() || [];
  };

  VD.pickBestVoice = function (langCode, preferredName) {
    const voices = VD.listVoices();
    if (!voices.length) return null;
    if (preferredName) {
      const exact = voices.find((v) => v.name === preferredName);
      if (exact) return exact;
    }
    const lower = String(langCode || "en-IN").toLowerCase();
    const base = lower.split("-")[0];
    return (
      voices.find((v) => v.lang.toLowerCase() === lower) ||
      voices.find((v) => v.lang.toLowerCase().startsWith(base + "-")) ||
      voices.find((v) => v.lang.toLowerCase() === "en-in") ||
      voices.find((v) => v.lang.toLowerCase().startsWith("en")) ||
      voices[0]
    );
  };

  VD.speak = function (text, opts) {
    return new Promise((resolve) => {
      if (!VD.voiceSupport.tts || !text) {
        resolve();
        return;
      }
      try {
        global.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(String(text));
        const lang = (opts && opts.lang) || "en-IN";
        u.lang = lang;
        const voice = VD.pickBestVoice(lang, opts && opts.voiceName);
        if (voice) u.voice = voice;
        u.rate = (opts && opts.rate) || 1.0;
        u.pitch = (opts && opts.pitch) || 1.0;
        u.onstart = () => { if (opts && opts.onStart) opts.onStart(); };
        u.onend = () => { if (opts && opts.onEnd) opts.onEnd(); resolve(); };
        u.onerror = () => { if (opts && opts.onEnd) opts.onEnd(); resolve(); };
        global.speechSynthesis.speak(u);
      } catch (e) {
        if (opts && opts.onEnd) opts.onEnd();
        resolve();
      }
    });
  };

  VD.stopSpeaking = function () {
    if (VD.voiceSupport.tts) {
      try { global.speechSynthesis.cancel(); } catch (e) {}
    }
  };

  VD.startListening = function ({ lang, onInterim, onFinal, onError, onEnd }) {
    if (!SpeechRec) {
      if (onError) onError("Voice mic not supported in this browser — use Chrome/Edge or type below.");
      return null;
    }
    VD.stopListening();
    const rec = new SpeechRec();
    rec.lang = lang || "en-IN";
    rec.continuous = false;
    rec.interimResults = true;
    rec.maxAlternatives = 1;

    let finalSent = false;
    rec.onresult = (event) => {
      let interim = "";
      let finalTxt = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const res = event.results[i];
        if (res.isFinal) finalTxt += res[0].transcript;
        else interim += res[0].transcript;
      }
      if (interim && onInterim) onInterim(interim.trim());
      if (finalTxt && !finalSent) {
        finalSent = true;
        if (onFinal) onFinal(finalTxt.trim());
      }
    };
    rec.onerror = (ev) => {
      if (onError && ev.error !== "aborted" && ev.error !== "no-speech") {
        onError(ev.error === "not-allowed"
          ? "Microphone permission denied. Click Allow in browser bar or type below."
          : "Mic error: " + ev.error);
      }
    };
    rec.onend = () => {
      if (currentRecognition === rec) currentRecognition = null;
      if (onEnd) onEnd();
    };
    try {
      rec.start();
      currentRecognition = rec;
    } catch (err) {
      if (onError) onError("Could not start microphone.");
    }
    return rec;
  };

  VD.stopListening = function () {
    if (currentRecognition) {
      try { currentRecognition.stop(); } catch (e) {}
      currentRecognition = null;
    }
  };

  function ensureAudioCtx() {
    if (!audioCtx && VD.voiceSupport.audio) {
      const AC = global.AudioContext || global.webkitAudioContext;
      audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  /**
   * Gentle dialing ringtone chime using Web Audio API (no external audio file)
   */
  VD.playRingChime = function () {
    try {
      const ctx = ensureAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      [440, 480].forEach((freq) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(0.04, now + 0.04);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.48);
      });
    } catch (e) {}
  };

  /**
   * Synthesized warm ambient room tone (Office / Call Center / Cafe)
   */
  VD.startAmbient = function (mode, volume) {
    VD.stopAmbient();
    if (!mode || mode === "quiet") return;
    try {
      const ctx = ensureAudioCtx();
      if (!ctx) return;
      const bufferSize = ctx.sampleRate * 2;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        // Brown/pink warm noise feels natural like a quiet room/office
        data[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = data[i];
        data[i] *= mode === "cafe" ? 2.8 : 2.1;
      }
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = mode === "office" ? 420 : mode === "call_center" ? 720 : 950;

      const gain = ctx.createGain();
      gain.gain.value = Math.min(0.28, Math.max(0.01, Number(volume) || 0.12)) * 0.4;

      source.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      source.start();

      ambientNode = source;
      ambientGain = gain;
    } catch (e) {}
  };

  VD.stopAmbient = function () {
    if (ambientNode) {
      try { ambientNode.stop(); } catch (e) {}
      try { ambientNode.disconnect(); } catch (e) {}
      ambientNode = null;
    }
    ambientGain = null;
  };

  VD.startRecording = async function () {
    if (!VD.voiceSupport.recorder || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return false;
    try {
      mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      recordedChunks = [];
      mediaRecorder = new MediaRecorder(mediaStream);
      mediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) recordedChunks.push(e.data);
      };
      mediaRecorder.start();
      return true;
    } catch (e) {
      return false;
    }
  };

  VD.stopRecording = function () {
    return new Promise((resolve) => {
      if (!mediaRecorder) { resolve(null); return; }
      const mr = mediaRecorder;
      mediaRecorder = null;
      mr.onstop = () => {
        try {
          if (mediaStream) {
            mediaStream.getTracks().forEach((t) => t.stop());
            mediaStream = null;
          }
          if (!recordedChunks.length) { resolve(null); return; }
          const blob = new Blob(recordedChunks, { type: "audio/webm" });
          resolve(URL.createObjectURL(blob));
        } catch (e) {
          resolve(null);
        }
      };
      try { mr.stop(); } catch (e) { resolve(null); }
    });
  };
})(window);

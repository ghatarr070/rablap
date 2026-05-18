<!DOCTYPE html>
<html lang="nl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#D85A30">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="RapLab">
<link rel="manifest" href="manifest.json">
<link rel="apple-touch-icon" href="icons/icon-192.png">
<title>RapLab Studio</title>
<style>
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Mono:wght@400;500&display=swap');

:root {
  --bg: #0a0a0a;
  --bg2: #141414;
  --bg3: #1e1e1e;
  --border: rgba(255,255,255,0.08);
  --border2: rgba(255,255,255,0.15);
  --text: #f0f0f0;
  --text2: #888;
  --text3: #555;
  --accent: #D85A30;
  --accent2: #993C1D;
  --accent-bg: rgba(216,90,48,0.12);
  --green: #1D9E75;
  --purple: #7F77DD;
  --radius: 12px;
  --radius-sm: 8px;
}

* { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }

html, body {
  background: var(--bg);
  color: var(--text);
  font-family: -apple-system, 'Helvetica Neue', sans-serif;
  height: 100%;
  overflow: hidden;
  user-select: none;
}

.app {
  display: flex;
  flex-direction: column;
  height: 100dvh;
  max-width: 500px;
  margin: 0 auto;
}

/* HEADER */
.header {
  padding: env(safe-area-inset-top, 12px) 16px 12px;
  padding-top: calc(env(safe-area-inset-top, 0px) + 12px);
  border-bottom: 0.5px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-shrink: 0;
  background: var(--bg);
}

.logo {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 26px;
  letter-spacing: 2px;
  color: var(--text);
  line-height: 1;
}
.logo span { color: var(--accent); }
.logo small {
  font-family: -apple-system, sans-serif;
  font-size: 11px;
  font-weight: 400;
  color: var(--text2);
  letter-spacing: 0;
  margin-left: 4px;
}

.beat-indicator {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  color: var(--text2);
  font-family: 'DM Mono', monospace;
}

.bpm-dot {
  width: 7px; height: 7px;
  border-radius: 50%;
  background: var(--text3);
  transition: background .15s;
}
.bpm-dot.pulse { animation: bpmpulse .3s ease; background: var(--accent); }
@keyframes bpmpulse { 0%{transform:scale(1.8);opacity:1} 100%{transform:scale(1);opacity:1} }

/* TABS */
.tabs {
  display: flex;
  border-bottom: 0.5px solid var(--border);
  flex-shrink: 0;
  background: var(--bg);
}

.tab {
  flex: 1;
  padding: 10px 4px 8px;
  text-align: center;
  cursor: pointer;
  font-size: 10px;
  font-weight: 500;
  color: var(--text3);
  letter-spacing: 0.5px;
  text-transform: uppercase;
  border-bottom: 2px solid transparent;
  transition: all .2s;
}
.tab.active { color: var(--accent); border-bottom-color: var(--accent); }
.tab-icon { font-size: 18px; display: block; margin-bottom: 2px; }

/* SCROLL CONTENT */
.tab-content {
  display: none;
  flex: 1;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  padding: 16px;
  gap: 16px;
  flex-direction: column;
}
.tab-content.active { display: flex; }

/* SECTION */
.sec-label {
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  color: var(--text3);
  margin-bottom: 8px;
}

/* BEAT GRID */
.beats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
}

.beat-card {
  background: var(--bg2);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 10px 4px 8px;
  text-align: center;
  cursor: pointer;
  transition: all .15s;
  -webkit-tap-highlight-color: transparent;
}
.beat-card:active { transform: scale(0.95); }
.beat-card.on {
  border-color: var(--accent);
  background: var(--accent-bg);
}
.beat-card .bi { font-size: 20px; }
.beat-card .bn { font-size: 9px; font-weight: 600; color: var(--text2); margin-top: 4px; }
.beat-card .bb { font-size: 8px; color: var(--text3); font-family: 'DM Mono', monospace; }
.beat-card.on .bn { color: var(--accent); }
.beat-card.on .bb { color: var(--accent2); }

/* VISUALIZER */
.viz { display: flex; align-items: flex-end; gap: 2px; height: 20px; }
.vb { width: 4px; background: var(--accent); border-radius: 2px; opacity: 0; transition: opacity .3s; }
.viz.active .vb { opacity: 0.7; }
.vb:nth-child(1){height:40%;animation:wv 1s 0s infinite ease-in-out}
.vb:nth-child(2){height:70%;animation:wv 1s .1s infinite ease-in-out}
.vb:nth-child(3){height:100%;animation:wv 1s .2s infinite ease-in-out}
.vb:nth-child(4){height:60%;animation:wv 1s .3s infinite ease-in-out}
.vb:nth-child(5){height:80%;animation:wv 1s .4s infinite ease-in-out}
.vb:nth-child(6){height:45%;animation:wv 1s .5s infinite ease-in-out}
.vb:nth-child(7){height:90%;animation:wv 1s .6s infinite ease-in-out}
.vb:nth-child(8){height:55%;animation:wv 1s .7s infinite ease-in-out}
@keyframes wv{0%,100%{transform:scaleY(.4)}50%{transform:scaleY(1)}}

/* PLAY ROW */
.play-row {
  display: flex;
  align-items: center;
  gap: 10px;
  background: var(--bg2);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 10px 12px;
}

.play-btn {
  background: var(--accent);
  color: #fff;
  border: none;
  border-radius: var(--radius-sm);
  padding: 9px 16px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: opacity .15s;
}
.play-btn:active { opacity: .7; transform: scale(0.97); }

.beat-meta { flex: 1; }
.beat-name-display { font-size: 13px; font-weight: 600; color: var(--text); }
.beat-bpm-display { font-size: 11px; color: var(--text2); font-family: 'DM Mono', monospace; }

/* VOLUME */
.vol-row {
  display: flex;
  align-items: center;
  gap: 10px;
}
.vol-row label { font-size: 11px; color: var(--text2); min-width: 60px; }
.vol-row input[type=range] {
  flex: 1;
  -webkit-appearance: none;
  height: 3px;
  background: var(--bg3);
  border-radius: 2px;
  outline: none;
}
.vol-row input[type=range]::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 16px; height: 16px;
  border-radius: 50%;
  background: var(--accent);
  cursor: pointer;
}
.vol-val { font-size: 11px; color: var(--text3); font-family: 'DM Mono', monospace; min-width: 28px; }

/* CHIPS */
.chips { display: flex; flex-wrap: wrap; gap: 6px; min-height: 32px; }
.chip {
  display: flex; align-items: center; gap: 5px;
  background: var(--bg2); border: 1px solid var(--border);
  border-radius: 20px; padding: 5px 10px;
  font-size: 12px; color: var(--text);
}
.chip-rm {
  background: none; border: none; cursor: pointer;
  color: var(--text3); font-size: 14px; line-height: 1;
  padding: 0 2px;
}
.chip-rm:active { color: var(--accent); }

.inp-row { display: flex; gap: 8px; }
.inp-row input {
  flex: 1; border: 1px solid var(--border);
  border-radius: var(--radius-sm); padding: 10px 12px;
  font-size: 14px; background: var(--bg2); color: var(--text);
  -webkit-appearance: none; outline: none;
}
.inp-row input:focus { border-color: var(--accent); }
.inp-row input::placeholder { color: var(--text3); }

.add-btn {
  background: none; border: 1px solid var(--accent);
  color: var(--accent); border-radius: var(--radius-sm);
  padding: 10px 14px; font-size: 13px; font-weight: 600;
  cursor: pointer; white-space: nowrap;
}
.add-btn:active { background: var(--accent-bg); }

/* SELECTS */
.row2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
select {
  width: 100%; background: var(--bg2); border: 1px solid var(--border);
  color: var(--text); border-radius: var(--radius-sm);
  padding: 9px 10px; font-size: 12px; -webkit-appearance: none; outline: none;
}

/* BUTTONS */
.primary-btn {
  background: var(--accent); color: #fff; border: none;
  border-radius: var(--radius); padding: 14px;
  font-size: 15px; font-weight: 700; cursor: pointer;
  width: 100%; display: flex; align-items: center; justify-content: center; gap: 8px;
  letter-spacing: 0.5px; transition: opacity .15s;
}
.primary-btn:active { opacity: .75; transform: scale(0.98); }
.primary-btn:disabled { opacity: .4; cursor: not-allowed; }

.purple-btn {
  background: var(--purple); color: #fff; border: none;
  border-radius: var(--radius); padding: 14px;
  font-size: 15px; font-weight: 700; cursor: pointer;
  width: 100%; display: flex; align-items: center; justify-content: center; gap: 8px;
  letter-spacing: 0.5px; transition: opacity .15s;
}
.purple-btn:active { opacity: .75; transform: scale(0.98); }
.purple-btn:disabled { opacity: .4; }

.green-btn {
  background: var(--green); color: #fff; border: none;
  border-radius: var(--radius); padding: 14px;
  font-size: 15px; font-weight: 700; cursor: pointer;
  width: 100%; display: flex; align-items: center; justify-content: center; gap: 8px;
  text-decoration: none; transition: opacity .15s;
}
.green-btn:active { opacity: .75; }

/* LYRICS OUTPUT */
.lyrics-panel {
  background: var(--bg2); border: 1px solid var(--border);
  border-radius: var(--radius); overflow: hidden;
}
.lyrics-hdr {
  padding: 10px 14px; border-bottom: 0.5px solid var(--border);
  display: flex; align-items: center; justify-content: space-between;
}
.lyrics-hdr-title { font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; color: var(--text2); }
.copy-btn {
  background: none; border: 1px solid var(--border);
  border-radius: 6px; padding: 4px 10px;
  font-size: 11px; color: var(--text2); cursor: pointer;
}
.copy-btn:active { border-color: var(--accent); color: var(--accent); }
.lyrics-body {
  padding: 14px; font-family: 'DM Mono', monospace;
  font-size: 12px; line-height: 2; color: var(--text);
  white-space: pre-wrap; max-height: 40vh; overflow-y: auto;
}

/* RECORDING */
.waveform {
  height: 56px; background: var(--bg2); border: 1px solid var(--border);
  border-radius: var(--radius); display: flex; align-items: center;
  justify-content: center; gap: 2px; overflow: hidden; position: relative;
}
.wf-bar {
  width: 3px; background: var(--accent); border-radius: 2px;
  height: 4px; transition: height .08s ease;
}
.wf-idle { font-size: 11px; color: var(--text3); }

.rec-status {
  text-align: center; font-size: 12px;
  color: #E24B4A; font-family: 'DM Mono', monospace;
  display: flex; align-items: center; justify-content: center; gap: 6px;
}
.rdot {
  width: 7px; height: 7px; border-radius: 50%;
  background: #E24B4A; animation: rdp 1s infinite;
}
@keyframes rdp { 0%,100%{opacity:1} 50%{opacity:.2} }

.red-btn {
  background: #E24B4A; color: #fff; border: none;
  border-radius: var(--radius); padding: 14px;
  font-size: 15px; font-weight: 700; cursor: pointer;
  width: 100%; display: flex; align-items: center; justify-content: center; gap: 8px;
}
.red-btn:active { opacity: .75; transform: scale(0.98); }

.ghost-btn {
  background: none; color: var(--text); border: 1px solid var(--border);
  border-radius: var(--radius); padding: 13px;
  font-size: 14px; font-weight: 600; cursor: pointer;
  width: 100%; display: flex; align-items: center; justify-content: center; gap: 8px;
}
.ghost-btn:active { background: var(--bg3); }

/* MIX INFO BOX */
.info-box {
  background: var(--bg2); border: 1px solid var(--border);
  border-radius: var(--radius); padding: 12px 14px;
  font-size: 12px; color: var(--text2); line-height: 1.7;
}
.status-line {
  font-size: 12px; color: var(--text2);
  font-family: 'DM Mono', monospace;
  text-align: center; padding: 4px;
}

/* LOADING DOTS */
.dots { display: inline-flex; gap: 3px; align-items: center; }
.dots span {
  width: 5px; height: 5px; border-radius: 50%; background: currentColor;
  animation: db 1.2s infinite;
}
.dots span:nth-child(2){animation-delay:.2s}
.dots span:nth-child(3){animation-delay:.4s}
@keyframes db{0%,80%,100%{transform:scale(.5);opacity:.4}40%{transform:scale(1);opacity:1}}

/* INSTALL BANNER */
.install-banner {
  display: none;
  background: var(--accent-bg); border: 1px solid var(--accent);
  border-radius: var(--radius-sm); padding: 10px 14px;
  font-size: 12px; color: var(--text);
  align-items: center; justify-content: space-between; gap: 10px;
  flex-shrink: 0; margin: 0 16px;
}
.install-banner.show { display: flex; }
.install-banner-txt { flex: 1; line-height: 1.4; }
.install-btn-sm {
  background: var(--accent); color: #fff; border: none;
  border-radius: 6px; padding: 6px 12px; font-size: 12px;
  font-weight: 600; cursor: pointer; white-space: nowrap;
}
</style>
</head>
<body>
<div class="app">
  <div class="header">
    <div>
      <div class="logo">RAP<span>LAB</span><small>Studio</small></div>
    </div>
    <div class="beat-indicator">
      <div class="bpm-dot" id="bpmDot"></div>
      <span id="bpmLabel">—</span>
    </div>
  </div>

  <div class="install-banner" id="installBanner">
    <div class="install-banner-txt">📲 Voeg RapLab toe aan je homescreen voor de beste ervaring</div>
    <button class="install-btn-sm" id="installBtn">Installeer</button>
  </div>

  <div class="tabs">
    <div class="tab active" onclick="goTab('beat')"><span class="tab-icon">🎵</span>Beat</div>
    <div class="tab" onclick="goTab('lyrics')"><span class="tab-icon">✍️</span>Lyrics</div>
    <div class="tab" onclick="goTab('record')"><span class="tab-icon">🎤</span>Opnemen</div>
    <div class="tab" onclick="goTab('mix')"><span class="tab-icon">🎚️</span>Mix</div>
  </div>

  <!-- ====== BEAT TAB ====== -->
  <div class="tab-content active" id="tab-beat">
    <div>
      <div class="sec-label">Kies beat stijl</div>
      <div class="beats-grid">
        <div class="beat-card on" data-beat="trap" onclick="selBeat(this)"><div class="bi">🔥</div><div class="bn">Trap</div><div class="bb">140BPM</div></div>
        <div class="beat-card" data-beat="drill" onclick="selBeat(this)"><div class="bi">💀</div><div class="bn">Drill</div><div class="bb">145BPM</div></div>
        <div class="beat-card" data-beat="boombap" onclick="selBeat(this)"><div class="bi">🎹</div><div class="bn">Boom Bap</div><div class="bb">90BPM</div></div>
        <div class="beat-card" data-beat="afro" onclick="selBeat(this)"><div class="bi">🌍</div><div class="bn">Afro</div><div class="bb">105BPM</div></div>
        <div class="beat-card" data-beat="lofi" onclick="selBeat(this)"><div class="bi">🌙</div><div class="bn">Lo-Fi</div><div class="bb">80BPM</div></div>
        <div class="beat-card" data-beat="dancehall" onclick="selBeat(this)"><div class="bi">🇯🇲</div><div class="bn">Dancehall</div><div class="bb">100BPM</div></div>
        <div class="beat-card" data-beat="hard" onclick="selBeat(this)"><div class="bi">⚡</div><div class="bn">Hard</div><div class="bb">160BPM</div></div>
        <div class="beat-card" data-beat="melodic" onclick="selBeat(this)"><div class="bi">🎵</div><div class="bn">Melodic</div><div class="bb">125BPM</div></div>
      </div>
    </div>

    <div class="play-row">
      <button class="play-btn" id="beatPlayBtn" onclick="toggleBeat()">▶ Speel</button>
      <div class="beat-meta">
        <div class="beat-name-display" id="beatNameDisplay">Trap</div>
        <div class="beat-bpm-display" id="beatBpmDisplay">140 BPM</div>
      </div>
      <div class="viz" id="viz">
        <div class="vb"></div><div class="vb"></div><div class="vb"></div>
        <div class="vb"></div><div class="vb"></div><div class="vb"></div>
        <div class="vb"></div><div class="vb"></div>
      </div>
    </div>

    <div>
      <div class="sec-label">Beat volume</div>
      <div class="vol-row">
        <label>Volume</label>
        <input type="range" min="0" max="100" value="70" step="1" id="beatVol" oninput="onBeatVol(this.value)">
        <span class="vol-val" id="beatVolVal">70</span>
      </div>
    </div>
  </div>

  <!-- ====== LYRICS TAB ====== -->
  <div class="tab-content" id="tab-lyrics">
    <div>
      <div class="sec-label">Woorden / thema's</div>
      <div class="chips" id="chips">
        <div class="chip">straat <button class="chip-rm" onclick="rmChip(this)">×</button></div>
        <div class="chip">hustle <button class="chip-rm" onclick="rmChip(this)">×</button></div>
        <div class="chip">respect <button class="chip-rm" onclick="rmChip(this)">×</button></div>
      </div>
    </div>
    <div class="inp-row">
      <input type="text" id="wIn" placeholder="woord of thema..." onkeydown="if(event.key==='Enter'){addChip();this.blur();}">
      <button class="add-btn" onclick="addChip()">+ Voeg toe</button>
    </div>
    <div class="row2">
      <div>
        <div class="sec-label">Taal</div>
        <select id="langSel">
          <option>Nederlands</option>
          <option>Engels</option>
          <option>Gemengd (NL/EN)</option>
        </select>
      </div>
      <div>
        <div class="sec-label">Structuur</div>
        <select id="strSel">
          <option>Vers + Hook</option>
          <option>2 Verzen + Hook</option>
          <option>Intro + Vers + Hook</option>
          <option>Freestyle</option>
        </select>
      </div>
    </div>
    <button class="primary-btn" id="genBtn" onclick="genLyrics()">🪄 Genereer lyrics</button>
    <div class="lyrics-panel" id="lyricsPanel" style="display:none">
      <div class="lyrics-hdr">
        <span class="lyrics-hdr-title">🎤 Jouw lyrics</span>
        <button class="copy-btn" id="copyBtn" onclick="copyLyrics()">Kopieer</button>
      </div>
      <div class="lyrics-body" id="lyricsOut"></div>
    </div>
  </div>

  <!-- ====== RECORD TAB ====== -->
  <div class="tab-content" id="tab-record">
    <div>
      <div class="sec-label">Waveform</div>
      <div class="waveform" id="waveform">
        <span class="wf-idle">Druk op opnemen om te starten</span>
      </div>
    </div>

    <div class="rec-status" id="recStatus" style="display:none">
      <div class="rdot"></div> Aan het opnemen...
    </div>

    <button class="red-btn" id="recStartBtn" onclick="startRec()">🎙 Start opname</button>
    <button class="ghost-btn" id="recStopBtn" onclick="stopRec()" style="display:none">⏹ Stop opname</button>

    <div id="recPlayArea" style="display:none">
      <button class="ghost-btn" onclick="playRec()">▶ Beluister opname</button>
    </div>

    <div>
      <div class="sec-label">Stem volume (bij mixen)</div>
      <div class="vol-row">
        <label>Volume</label>
        <input type="range" min="0" max="200" value="100" step="1" id="voiceVol" oninput="document.getElementById('vVolVal').textContent=this.value">
        <span class="vol-val" id="vVolVal">100</span>
      </div>
    </div>
  </div>

  <!-- ====== MIX TAB ====== -->
  <div class="tab-content" id="tab-mix">
    <div class="info-box">
      Zorg dat je:
      <br>① Een beat hebt geselecteerd (Beat tab)
      <br>② Je stem hebt opgenomen (Opnemen tab)
      <br><br>
      Dan mixen we beat + stem samen tot één downloadbare track. 🎧
    </div>

    <div class="status-line" id="mixStatus"></div>

    <button class="purple-btn" id="mixBtn" onclick="mixTracks()">🎚️ Mix beat + stem</button>

    <div id="dlArea" style="display:none">
      <div class="sec-label" style="margin-bottom:8px">Download jouw track</div>
      <a class="green-btn" id="dlLink" download="mijn-rap-track.wav">⬇️ Download track (WAV)</a>
    </div>
  </div>
</div>

<script>
// ── State ────────────────────────────────────────────
let beatPlaying = false, beatCtx = null, beatNodes = [], beatLoopTimer = null;
let selectedBeat = 'trap';
let voiceBlob = null, voiceUrl = null;
let mediaRec = null, recChunks = [], waveAnim = null;
let bpmPulseTimer = null;

const BPMS = {trap:140,drill:145,boombap:90,afro:105,lofi:80,dancehall:100,hard:160,melodic:125};
const NAMES = {trap:'Trap',drill:'Drill',boombap:'Boom Bap',afro:'Afro',lofi:'Lo-Fi',dancehall:'Dancehall',hard:'Hard',melodic:'Melodic'};

const PATTERNS = {
  trap:     {kick:[0,1,2,3],      snare:[0.5,1.5,2.5,3.5], hi:[0,.25,.5,.75,1,1.25,1.5,1.75,2,2.25,2.5,2.75,3,3.25,3.5,3.75]},
  drill:    {kick:[0,.75,1,2,2.75,3], snare:[0.5,1.5,2.5,3.5], hi:[0,.5,1,1.5,2,2.5,3,3.5]},
  boombap:  {kick:[0,1.5,2],      snare:[0.5,1.5,2.5,3.5], hi:[0,.5,1,1.5,2,2.5,3,3.5]},
  afro:     {kick:[0,.75,1.5,2.25,3], snare:[0.5,2.5],     hi:[0,.25,.5,.75,1,1.25,1.5,1.75,2,2.25,2.5,2.75,3,3.25,3.5,3.75]},
  lofi:     {kick:[0,2],          snare:[1,3],              hi:[0,.5,1,1.5,2,2.5,3,3.5]},
  dancehall:{kick:[0,.5,1,1.5,2,2.5,3,3.5], snare:[.75,1.75,2.75,3.75], hi:[0,1,2,3]},
  hard:     {kick:[0,.5,1,1.5,2,2.5,3,3.5], snare:[0.5,1.5,2.5,3.5],    hi:[0,.25,.5,.75,1,1.25,1.5,1.75,2,2.25,2.5,2.75,3,3.25,3.5,3.75]},
  melodic:  {kick:[0,2],          snare:[1,3],              hi:[0,.5,1,1.5,2,2.5,3,3.5]}
};

// ── Tabs ─────────────────────────────────────────────
function goTab(t) {
  const order = ['beat','lyrics','record','mix'];
  document.querySelectorAll('.tab').forEach((el,i) => el.classList.toggle('active', order[i]===t));
  document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
  document.getElementById('tab-'+t).classList.add('active');
}

// ── Beat selection ────────────────────────────────────
function selBeat(el) {
  document.querySelectorAll('.beat-card').forEach(b => b.classList.remove('on'));
  el.classList.add('on');
  selectedBeat = el.dataset.beat;
  document.getElementById('beatNameDisplay').textContent = NAMES[selectedBeat];
  document.getElementById('beatBpmDisplay').textContent = BPMS[selectedBeat] + ' BPM';
  if (beatPlaying) { stopBeat(); setTimeout(playBeat, 80); }
}

// ── BPM pulse ─────────────────────────────────────────
function startBpmPulse() {
  stopBpmPulse();
  const bpm = BPMS[selectedBeat];
  const interval = (60 / bpm) * 1000;
  document.getElementById('bpmLabel').textContent = bpm + ' BPM';
  bpmPulseTimer = setInterval(() => {
    const d = document.getElementById('bpmDot');
    d.classList.remove('pulse');
    requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add('pulse')));
  }, interval);
}
function stopBpmPulse() {
  clearInterval(bpmPulseTimer);
  document.getElementById('bpmLabel').textContent = '—';
  document.getElementById('bpmDot').classList.remove('pulse');
}

// ── Beat engine ───────────────────────────────────────
function getCtx() {
  if (!beatCtx) beatCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (beatCtx.state === 'suspended') beatCtx.resume();
  return beatCtx;
}

function noise(ctx, dur, freq, type, vol) {
  const sr = ctx.sampleRate;
  const buf = ctx.createBuffer(1, Math.ceil(dur * sr), sr);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
  const src = ctx.createBufferSource(); src.buffer = buf;
  const f = ctx.createBiquadFilter();
  f.type = type === 'kick' ? 'lowpass' : 'highpass';
  f.frequency.value = freq;
  const g = ctx.createGain(); g.gain.value = vol;
  src.connect(f); f.connect(g); g.connect(ctx.destination);
  return { src, g };
}

function scheduleBar(ctx, t, beat, vol) {
  const bpm = BPMS[beat];
  const step = 60 / bpm;
  const pat = PATTERNS[beat] || PATTERNS.trap;
  const nodes = [];

  pat.kick.forEach(s => nodes.push(noise(ctx, 0.3, 200, 'kick', vol * 0.9)));
  pat.kick.forEach((s, i) => { nodes[i].src.start(t + s * step); nodes[i].src.stop(t + s * step + 0.3); });

  const so = pat.kick.length;
  pat.snare.forEach(s => nodes.push(noise(ctx, 0.15, 2000, 'snare', vol * 0.6)));
  pat.snare.forEach((s, i) => { nodes[so + i].src.start(t + s * step); nodes[so + i].src.stop(t + s * step + 0.15); });

  const ho = so + pat.snare.length;
  pat.hi.forEach(s => nodes.push(noise(ctx, 0.05, 8000, 'hi', vol * 0.35)));
  pat.hi.forEach((s, i) => { nodes[ho + i].src.start(t + s * step); nodes[ho + i].src.stop(t + s * step + 0.05); });

  if (beat === 'melodic' || beat === 'lofi') {
    [261, 329, 392, 440].forEach((fr, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain(); g.gain.value = vol * 0.3;
      g.gain.setValueAtTime(vol * 0.3, t + i * step);
      g.gain.exponentialRampToValueAtTime(0.001, t + i * step + 0.5);
      o.type = 'sine'; o.frequency.value = fr;
      o.connect(g); g.connect(ctx.destination);
      o.start(t + i * step); o.stop(t + i * step + 0.6);
      nodes.push({ src: o, g });
    });
  }

  return nodes;
}

function playBeat() {
  const ctx = getCtx();
  const vol = parseInt(document.getElementById('beatVol').value) / 100;
  const bpm = BPMS[selectedBeat];
  const barDur = 4 * (60 / bpm);

  let t = ctx.currentTime + 0.05;
  beatNodes = [...scheduleBar(ctx, t, selectedBeat, vol)];

  beatLoopTimer = setInterval(() => {
    t += barDur;
    beatNodes.push(...scheduleBar(ctx, t, selectedBeat, vol));
  }, (barDur - 0.1) * 1000);

  beatPlaying = true;
  document.getElementById('beatPlayBtn').textContent = '⏸ Pause';
  document.getElementById('viz').classList.add('active');
  startBpmPulse();
}

function stopBeat() {
  clearInterval(beatLoopTimer);
  beatNodes.forEach(n => { try { n.src.stop(); } catch (e) {} });
  beatNodes = [];
  beatPlaying = false;
  document.getElementById('beatPlayBtn').textContent = '▶ Speel';
  document.getElementById('viz').classList.remove('active');
  stopBpmPulse();
}

function toggleBeat() { beatPlaying ? stopBeat() : playBeat(); }

function onBeatVol(v) {
  document.getElementById('beatVolVal').textContent = v;
}

// ── Lyrics ────────────────────────────────────────────
function addChip() {
  const v = document.getElementById('wIn').value.trim();
  if (!v) return;
  const c = document.createElement('div');
  c.className = 'chip';
  c.innerHTML = v + ' <button class="chip-rm" onclick="rmChip(this)">×</button>';
  document.getElementById('chips').appendChild(c);
  document.getElementById('wIn').value = '';
}
function rmChip(b) { b.parentElement.remove(); }

async function genLyrics() {
  const words = Array.from(document.querySelectorAll('.chip')).map(c => c.textContent.replace('×','').trim());
  if (!words.length) { alert('Voeg eerst woorden toe!'); return; }
  const lang = document.getElementById('langSel').value;
  const str = document.getElementById('strSel').value;
  const btn = document.getElementById('genBtn');

  btn.disabled = true;
  btn.innerHTML = '<div class="dots"><span></span><span></span><span></span></div>';
  document.getElementById('lyricsPanel').style.display = 'block';
  document.getElementById('lyricsOut').textContent = '✍️ Schrijven...';

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        messages: [{
          role: 'user',
          content: `Je bent een professionele rapper. Schrijf een rap in ${lang} met structuur: ${str}. Beat: ${NAMES[selectedBeat]} ${BPMS[selectedBeat]}BPM. Thema's: ${words.join(', ')}. Gebruik rijm, zet secties in [HOOFDLETTERS]. Alleen de songtekst, geen uitleg of commentaar.`
        }]
      })
    });
    const data = await res.json();
    document.getElementById('lyricsOut').textContent = data.content?.[0]?.text || 'Er ging iets mis.';
  } catch(e) {
    document.getElementById('lyricsOut').textContent = '❌ Fout. Controleer internet en probeer opnieuw.';
  }

  btn.disabled = false;
  btn.innerHTML = '🔄 Opnieuw genereren';
}

function copyLyrics() {
  navigator.clipboard.writeText(document.getElementById('lyricsOut').textContent).then(() => {
    const b = document.getElementById('copyBtn');
    b.textContent = '✓ Gekopieerd!';
    setTimeout(() => b.textContent = 'Kopieer', 2000);
  });
}

// ── Recording ─────────────────────────────────────────
async function startRec() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mediaRec = new MediaRecorder(stream);
    recChunks = [];
    mediaRec.ondataavailable = e => recChunks.push(e.data);
    mediaRec.onstop = () => {
      voiceBlob = new Blob(recChunks, { type: 'audio/webm' });
      voiceUrl = URL.createObjectURL(voiceBlob);
      clearInterval(waveAnim);
      const wf = document.getElementById('waveform');
      wf.innerHTML = '<span class="wf-idle">✅ Opname klaar</span>';
      document.getElementById('recStatus').style.display = 'none';
      document.getElementById('recPlayArea').style.display = 'block';
    };
    mediaRec.start();

    // waveform animation
    const wf = document.getElementById('waveform');
    wf.innerHTML = '';
    const bars = Array.from({length: 24}, () => {
      const b = document.createElement('div'); b.className = 'wf-bar'; wf.appendChild(b); return b;
    });
    waveAnim = setInterval(() => bars.forEach(b => b.style.height = Math.round(4 + Math.random() * 42) + 'px'), 90);

    document.getElementById('recStartBtn').style.display = 'none';
    document.getElementById('recStopBtn').style.display = 'flex';
    document.getElementById('recStatus').style.display = 'flex';
  } catch(e) {
    alert('Microfoon toegang geweigerd. Geef toestemming in je browser instellingen.');
  }
}

function stopRec() {
  if (mediaRec && mediaRec.state !== 'inactive') mediaRec.stop();
  document.getElementById('recStopBtn').style.display = 'none';
  document.getElementById('recStartBtn').style.display = 'flex';
}

function playRec() {
  if (voiceUrl) new Audio(voiceUrl).play();
}

// ── Mixing ────────────────────────────────────────────
async function mixTracks() {
  if (!voiceBlob) { alert('Neem eerst je stem op via de Opnemen tab!'); return; }
  const btn = document.getElementById('mixBtn');
  const status = document.getElementById('mixStatus');
  btn.disabled = true;
  btn.innerHTML = '<div class="dots"><span></span><span></span><span></span></div>';
  document.getElementById('dlArea').style.display = 'none';

  try {
    status.textContent = '⏳ Audio verwerken...';
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const bVol = parseInt(document.getElementById('beatVol').value) / 100;
    const vVol = parseInt(document.getElementById('voiceVol').value) / 100;
    const bpm = BPMS[selectedBeat];
    const beat = selectedBeat;

    const arrBuf = await voiceBlob.arrayBuffer();
    const voiceDec = await ctx.decodeAudioData(arrBuf);
    const dur = voiceDec.duration;
    const sr = ctx.sampleRate;
    const frames = Math.ceil(dur * sr);

    const offline = new OfflineAudioContext(2, frames, sr);

    // Voice
    const vSrc = offline.createBufferSource(); vSrc.buffer = voiceDec;
    const vGain = offline.createGain(); vGain.gain.value = vVol;
    vSrc.connect(vGain); vGain.connect(offline.destination);
    vSrc.start(0);

    // Beat
    const step = 60 / bpm;
    const pat = PATTERNS[beat] || PATTERNS.trap;

    function addNoise(t, dur, freq, type, vol) {
      const buf = offline.createBuffer(1, Math.ceil(dur * sr), sr);
      const d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random()*2-1)*(1-i/d.length);
      const src = offline.createBufferSource(); src.buffer = buf;
      const f = offline.createBiquadFilter();
      f.type = type === 'kick' ? 'lowpass' : 'highpass'; f.frequency.value = freq;
      const g = offline.createGain(); g.gain.value = vol * bVol;
      src.connect(f); f.connect(g); g.connect(offline.destination);
      src.start(t);
    }

    let t = 0;
    while (t < dur) {
      pat.kick.forEach(s => addNoise(t + s*step, 0.3, 200, 'kick', 0.9));
      pat.snare.forEach(s => addNoise(t + s*step, 0.15, 2000, 'snare', 0.6));
      pat.hi.forEach(s => addNoise(t + s*step, 0.05, 8000, 'hi', 0.35));
      t += 4 * step;
    }

    status.textContent = '🎚️ Renderen...';
    const rendered = await offline.startRendering();

    status.textContent = '💾 Opslaan...';
    const wav = toWav(rendered);
    const url = URL.createObjectURL(wav);
    document.getElementById('dlLink').href = url;
    document.getElementById('dlArea').style.display = 'block';
    status.textContent = '✅ Mix klaar! Download hieronder.';
  } catch(e) {
    status.textContent = '❌ Fout: ' + e.message;
    console.error(e);
  }

  btn.disabled = false;
  btn.innerHTML = '🔄 Opnieuw mixen';
}

function toWav(buf) {
  const nc = buf.numberOfChannels, sr = buf.sampleRate;
  const dataSize = buf.length * nc * 2;
  const ab = new ArrayBuffer(44 + dataSize);
  const v = new DataView(ab);
  const ws = (o, s) => { for (let i=0;i<s.length;i++) v.setUint8(o+i, s.charCodeAt(i)); };
  ws(0,'RIFF'); v.setUint32(4,36+dataSize,true); ws(8,'WAVE'); ws(12,'fmt ');
  v.setUint32(16,16,true); v.setUint16(20,1,true); v.setUint16(22,nc,true);
  v.setUint32(24,sr,true); v.setUint32(28,sr*nc*2,true);
  v.setUint16(32,nc*2,true); v.setUint16(34,16,true); ws(36,'data'); v.setUint32(40,dataSize,true);
  let off = 44;
  for (let i=0;i<buf.length;i++) {
    for (let c=0;c<nc;c++) {
      const s = Math.max(-1,Math.min(1,buf.getChannelData(c)[i]));
      v.setInt16(off, s<0?s*0x8000:s*0x7FFF, true); off+=2;
    }
  }
  return new Blob([ab], {type:'audio/wav'});
}

// ── PWA Install ───────────────────────────────────────
let deferredPrompt = null;

window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  deferredPrompt = e;
  document.getElementById('installBanner').classList.add('show');
});

document.getElementById('installBtn').addEventListener('click', async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  const { outcome } = await deferredPrompt.userChoice;
  deferredPrompt = null;
  document.getElementById('installBanner').classList.remove('show');
});

window.addEventListener('appinstalled', () => {
  document.getElementById('installBanner').classList.remove('show');
});

// ── Service Worker ────────────────────────────────────
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(e => console.log('SW:', e));
  });
}
</script>
</body>
</html>


// Alex's Hybrid — Single-file JavaScript app (enhanced).
// Include from a tiny index.html shell. No images used.

(function(){
  /* -------------------- STYLE -------------------- */
  const STYLE = `
:root{
  --bg:#0f1115; --card:#171a21; --ink:#e9ecf1; --muted:#a7b0bd;
  --brand:#4da3ff; --accent:#62e0a6; --warn:#ffb84d; --danger:#ff6b6b;
  --line:#242a34;
}
*{box-sizing:border-box}
html,body{height:100%}
body{ margin:0; background:var(--bg); color:var(--ink);
  font-family: system-ui,-apple-system,Segoe UI,Roboto,Inter,Helvetica,Arial,sans-serif; }
.container{max-width:960px;margin:0 auto;padding:18px}
header{display:flex;align-items:center;gap:12px;margin-bottom:12px}
h1{font-size:24px;margin:0}
.badge{padding:4px 10px;border-radius:999px;background:var(--card);color:var(--muted);border:1px solid var(--line);font-size:12px}
.controls{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0 16px}
select,button,input[type="number"],input[type="text"]{
  background:var(--card); color:var(--ink); border:1px solid var(--line);
  border-radius:10px; padding:10px 12px; font-size:14px;
}
button{cursor:pointer}
button.primary{background:var(--brand); color:#061525; border:none}
button.success{background:var(--accent); color:#062016; border:none}
button.warn{background:var(--warn); color:#221a00; border:none}
button.ghost{background:transparent;border:1px solid var(--line)}
.row{display:flex;gap:12px;flex-wrap:wrap}
.card{ background:var(--card); border:1px solid var(--line); border-radius:14px; padding:14px; margin:10px 0; position:relative}
.card h3{margin:0 0 6px 0}
.kv{color:var(--muted); font-size:13px}
.tags{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}
.tag{font-size:11px;color:var(--muted);border:1px solid var(--line);padding:3px 8px;border-radius:999px}
.actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
.grid{display:grid;grid-template-columns:1fr;gap:10px}
@media(min-width:760px){.grid{grid-template-columns:1fr 1fr}}
.progress{ height:10px;background:#0b0d12;border-radius:999px;overflow:hidden;border:1px solid var(--line) }
.progress>div{height:100%;background:linear-gradient(90deg,var(--brand),#7bd0ff);width:0%}
.small{font-size:12px;color:var(--muted)}
footer{opacity:.7;font-size:12px;margin:24px 0 10px}
hr{border:0;border-top:1px solid var(--line);margin:16px 0}
.toggle{margin-left:auto}
.note{width:100%;background:#0e1218;border:1px dashed var(--line);color:var(--ink);padding:10px;border-radius:10px}
.card.current{outline:2px solid var(--brand)}
.timer-big{font-size:28px;font-weight:700}
.modal{position:fixed;inset:0;background:rgba(0,0,0,.5);display:none;align-items:center;justify-content:center;padding:20px;z-index:1000}
.modal .sheet{background:var(--card);border:1px solid var(--line);border-radius:16px;max-width:640px;width:100%;padding:16px}
.modal header{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}
.modal input{width:100%;margin-bottom:8px}
.list{max-height:320px;overflow:auto;border:1px solid var(--line);border-radius:12px}
.list button{display:block;width:100%;text-align:left;padding:10px 12px;border:0;border-bottom:1px solid var(--line);background:transparent;color:var(--ink)}
.list button:last-child{border-bottom:0}
.x{cursor:pointer}
  `;

  /* -------------------- DATA -------------------- */
  const PLAN = {
    name: "Alex’s Hybrid",
    days: [
      { id:"Day 1 – Power + Lower", blocks: [
        { name:"Back Squat", sets:4, reps:"5", rest:90, tags:["Barbell","Quads"], swaps:["Front Squat","Goblet Squat"] },
        { name:"Romanian Deadlift", sets:4, reps:"8", rest:90, tags:["Barbell","Hinge"], swaps:["DB Romanian Deadlift","Good Morning"] },
        { name:"Bulgarian Split Squat", sets:3, reps:"10 / leg", rest:60, tags:["DB/BW","Quads/Glutes"], swaps:["Walking Lunge","Reverse Lunge"] },
        { name:"Box Jump", sets:3, reps:"8", rest:60, tags:["Plyo"], swaps:["Broad Jump","Jump Squat"] },
        { name:"Plank", sets:3, reps:"45s", rest:45, tags:["Core"], swaps:["Side Plank","Hollow Hold"] },
      ]},
      { id:"Day 2 – Push Focus", blocks: [
        { name:"Bench Press", sets:4, reps:"5", rest:120, tags:["Barbell","Chest"], swaps:["DB Bench Press","Push-Ups"] },
        { name:"Overhead Press", sets:4, reps:"6", rest:120, tags:["Barbell","Shoulders"], swaps:["Landmine Press","Incline Push-Ups"] },
        { name:"Dumbbell Incline Press", sets:3, reps:"10", rest:75, tags:["DB","Chest"], swaps:["Incline Barbell Press","Push-Ups"] },
        { name:"Medicine Ball Slam", sets:4, reps:"8", rest:60, tags:["Power"], swaps:["Kettlebell Swing","Push Press 8"] },
        { name:"Battle Rope Waves", sets:4, reps:"20s", rest:40, tags:["Conditioning"], swaps:["Sled Push","Row Erg Sprint 20s"] },
      ]},
      { id:"Day 3 – Athletic Conditioning", blocks: [
        { name:"Sled Push", sets:6, reps:"20–30m", rest:60, tags:["Field"], swaps:["Prowler Push","Hill Sprint 10–15s"] },
        { name:"Kettlebell Swing", sets:5, reps:"12", rest:60, tags:["Hinge"], swaps:["DB Swing","Hip Thrust"] },
        { name:"Burpees", sets:4, reps:"10", rest:45, tags:["Full body"], swaps:["Up-Downs (no push-up)","Row 150m Sprint"] },
        { name:"Hanging Leg Raise", sets:3, reps:"8–12", rest:45, tags:["Core"], swaps:["Captains Chair Knee Raise","Lying Leg Raise"] },
        { name:"Side Plank", sets:3, reps:"30s / side", rest:30, tags:["Core"], swaps:["Pallof Press Hold","Bird Dog Hold"] },
      ]},
      { id:"Day 4 – Pull Focus", blocks: [
        { name:"Pull-Ups", sets:5, reps:"AMRAP", rest:120, tags:["Bodyweight","Back"], swaps:["Chin-Ups","Lat Pulldown"] },
        { name:"Bent-Over Barbell Row", sets:4, reps:"6–8", rest:90, tags:["Barbell","Back"], swaps:["One-Arm DB Row","Chest-Supported Row"] },
        { name:"Seated Cable Row", sets:3, reps:"10", rest:75, tags:["Cable","Back"], swaps:["Machine Row","Inverted Row"] },
        { name:"Face Pull", sets:3, reps:"12–15", rest:60, tags:["Cable","Rear Delts"], swaps:["Rear Delt Fly","High Row"] },
        { name:"Farmer’s Carry", sets:4, reps:"30–40m", rest:60, tags:["Carry","Grip"], swaps:["Suitcase Carry","Trap Bar Carry"] },
      ]},
      { id:"Day 5 – Power Upper + Conditioning", blocks: [
        { name:"Jump Squat", sets:4, reps:"6", rest:60, tags:["Plyo"], swaps:["Box Jump","Broad Jump"] },
        { name:"Explosive Push-Ups", sets:4, reps:"5–6", rest:75, tags:["Power"], swaps:["Clap Push-Ups","DB Bench 10"] },
        { name:"Med Ball Overhead Throw", sets:4, reps:"6", rest:75, tags:["Power"], swaps:["MB Slam 10","Push Press 10"] },
        { name:"KB Clean & Press (each arm)", sets:3, reps:"8/arm", rest:90, tags:["KB","Total"], swaps:["DB Clean & Press 8/arm","Push Press 10"] },
        { name:"Mountain Climbers", sets:3, reps:"30s", rest:30, tags:["Core/Engine"], swaps:["SkiErg 20s","Row Erg Sprint 20s"] },
      ]}
    ]
  };

  // Minimal descriptions (can expand later)
  const DESC = {
    "Back Squat":"Bar on upper traps, brace, sit between hips, knees track over toes.",
    "Romanian Deadlift":"Hinge at hips, soft knees, bar skims thighs to below knees.",
    "Bulgarian Split Squat":"Back foot elevated, torso tall, front shin vertical at bottom.",
    "Box Jump":"Load hips/arms, jump softly onto box, stand tall to finish.",
    "Plank":"Elbows under shoulders, ribs down, glutes tight, straight line.",
    "Bench Press":"Feet planted, bar to mid‑chest, elbows ~45°, press to lockout.",
    "Overhead Press":"Bar from shoulders to overhead, head through, ribs down.",
    "Dumbbell Incline Press":"30–45° bench, DBs down to chest line, press up.",
    "Medicine Ball Slam":"Reach tall, slam by hinging hips and driving arms down.",
    "Battle Rope Waves":"Athletic stance, quick even waves, torso quiet.",
    "Sled Push":"Forward lean, neutral spine, short powerful steps.",
    "Kettlebell Swing":"Hinge, snap hips to float bell to chest height.",
    "Burpees":"Squat to hands, jump to plank, back to feet, small jump.",
    "Hanging Leg Raise":"Dead hang, raise straight legs without swinging.",
    "Side Plank":"Feet stacked, elbow under shoulder, hips high.",
    "Pull-Ups":"Overhand grip, chest to bar, control down.",
    "Bent-Over Barbell Row":"Hinge ~45°, pull to ribs, back stays flat.",
    "Seated Cable Row":"Tall torso, pull to ribs, squeeze shoulder blades.",
    "Face Pull":"Rope to eye line, elbows high, thumbs back.",
    "Farmer’s Carry":"Heavy bells at sides, tall posture, brisk walk.",
    "Jump Squat":"Quarter-squat and jump, land softly.",
    "Explosive Push-Ups":"Strong push, hands light/off floor, tight core.",
    "Med Ball Overhead Throw":"Dip then drive ball up/forward explosively.",
    "KB Clean & Press (each arm)":"Rack clean, press overhead, glutes tight.",
    "Mountain Climbers":"Plank; knees drive under chest, hips level."
  };

  /* -------------------- PERSIST -------------------- */
  const LS = {
    get(k, d=null){ try{ return JSON.parse(localStorage.getItem(k)) ?? d }catch(e){ return d }},
    set(k, v){ localStorage.setItem(k, JSON.stringify(v)); }
  };

  /* -------------------- MOUNT -------------------- */
  function mount(){
    // Inject style
    const style = document.createElement('style'); style.textContent = STYLE; document.head.appendChild(style);

    // Root container
    const root = document.createElement('div');
    root.className = 'container';
    root.innerHTML = `
      <header>
        <h1>Alex’s Hybrid</h1>
        <span class="badge">JS enhanced</span>
        <label class="toggle" style="margin-left:auto"><input id="themeToggle" type="checkbox"> Light</label>
      </header>
      <div class="controls">
        <select id="daySelect"></select>
        <button id="backExercise" class="ghost">← Back</button>
        <button id="nextExercise" class="ghost">Next →</button>
        <button id="startBtn" class="primary">Start Workout</button>
        <button id="finishBtn" class="ghost">Finish</button>
        <button id="resetBtn" class="ghost">Reset</button>
        <span class="badge" id="status">Ready</span>
      </div>
      <div id="workoutList" class="grid"></div>
      <div class="card">
        <h3>Timer</h3>
        <div class="row">
          <button id="workBtn" class="primary">Start Work</button>
          <button id="restBtn" class="warn">Start Rest</button>
          <button id="pauseBtn" class="ghost">Pause</button>
          <button id="resumeBtn" class="ghost">Resume</button>
          <button id="stopBtn" class="ghost">Stop</button>
          <span class="badge timer-big" id="clock">00:00</span>
        </div>
        <div class="progress"><div id="bar"></div></div>
        <div class="small" id="timerLabel">Idle</div>
        <div class="row" style="margin-top:8px">
          <label>Work (s): <input id="workSecs" type="number" value="45" min="1" style="width:80px"></label>
          <label>Rest (s): <input id="restSecs" type="number" value="60" min="1" style="width:80px"></label>
          <button id="soundToggle" class="ghost">🔔 Sound: On</button>
        </div>
      </div>

      <!-- Swap modal -->
      <div class="modal" id="swapModal">
        <div class="sheet">
          <header>
            <h3 id="swapTitle" style="margin:0;font-size:18px">Swap Exercise</h3>
            <span class="x" id="swapClose">✕</span>
          </header>
          <input id="swapSearch" type="text" placeholder="Search exercise…" />
          <div class="list" id="swapList"></div>
          <div class="row" style="margin-top:10px;justify-content:flex-end">
            <button id="swapRevert" class="ghost">↩︎ Revert to Original</button>
            <button id="swapApply" class="primary">Apply</button>
          </div>
        </div>
      </div>
      <footer>Swap with the modal (search + revert). Timer has 3‑2‑1 beeps. Progress, notes, theme, and sound are saved.</footer>
    `;
    document.body.appendChild(root);

    // Theme & sound from LS
    const themeOn = !!LS.get('themeLight', false);
    document.getElementById('themeToggle').checked = themeOn;
    applyTheme(themeOn);
    sound = !!LS.get('soundOn', true);
    document.getElementById('soundToggle').textContent = sound ? "🔔 Sound: On" : "🔕 Sound: Off";

    // Build day select
    const daySelect = document.getElementById('daySelect');
    PLAN.days.forEach((d,i)=> daySelect.innerHTML += `<option value="${i}">${d.id}</option>`);
    state.day = +LS.get('currentDay', 0);
    daySelect.value = state.day;
    daySelect.addEventListener('change', e => { state.day = +e.target.value; LS.set('currentDay', state.day); state.cursor=0; renderDay(); });

    renderDay();
    bindControls();
  }

  /* -------------------- STATE -------------------- */
  let sound = true;
  const state = { day:0, cursor:0, timer:null, remaining:0, total:0, paused:false, running:false };

  /* -------------------- RENDER -------------------- */
  function renderDay(){
    const list = document.getElementById('workoutList');
    const day = PLAN.days[state.day];
    list.innerHTML = '';
    const doneMap = LS.get(key('done'), {});
    const notesMap = LS.get(key('notes'), {});
    day.blocks.forEach((b, idx)=>{
      if(b.originalName == null) b.originalName = b.name; // store original
      const id = `ex-${idx}`;
      const card = document.createElement('div');
      card.className = 'card' + (state.cursor===idx ? ' current' : '');
      const descBtn = DESC[b.name] ? `<button class="ghost" data-action="desc" data-i="${idx}">?</button>` : '';
      card.innerHTML = `
        <h3>${b.name}</h3>
        <div class="kv">Sets: <b id="${id}-setsDone">${doneMap[idx]||0}</b> / ${b.sets}
           &nbsp; • &nbsp; Reps: <b>${b.reps}</b>
           &nbsp; • &nbsp; Rest: <b>${b.rest}s</b></div>
        <div class="tags">${b.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div>
        <div class="actions">
          <button class="success" data-action="set" data-i="${idx}">Set done</button>
          <button class="ghost" data-action="swap" data-i="${idx}">Swap</button>
          ${descBtn}
          <button class="ghost" data-action="note" data-i="${idx}">Notes</button>
          <span class="small" id="${id}-note">${notesMap[idx] ? "📝 "+notesMap[idx] : ""}</span>
        </div>
        <input type="hidden" id="${id}-count" value="${doneMap[idx]||0}" />
      `;
      list.appendChild(card);
    });

    list.onclick = (e)=>{
      const btn = e.target.closest('button'); if(!btn) return;
      const i = +btn.dataset.i;
      const ex = PLAN.days[state.day].blocks[i];
      const id = `ex-${i}`;
      if(btn.dataset.action==='set'){
        let v = +document.getElementById(`${id}-count`).value + 1;
        if(v>ex.sets) v = ex.sets;
        document.getElementById(`${id}-count`).value = v;
        document.getElementById(`${id}-setsDone`).textContent = v;
        persistDone(i, v);
        ding(880,0.06);
        if(v===ex.sets){ flash('Completed!'); if(i===state.cursor) nextExercise(); }
      }
      if(btn.dataset.action==='swap'){ openSwap(i); }
      if(btn.dataset.action==='note'){
        const txt = prompt('Add/edit note for this exercise:', notesMap[i]||'');
        persistNote(i, txt||'');
        document.getElementById(`${id}-note`).textContent = txt ? "📝 "+txt : "";
      }
      if(btn.dataset.action==='desc'){
        alert(DESC[ex.name]);
      }
    };
  }

  /* -------------------- SWAP MODAL -------------------- */
  function openSwap(i){
    const day = PLAN.days[state.day];
    const ex = day.blocks[i];
    const pool = Array.from(new Set(PLAN.days.flatMap(d=>d.blocks.flatMap(b=>[b.name,...(b.swaps||[]),b.originalName].filter(Boolean))))).sort();
    const modal = $('#swapModal'); const list = $('#swapList'); const search = $('#swapSearch');
    $('#swapTitle').textContent = `Swap "${ex.name}"`;
    modal.style.display='flex';
    let sel = null;
    function renderList(q=''){
      list.innerHTML='';
      pool.filter(n => n.toLowerCase().includes(q.toLowerCase())).forEach(n=>{
        const b = document.createElement('button'); b.textContent = n;
        b.onclick = ()=>{ sel = n; Array.from(list.children).forEach(x=>x.style.background='transparent'); b.style.background='rgba(255,255,255,0.06)'; };
        list.appendChild(b);
      });
    }
    renderList();
    search.oninput = ()=> renderList(search.value);
    $('#swapClose').onclick = ()=>{ modal.style.display='none'; };
    $('#swapRevert').onclick = ()=>{ ex.name = ex.originalName; modal.style.display='none'; renderDay(); };
    $('#swapApply').onclick = ()=>{ if(sel){ ex.name = sel; modal.style.display='none'; renderDay(); } };
  }

  /* -------------------- CURSOR NAV -------------------- */
  function nextExercise(){ const day = PLAN.days[state.day]; state.cursor = Math.min(day.blocks.length-1, state.cursor+1); renderDay(); }
  function prevExercise(){ state.cursor = Math.max(0, state.cursor-1); renderDay(); }

  /* -------------------- CONTROLS -------------------- */
  function bindControls(){
    $('#startBtn').onclick = ()=>{ flash('Workout started'); ding(700,0.1); };
    $('#finishBtn').onclick = ()=>{ flash('Workout finished'); ding(500,0.1); ding(800,0.12,90); };
    $('#resetBtn').onclick = resetDay;
    $('#backExercise').onclick = prevExercise;
    $('#nextExercise').onclick = nextExercise;

    $('#workBtn').onclick = ()=> startTimer(+val('workSecs')||45,'work');
    $('#restBtn').onclick = ()=> startTimer(+val('restSecs')||60,'rest');
    $('#pauseBtn').onclick = ()=>{ if(state.running){ state.paused=true; set('timerLabel','Paused'); } };
    $('#resumeBtn').onclick = ()=>{ if(state.running && state.paused){ state.paused=false; set('timerLabel','Resumed'); } };
    $('#stopBtn').onclick = stopTimer;

    $('#soundToggle').onclick = ()=>{
      sound = !sound;
      $('#soundToggle').textContent = sound ? "🔔 Sound: On" : "🔕 Sound: Off";
      LS.set('soundOn', sound);
    };

    $('#themeToggle').addEventListener('change', (e)=>{
      applyTheme(e.target.checked);
      LS.set('themeLight', e.target.checked);
    });
  }

  /* -------------------- TIMER -------------------- */
  function startTimer(seconds, mode){
    stopTimer();
    state.running=true; state.paused=false; state.remaining=seconds; state.total=seconds;
    set('timerLabel', mode==='work' ? 'Work interval running…' : 'Rest interval running…');
    tick(); state.timer = setInterval(tick, 1000);
  }
  function tick(){
    if(state.paused) return;
    if(state.remaining<=0){ stopTimer(); ding(660,0.08); ding(880,0.12,90); return; }
    state.remaining--;
    const mm = String(Math.floor(state.remaining/60)).padStart(2,'0');
    const ss = String(state.remaining%60).padStart(2,'0');
    set('clock', `${mm}:${ss}`);
    const p = Math.max(0, Math.min(100, 100*((state.total-state.remaining)/state.total)));
    $('#bar').style.width = p + '%';
    if(state.remaining<=3) ding(520 + state.remaining*30, 0.06);
  }
  function stopTimer(){
    if(state.timer) clearInterval(state.timer);
    state.timer=null; state.running=false;
    set('clock','00:00'); $('#bar').style.width='0%'; set('timerLabel','Idle');
  }

  /* -------------------- PERSIST HELPERS -------------------- */
  function key(s){ return `hybrid_${s}_day${state.day}`; }
  function persistDone(idx, v){
    const map = LS.get(key('done'), {}); map[idx]=v; LS.set(key('done'), map);
  }
  function persistNote(idx, txt){
    const map = LS.get(key('notes'), {}); if(txt) map[idx]=txt; else delete map[idx]; LS.set(key('notes'), map);
  }

  /* -------------------- UTILS -------------------- */
  function set(id, text){ const el = document.getElementById(id); if(el) el.textContent = text; }
  function val(id){ const el = document.getElementById(id); return el ? el.value : ''; }
  function flash(text){
    const s = $('#status');
    s.textContent = text; s.style.background = 'var(--accent)'; s.style.color = '#062016';
    setTimeout(()=>{ s.textContent='Ready'; s.style.background='var(--card)'; s.style.color='var(--muted)'; }, 1200);
  }
  function applyTheme(light){
    if(light){
      setCSS('--bg','#f6f7fb'); setCSS('--card','#ffffff'); setCSS('--ink','#0c1220'); setCSS('--muted','#566074'); setCSS('--line','#e6e8ef');
    }else{
      setCSS('--bg','#0f1115'); setCSS('--card','#171a21'); setCSS('--ink','#e9ecf1'); setCSS('--muted','#a7b0bd'); setCSS('--line','#242a34');
    }
  }
  function setCSS(k,v){ document.documentElement.style.setProperty(k,v); }

  /* ----- sound ----- */
  let AC=null;
  function ding(freq=880, dur=0.08, vol=60){
    if(!sound) return;
    try{
      AC = AC || new (window.AudioContext||window.webkitAudioContext)();
      const o = AC.createOscillator(); const g = AC.createGain();
      o.type='sine'; o.frequency.value=freq; g.gain.value=vol/100;
      o.connect(g).connect(AC.destination); o.start();
      setTimeout(()=>{ o.stop(); }, dur*1000);
    }catch(e){}
  }

  const $ = (sel)=>document.querySelector(sel);

  document.addEventListener('DOMContentLoaded', mount);
})();

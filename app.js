(()=>{const qs=window.QUESTIONS;
const lectureFiles = {
  1: 'lectures/chapter-01-introduction.pdf',
  2: 'lectures/chapter-02-iaas.pdf',
  3: 'lectures/chapter-03-paas.pdf',
  4: 'lectures/chapter-04-saas.pdf',
  5: 'lectures/chapter-05-cloud-native.pdf',
};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];const store={get(k,d){try{return JSON.parse(localStorage.getItem('cloudstudy.'+k))??d}catch{return d}},set(k,v){localStorage.setItem('cloudstudy.'+k,JSON.stringify(v))}};let selected={difficulty:['easy','medium','hard'],style:['fundamental','applied','scenario'],audience:['junior','senior','interview']},sessionSet='all',session=[],answers={},index=0,mode='practice',toastTimer;const dialog=$('#quizDialog'),info=$('#infoDialog');function notify(s){const t=$('#toast');t.textContent=s;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2100)}
const levels = ['easy', 'medium', 'hard'];
const selectedLectures = new Set();
const topicFilter = $('#topicFilter');
const lectureFilter = $('#lectureFilter');
const shortTitles = {1: 'Introduction', 2: 'IaaS', 3: 'PaaS', 4: 'SaaS', 5: 'Cloud Native'};
const chapterIds = [...new Set(qs.map(q => q.chapter))].sort((a, b) => a - b);

function setPressed(button, pressed) {
  button.classList.toggle('selected', pressed);
  button.setAttribute('aria-pressed', String(pressed));
}

function inLecture(q) {
  return !selectedLectures.size || selectedLectures.has(q.chapter);
}

function updateLectures() {
  for (const button of lectureFilter.querySelectorAll('button')) {
    const id = Number(button.dataset.lecture);
    setPressed(button, id ? selectedLectures.has(id) : !selectedLectures.size);
  }
  const previous = topicFilter.value;
  const topics = [...new Set(qs.filter(inLecture).map(q => q.topic))].sort();
  topicFilter.replaceChildren(new Option('All topics', 'all'));
  for (const topic of topics) topicFilter.add(new Option(topic, topic));
  if (topics.includes(previous)) topicFilter.value = previous;
  updateMatches();
}

for (const id of chapterIds) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'filter-chip';
  button.dataset.lecture = id;
  button.textContent = 'Lecture ' + id + (shortTitles[id] ? ' · ' + shortTitles[id] : '');
  lectureFilter.append(button);
}

lectureFilter.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const id = Number(button.dataset.lecture);
  if (!id) selectedLectures.clear();
  else if (selectedLectures.has(id)) selectedLectures.delete(id);
  else selectedLectures.add(id);
  updateLectures();
});

function choices(misses = false) {
  const missed = misses ? new Set(store.get('mistakes', [])) : null;
  return qs.filter(q =>
    inLecture(q) &&
    (sessionSet === 'all' || sessionSet === q.sourceType) &&
    selected.difficulty.includes(q.difficulty) &&
    selected.style.includes(q.style) &&
    (q.sourceType !== 'bonus' || selected.audience.includes(q.audience)) &&
    (topicFilter.value === 'all' || topicFilter.value === q.topic) &&
    (!missed || missed.has(q.id))
  );
}

// Share the same allocation between the live preview and the actual quiz.
function planSession(pool) {
  const length = $('#countFilter').value;
  const limit = length === 'all' ? pool.length : Math.min(Number(length), pool.length);
  const groups = levels.map(level => ({
    level, questions: pool.filter(q => q.difficulty === level), count: 0
  }));
  let total = 0;
  while (total < limit) {
    for (const group of groups) {
      if (total === limit) break;
      if (group.count < group.questions.length) {
        group.count++;
        total++;
      }
    }
  }
  return {groups, total};
}

function updateMatches() {
  const pool = choices();
  const {groups, total} = planSession(pool);
  for (const group of groups) {
    $('#count-' + group.level).textContent = group.count;
  }
  $('#count-total').textContent = total;
  $('#matchCount').textContent = total
    ? total + (total === 1 ? ' question ready' : ' questions ready')
    : 'No questions match';
  $('#matchHint').textContent = total
    ? pool.length + ' available · Shuffled each session'
    : 'Try another topic or broaden your filters.';
  $('#startQuiz').disabled = !total;
}

function shuffle(items) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

// Take turns across lectures so short sessions also cover the selected material.
function sampleLevel({questions, count}) {
  const buckets = new Map();
  for (const q of shuffle(questions)) {
    if (!buckets.has(q.chapter)) buckets.set(q.chapter, []);
    buckets.get(q.chapter).push(q);
  }
  const lectures = shuffle([...buckets.values()]);
  const result = [];
  while (result.length < count) {
    for (const bucket of lectures) {
      if (bucket.length) result.push(bucket.pop());
      if (result.length === count) break;
    }
  }
  return result;
}

$('#questionCount').textContent = qs.length;
function syncProgress(){let hist=store.get('history',[]),total=hist.reduce((a,x)=>a+x.total,0),correct=hist.reduce((a,x)=>a+x.score,0),pct=total?Math.round(correct/total*100):null;$('#accuracy').innerHTML=(pct===null?'—':pct+'%')+'<small>accuracy</small>';$('#progressFill').style.width=(pct||0)+'%';$('#progressCaption').textContent=hist.length?`${hist.length} session${hist.length===1?'':'s'} completed · ${total} questions answered`:'Finish a session to see your progress.';$('#mistakeCount').textContent=store.get('mistakes',[]).length;$('#bookmarkCount').textContent=store.get('bookmarks',[]).length}
for (const [group, selector] of Object.entries({
  difficulty: '#difficultyChips', style: '#styleChips', audience: '#audienceChips'
})) {
  for (const button of $$(selector + ' [data-value]')) {
    const value = button.dataset.value;
    setPressed(button, selected[group].includes(value));
    button.onclick = () => {
      const active = selected[group].includes(value);
      selected[group] = active ? selected[group].filter(v => v !== value) : [...selected[group], value];
      setPressed(button, !active);
      updateMatches();
    };
  }
}
const setButtons = $$('[data-session-set]');
for (const button of setButtons) {
  setPressed(button, sessionSet === button.dataset.sessionSet);
  button.onclick = () => {
    sessionSet = button.dataset.sessionSet;
    setButtons.forEach(item => setPressed(item, item === button));
    updateMatches();
  };
}
topicFilter.onchange = updateMatches;
$('#countFilter').onchange = updateMatches;

function start(chapter = null, misses = false) {
  if (chapter) {
    selectedLectures.clear();
    selectedLectures.add(Number(chapter));
    updateLectures();
  }
  const {groups, total} = planSession(choices(misses));
  if (!total) {
    notify(misses ? 'No missed questions match these filters yet.' : 'Try broadening your filters.');
    return;
  }
  session = shuffle(groups.flatMap(sampleLevel));
  answers = {};
  index = 0;
  mode = $('#modeFilter').value;
  $('#quizPanel').replaceChildren();
  dialog.showModal();
  renderQuestion();
}
function sourceLink(q){return q.sourceUrl?`<a class=\"source-link\" target=\"_blank\" rel=\"noopener noreferrer\" href=\"${q.sourceUrl}\">Source: ${q.sourceLabel} ↗</a>`:`<a class=\"source-link\" target=\"_blank\" rel=\"noopener noreferrer\" href=\"${lectureFiles[q.chapter]}#page=${q.page}\">Source: Chapter ${q.chapter}, PDF page ${q.page} ↗</a>`}function renderQuestion(){const q=session[index],answered=Object.hasOwn(answers,q.id),chosen=answers[q.id],pct=Math.round(((index+(answered?1:0))/session.length)*100);$('#quizPanel').innerHTML=`<div class="quiz-head"><div><strong>${mode==='exam'?'Exam session':'Practice session'}</strong><small>Question ${index+1} of ${session.length}</small></div><button class="icon-btn" id="closeQuiz" aria-label="Close">×</button></div><div class="quiz-progress"><span style="width:${pct}%"></span></div><div class="q-tags"><span class="tag">Chapter ${q.chapter}</span><span class="tag ${q.difficulty}">${q.difficulty === 'easy' ? 'Normal' : q.difficulty}</span><span class="tag">${q.style==='fundamental'?'fundamentals':q.style}</span>${q.sourceType==='bonus'?`<span class=\"tag audience\">${q.audience==='junior'?'Junior':q.audience==='senior'?'Senior':'Interview'} · bonus</span>`:''}<span class="tag">${q.topic}</span></div><h2 class="quiz-question">${q.prompt}</h2><div class="options">${q.options.map((o,i)=>`<button class="option ${answered&&i===q.answer?'correct':''} ${answered&&i===chosen&&i!==q.answer?'wrong':''}" data-option="${i}" ${answered?'disabled':''}><span class="letter">${'ABCD'[i]}</span>${o}</button>`).join('')}</div>${answered&&mode==='practice'?`<div class=\"feedback\"><strong>${chosen===q.answer?'That’s right.':'Not quite — review the idea.'}</strong><p>${q.why}</p>${q.optionWhy?`<details><summary>Why the other choices don’t fit</summary><ul>${q.optionWhy.map((reason,i)=>i===q.answer?'':`<li><strong>${'ABCD'[i]}</strong> — ${reason}</li>`).join('')}</ul></details>`:''}${sourceLink(q)}</div>`:''}<div class="quiz-controls"><div><button id="bookmarkQ" class="bookmark-button ${store.get('bookmarks',[]).includes(q.id)?'saved':''}">${store.get('bookmarks',[]).includes(q.id)?'★ Saved':'☆ Save question'}</button>${mode==='exam'&&answered?' <span style="font-size:10px;color:#8995a8">Answer recorded</span>':''}</div><div>${index>0?'<button class="secondary-button" id="prevQ">← Previous</button> ':''}<button class="button primary" id="nextQ">${index===session.length-1?'Finish session':'Next question →'}</button></div></div>`;
$('#closeQuiz').onclick=()=>{dialog.close()};$('#bookmarkQ').onclick=()=>{let b=store.get('bookmarks',[]);b=b.includes(q.id)?b.filter(x=>x!==q.id):[...b,q.id];store.set('bookmarks',b);syncProgress();renderQuestion()};if($('#prevQ'))$('#prevQ').onclick=()=>{index--;renderQuestion()};$$('.option').forEach(el=>el.onclick=()=>{answers[q.id]=+el.dataset.option;if(answers[q.id]!==q.answer){let m=store.get('mistakes',[]);if(!m.includes(q.id))m.push(q.id);store.set('mistakes',m)}else{let m=store.get('mistakes',[]).filter(x=>x!==q.id);store.set('mistakes',m)}if(mode==='exam')renderQuestion();else renderQuestion()});$('#nextQ').onclick=()=>{if(!Object.hasOwn(answers,q.id)){notify('Choose an answer to continue.');return}if(index<session.length-1){index++;renderQuestion()}else finish()}}
function finish(){let score=session.filter(q=>answers[q.id]===q.answer).length,wrong=session.filter(q=>answers[q.id]!==undefined&&answers[q.id]!==q.answer).map(q=>q.id);let mistakes=store.get('mistakes',[]);wrong.forEach(id=>{if(!mistakes.includes(id))mistakes.push(id)});store.set('mistakes',mistakes);let hist=store.get('history',[]);hist.unshift({date:new Date().toISOString(),score,total:session.length,mode,chapters:[...new Set(session.map(q=>q.chapter))]});store.set('history',hist.slice(0,30));syncProgress();$('#quizPanel').innerHTML=`<div class="quiz-head"><div><strong>Session complete</strong><small>${mode==='exam'?'Exam results':'Practice recap'}</small></div><button class="icon-btn" id="closeQuiz" aria-label="Close">×</button></div><div class="result-hero"><div class="result-score">${score}/${session.length}</div><h2>${score===session.length?'Excellent work.':score/session.length>=.7?'Nice progress.':'Keep building your foundation.'}</h2><p>${Math.round(score/session.length*100)}% correct · Your answers and progress are saved on this device.</p></div><div class="result-list">${session.map(q=>`<div class="result-row"><strong>${answers[q.id]===q.answer?'✓':'↺'} ${q.prompt}</strong>${q.why}<br>${sourceLink(q)}</div>`).join('')}</div><div class="quiz-controls"><button class="secondary-button" id="reviewMistakesAfter">Retry missed (${wrong.length})</button><button class="button primary" id="doneQuiz">Done</button></div>`;$('#closeQuiz').onclick=()=>{dialog.close()};$('#doneQuiz').onclick=()=>{dialog.close()};$('#reviewMistakesAfter').onclick=()=>{dialog.close();if(wrong.length)start(null,true);else notify('No missed questions in this session.')}}
function openInfo(kind){let title=kind==='bookmarks'?'Saved questions':kind==='history'?'Session history':'Missed questions';let items=kind==='history'?store.get('history',[]):qs.filter(q=>store.get(kind,[]).includes(q.id));$('#infoPanel').innerHTML=`<div class="info-header"><h2>${title}</h2><button class="icon-btn" id="closeInfo" aria-label="Close">×</button></div>${items.length?(kind==='history'?items.map(x=>`<div class="history-item"><strong>${x.mode==='exam'?'Exam':'Practice'} · ${x.chapters.map(c=>'Ch. '+c).join(', ')}</strong><span>${x.score}/${x.total} · ${new Date(x.date).toLocaleDateString()}</span></div>`).join(''):items.map(q=>`<div class="history-item"><strong>${q.prompt}</strong><button class="text-button" data-openq="${q.id}">Practice ↗</button></div>`).join('')):'<div class="empty-state">Nothing here yet. Complete a session or save a question to fill this space.</div>'}`;info.showModal();$('#closeInfo').onclick=()=>info.close();$$('[data-openq]').forEach(b=>b.onclick=()=>{info.close();let q=qs.find(x=>x.id===b.dataset.openq);if(q){session=[q];answers={};index=0;mode='practice';dialog.showModal();renderQuestion()}})}
$('#startQuiz').onclick=()=>start();$('#retryMistakes').onclick=()=>start(null,true);$('#showBookmarks').onclick=()=>openInfo('bookmarks');$('#showHistory').onclick=()=>openInfo('history');$('#historyNav').onclick=()=>openInfo('history');$$('.mini-practice').forEach(b=>b.onclick=()=>{location.hash='#practice';start(b.dataset.chapter)});$$('[data-preview]').forEach(b=>b.onclick=()=>{let id=b.dataset.preview,wrap=$('#pdf-'+id),open=wrap.classList.toggle('open');if(open&&!wrap.querySelector('iframe').src)wrap.querySelector('iframe').src=lectureFiles[id];b.textContent=open?'Hide preview⌃':'Preview here⌄'});$('#themeToggle').onclick=()=>{document.body.classList.toggle('dark');store.set('dark',document.body.classList.contains('dark'))};if(store.get('dark',false))document.body.classList.add('dark');dialog.addEventListener('click',e=>{if(e.target===dialog){dialog.close()}});info.addEventListener('click',e=>{if(e.target===info)info.close()});syncProgress();updateLectures()})();
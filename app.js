/* =====================================================================
   Portal do Curso 3D: login, trilhas, progresso na nuvem (Supabase)
   ===================================================================== */
const sb = supabase.createClient(CONFIG.supabaseUrl, CONFIG.supabaseKey);
const TRACKS = {
  tecnica: { name: 'Trilha Técnica', modules: TECNICA },
  admin:   { name: 'Trilha Gestão', modules: ADMIN }
};
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

let ME = null;        // linha de allowed_users
let USER = null;      // usuário do auth
let MODS = [];        // módulos da trilha atual
let S = { done:{}, quiz:{}, notes:{}, last:'home' };
let tab = 'apostila';

/* ---------------- LOGIN ---------------- */
let signupMode = false;
const $ = id => document.getElementById(id);
$('lgToggle').onclick = e => {
  e.preventDefault(); signupMode = !signupMode;
  $('lgPass2Wrap').style.display = signupMode ? 'block' : 'none';
  $('lgBtn').textContent = signupMode ? 'Criar senha e entrar' : 'Entrar';
  $('lgToggle').textContent = signupMode ? 'Já tenho senha' : 'Primeiro acesso? Criar minha senha';
  $('lgMsg').textContent = '';
};
$('lgPass').addEventListener('keydown', e => { if (e.key === 'Enter' && !signupMode) $('lgBtn').click(); });
$('lgBtn').onclick = async () => {
  const email = $('lgUser').value + '@' + CONFIG.emailDomain;
  const pass = $('lgPass').value, msg = $('lgMsg');
  msg.className = 'lgMsg'; msg.textContent = '';
  if (pass.length < 6) { msg.textContent = 'A senha precisa ter pelo menos 6 caracteres.'; return; }
  $('lgBtn').disabled = true;
  try {
    if (signupMode) {
      if (pass !== $('lgPass2').value) throw new Error('As senhas não conferem.');
      const { data, error } = await sb.auth.signUp({ email, password: pass });
      if (error) throw error;
      if (!data.session) throw new Error('Conta criada, mas o Supabase pediu confirmação por e-mail. A Helen precisa desligar "Confirm email" no painel do Supabase (veja o README).');
    } else {
      const { error } = await sb.auth.signInWithPassword({ email, password: pass });
      if (error) throw error;
    }
  } catch (e) {
    let t = e.message || String(e);
    if (/Invalid login/i.test(t)) t = 'Nome ou senha incorretos. Se é seu primeiro acesso, clique em "Criar minha senha".';
    if (/already registered/i.test(t)) t = 'Essa pessoa já criou a senha. Use "Já tenho senha".';
    msg.textContent = t;
  }
  $('lgBtn').disabled = false;
};
sb.auth.onAuthStateChange((ev, session) => {
  if (session && (!USER || USER.id !== session.user.id)) { USER = session.user; setTimeout(boot, 0); }
  if (!session) { USER = null; ME = null; $('app').style.display = 'none'; $('login').style.display = 'flex'; }
});
async function logout() { await sb.auth.signOut(); }
async function changePass() {
  const p = $('newPass').value, m = $('pwdMsg');
  if (p.length < 6) { m.className = 'lgMsg'; m.textContent = 'Mínimo 6 caracteres.'; return; }
  const { error } = await sb.auth.updateUser({ password: p });
  m.className = error ? 'lgMsg' : 'lgMsg ok';
  m.textContent = error ? error.message : 'Senha alterada.';
  if (!error) $('newPass').value = '';
}

/* ---------------- BOOT ---------------- */
async function boot() {
  const { data: me, error } = await sb.from('allowed_users').select('*').eq('email', USER.email).maybeSingle();
  if (error || !me) { alert('Este usuário não tem acesso ao portal.'); return logout(); }
  ME = me; MODS = TRACKS[me.track].modules;
  const cacheKey = 'curso3d_cache_' + USER.id;
  try { const c = localStorage.getItem(cacheKey); if (c) S = Object.assign(S, JSON.parse(c)); } catch (e) {}
  const { data: row } = await sb.from('progress').select('data').eq('user_id', USER.id).maybeSingle();
  if (row && row.data) S = Object.assign({ done:{}, quiz:{}, notes:{}, last:'home' }, row.data);
  S.open = S.open || {}; if (!Object.keys(S.open).length) S.open[MODS[0].id] = true;
  try { if (localStorage.getItem('curso3d_dark') === '1') document.body.classList.add('dark'); } catch (e) {}
  $('whoName').textContent = me.display_name;
  $('trackName').textContent = TRACKS[me.track].name;
  $('login').style.display = 'none'; $('app').style.display = 'block';
  go(S.last || 'home');
}

/* ---------------- SALVAR ---------------- */
let saveTimer = null;
function save() {
  try { localStorage.setItem('curso3d_cache_' + USER.id, JSON.stringify(S)); } catch (e) {}
  setSync('⏳ salvando…');
  clearTimeout(saveTimer);
  saveTimer = setTimeout(async () => {
    const { error } = await sb.from('progress').upsert({ user_id: USER.id, email: USER.email, data: S, updated_at: new Date().toISOString() });
    setSync(error ? '⚠️ não sincronizou (salvo neste aparelho)' : '☁️ sincronizado', !!error);
  }, 700);
}
function setSync(t, err) { const s = $('sync'); s.textContent = t; s.className = 'sync' + (err ? ' err' : ''); }

/* ---------------- REGRAS ---------------- */
const lessonsDone = m => m.lessons.every(l => S.done[l.id]);
function itemsOf(mods, done) {
  let all = 0, d = 0;
  mods.forEach(m => { m.lessons.forEach(l => { all++; if (done[l.id]) d++; }); if (m.challenge) { all++; if (done[m.id + '-desafio']) d++; } });
  return { all, d, pct: all ? Math.round(d / all * 100) : 0 };
}

/* ---------------- SIDEBAR ---------------- */
function renderNav() {
  let h = '';
  MODS.forEach((m, i) => {
    const p = itemsOf([m], S.done);
    h += `<div class="mod ${S.open[m.id] ? 'open' : ''} ${p.pct === 100 ? 'done' : ''}">
      <div class="modHead" onclick="toggleMod('${m.id}')">
        <div class="modNum">${p.pct === 100 ? '✓' : (m.label || i + 1)}</div>
        <div class="modTitle">${m.title}<div class="modPct">${p.pct}% concluído</div></div><span class="chev">▶</span></div>
      <div class="lessons">`;
    m.lessons.forEach(l => {
      const has = !!l.content;
      h += `<div class="item ${S.last === l.id ? 'active' : ''} ${has ? '' : 'locked disabled'}" onclick="go('${l.id}')">
        <input type="checkbox" ${S.done[l.id] ? 'checked' : ''} ${has ? '' : 'disabled title="Aula ainda não liberada"'} onclick="event.stopPropagation();toggleDone('${l.id}')">
        <span class="t">${l.id.toUpperCase()} · ${l.title}</span>${has ? (S.done[l.id] ? '' : '<span class="tag new">disponível</span>') : '<span class="tag">em breve</span>'}</div>`;
    });
    if (m.challenge) {
      const did = m.id + '-desafio';
      h += `<div class="item ${S.last === did ? 'active' : ''}" onclick="go('${did}')">
        <input type="checkbox" ${S.done[did] ? 'checked' : ''} onclick="event.stopPropagation();toggleDone('${did}')">
        <span class="t">🏁 Desafio prático</span></div>`;
    }
    if (m.quiz) {
      const qs = S.quiz[m.id], open = lessonsDone(m);
      h += `<div class="item ${S.last === m.id + '-quiz' ? 'active' : ''} ${open ? '' : 'locked'}" onclick="go('${m.id}-quiz')">
        <span style="width:15px">${open ? '📝' : '🔒'}</span><span class="t">Prova do módulo</span>
        ${qs ? `<span class="tag ${qs.best >= 70 ? 'new' : ''}">${qs.best}%</span>` : (open ? '<span class="tag new">liberada</span>' : '<span class="tag">bloqueada</span>')}</div>`;
    }
    h += `</div></div>`;
  });
  $('nav').innerHTML = h;
  const p = itemsOf(MODS, S.done);
  $('pFill').style.width = p.pct + '%'; $('pPct').textContent = p.pct + '%';
  $('pCount').textContent = p.d + ' de ' + p.all + ' itens';
}
function toggleMod(id) { S.open[id] = !S.open[id]; save(); renderNav(); }
function toggleDone(id) {
  const f = findLesson(id);
  if (f && !f.l.content) return;
  S.done[id] = !S.done[id]; save(); renderNav();
  if (S.last === id) go(id, true);
}

/* ---------------- NAVEGAÇÃO ---------------- */
function findLesson(id) { for (const m of MODS) for (const l of m.lessons) if (l.id === id) return { m, l }; return null; }
function modById(id) { return MODS.find(x => x.id === id); }
function go(id, keepTab) {
  if (!keepTab) tab = 'apostila';
  S.last = id; save(); renderNav();
  $('sidebar').classList.remove('on'); $('main').scrollTop = 0;
  const v = $('view'), cr = $('crumb');
  if (id === 'home') { cr.textContent = 'Início'; v.innerHTML = homeView(); teamInto('homeTeam'); return; }
  if (id === 'painel') { cr.textContent = 'Painel da equipe'; painel(); return; }
  if (id.endsWith('-desafio')) { const m = modById(id.replace('-desafio', '')); cr.textContent = m.title + ' › Desafio'; v.innerHTML = challengeView(m); return; }
  if (id.endsWith('-quiz')) { const m = modById(id.replace('-quiz', '')); cr.textContent = m.title + ' › Prova'; v.innerHTML = quizView(m); return; }
  const f = findLesson(id); if (!f) return go('home');
  if (!S.open[f.m.id]) { S.open[f.m.id] = true; renderNav(); }
  cr.textContent = f.m.title + ' › ' + f.l.id.toUpperCase();
  v.innerHTML = lessonView(f.m, f.l);
  initCalcs();
}

function homeView() {
  const p = itemsOf(MODS, S.done);
  let next = null; for (const m of MODS) { for (const l of m.lessons) if (!S.done[l.id] && l.content) { next = l; break; } if (next) break; }
  const mods = MODS.map((m, i) => `<div class="vrow" style="cursor:pointer" onclick="S.open['${m.id}']=true;go('${m.lessons[0].id}')"><span class="flag">${m.label || 'M' + (i + 1)}</span><div><b>${m.title}</b><div class="why">${m.desc}</div></div></div>`).join('');
  const intro = ME.track === 'admin'
    ? 'Resumos rápidos das partes práticas e o lado administrativo do 3D: custo, preço, processos, licenças, compras e indicadores.'
    : 'Do zero à peça funcional com acabamento de produto. Máquina de referência: Bambu Lab A1. Fatiador: Bambu Studio.';
  return `<div class="hero"><div class="kicker">${TRACKS[ME.track].name}</div><h2>Olá, ${esc(ME.display_name)}!</h2><p>${intro}</p></div>
  <div class="doneBar" style="margin-bottom:18px"><div style="flex:1"><b>${p.d}</b> de ${p.all} itens concluídos (${p.pct}%)</div>
  ${next ? `<button class="btn primary" onclick="go('${next.id}')">Continuar: ${next.id.toUpperCase()} →</button>` : ''}</div>
  <div class="card"><h3>👥 Progresso da equipe</h3><div id="homeTeam">Carregando…</div></div>
  <div class="card"><h3>Módulos</h3><div class="vlist">${mods}</div></div>
  <div class="card"><h3>Como funciona</h3><ul>
  <li>Marque cada aula como concluída. Aulas "em breve" não podem ser marcadas.</li>
  <li><b>A prova de cada módulo fica bloqueada</b> até todas as aulas do módulo estarem concluídas.</li>
  <li>O progresso fica salvo na nuvem: entre de qualquer aparelho com seu nome e senha.</li>
  <li><b>👥 Painel da equipe</b> mostra o avanço de todos.</li></ul></div>`;
}

function lessonView(m, l) {
  const t = (k, lbl) => `<div class="tab ${tab === k ? 'on' : ''}" onclick="tab='${k}';go('${l.id}',true)">${lbl}</div>`;
  let body = '';
  if (tab === 'apostila') {
    body = l.content ? `<div class="card">${l.content}</div>` :
      `<div class="card"><h3>🔒 Conteúdo liberado quando chegarmos nesta aula</h3><p>O que você vai ver:</p><ul class="topicList">${l.topics.map(x => '<li>' + x + '</li>').join('')}</ul></div>`;
  } else if (tab === 'videos') {
    if (!l.videos && !l.embeds) body = `<div class="card"><p>A curadoria de vídeos desta aula será liberada junto com o conteúdo.</p></div>`;
    else body = (l.embeds ? `<div class="card"><h3>▶️ Assista aqui</h3>
      <p style="color:var(--muted);font-size:13.5px">Clique na imagem para tocar o vídeo dentro do portal. Se algum aparecer como "indisponível", o canal bloqueou a exibição fora do YouTube: use o link "abrir no YouTube".</p>
      <div class="vgrid">${l.embeds.map(e => `<div class="vcard"><div class="vplayer" onclick="playVid(this,'${e.id}')"><img src="https://i.ytimg.com/vi/${e.id}/hqdefault.jpg" alt="" loading="lazy"><span class="vplay">▶</span></div>
        <div class="vmeta"><span class="flag">${e.lang === 'PT' ? '🇧🇷 PT' : '🇺🇸 EN'}</span> <b>${e.title}</b><div class="why">${e.why}</div>
        <a href="https://www.youtube.com/watch?v=${e.id}" target="_blank" rel="noopener" style="font-size:12.5px">abrir no YouTube ↗</a></div></div>`).join('')}</div></div>` : '') +
      (l.videos ? `<div class="card"><h3>🔎 Buscar mais no YouTube</h3>
      <p style="color:var(--muted);font-size:13.5px">Os links abrem a busca. Prefira vídeos recentes (filtro "Data de envio → Este ano"): telas de programas e firmware mudam rápido.</p>
      <div class="vlist">${l.videos.map(x => `<a class="vrow" href="https://www.youtube.com/results?search_query=${encodeURIComponent(x.q)}" target="_blank" rel="noopener" style="text-decoration:none;color:inherit"><span class="flag">${x.lang === 'PT' ? '🇧🇷 PT' : '🇺🇸 EN'}</span><div><b>${x.why}</b><span class="q">🔎 ${x.q}</span></div></a>`).join('')}</div>
      <h3>📚 Referências</h3><ul>${(l.refs || []).map(x => `<li><a href="${x.url}" target="_blank" rel="noopener">${x.label}</a></li>`).join('')}</ul></div>` : '');
  } else {
    body = `<div class="card"><h3>✍️ Minhas anotações · ${l.id.toUpperCase()}</h3>
      <textarea placeholder="Dúvidas, números, decisões..." oninput="S.notes['${l.id}']=this.value;save()">${esc(S.notes[l.id] || '')}</textarea>
      <p style="font-size:12.5px;color:var(--muted)">Salvo na nuvem junto com seu progresso.</p></div>`;
  }
  const idx = m.lessons.indexOf(l), prev = m.lessons[idx - 1], nxt = m.lessons[idx + 1];
  const after = nxt ? `<button class="btn primary" onclick="go('${nxt.id}')">${nxt.id.toUpperCase()} →</button>`
    : (m.challenge ? `<button class="btn primary" onclick="go('${m.id}-desafio')">Desafio →</button>` : (m.quiz ? `<button class="btn primary" onclick="go('${m.id}-quiz')">Prova →</button>` : ''));
  return `<div class="hero"><div class="kicker">${m.title} · ${l.id.toUpperCase()}</div><h2>${l.title}</h2></div>
  <div class="tabs">${t('apostila', '📘 Apostila')}${t('videos', '🎬 Vídeos e Referências')}${t('notas', '✍️ Minhas anotações')}</div>${body}
  <div class="doneBar">
    ${l.content ? `<label style="display:flex;gap:10px;align-items:center;cursor:pointer;font-weight:600"><input type="checkbox" style="width:18px;height:18px;accent-color:var(--ok)" ${S.done[l.id] ? 'checked' : ''} onchange="toggleDone('${l.id}')"> Marcar aula como concluída</label>` : '<span style="color:var(--muted)">Aula ainda não liberada</span>'}
    <div style="display:flex;gap:8px">${prev ? `<button class="btn" onclick="go('${prev.id}')">← ${prev.id.toUpperCase()}</button>` : ''}${after}</div></div>`;
}

function challengeView(m) {
  const id = m.id + '-desafio';
  return `<div class="hero"><div class="kicker">Aprendizado baseado em projeto</div><h2>Desafio prático</h2><p>${m.title}</p></div>
  <div class="card">${m.challenge}</div>
  <div class="doneBar"><label style="display:flex;gap:10px;align-items:center;cursor:pointer;font-weight:600"><input type="checkbox" style="width:18px;height:18px;accent-color:var(--ok)" ${S.done[id] ? 'checked' : ''} onchange="toggleDone('${id}')"> Desafio concluído</label>
  ${m.quiz ? `<button class="btn primary" onclick="go('${m.id}-quiz')">Prova →</button>` : ''}</div>`;
}

/* ---------------- PROVA ---------------- */
function quizView(m) {
  const head = `<div class="hero"><div class="kicker">Prova</div><h2>${m.title}</h2></div>`;
  if (!m.quiz) return head + `<div class="card"><h3>🔒 Prova ainda não publicada</h3></div>`;
  if (!lessonsDone(m)) {
    const falta = m.lessons.filter(l => !S.done[l.id]);
    return head + `<div class="card lockBox"><div class="ic">🔒</div><h3>Prova bloqueada</h3>
      <p>Ela é liberada quando todas as aulas do módulo estiverem concluídas. Faltam <b>${falta.length}</b>:</p>
      <ul style="text-align:left;display:inline-block">${falta.map(l => `<li><a href="#" onclick="go('${l.id}');return false">${l.id.toUpperCase()} · ${l.title}</a>${l.content ? '' : ' <i>(ainda não publicada)</i>'}</li>`).join('')}</ul></div>`;
  }
  const qs = S.quiz[m.id];
  let h = `<div class="hero"><div class="kicker">Prova</div><h2>${m.title}</h2>
    <p>${m.quiz.length} questões · correção automática · meta: 70%. ${qs ? `Sua melhor nota: <b>${qs.best}%</b> (${qs.tries} tentativa${qs.tries > 1 ? 's' : ''}).` : ''}</p></div><form>`;
  m.quiz.forEach((q, i) => {
    h += `<div class="qcard" id="qc${i}"><div class="qn">QUESTÃO ${i + 1}</div><div class="qt">${q.q}</div>`;
    q.opts.forEach((o, j) => { h += `<label class="opt"><input type="radio" name="q${i}" value="${j}"><div>${o.t}<div class="exp">${o.ok ? '✅' : '❌'} ${o.why}</div></div></label>`; });
    h += `</div>`;
  });
  return h + `</form><div class="doneBar" id="qres"><span style="color:var(--muted)">Responda todas e clique em corrigir.</span>
    <div style="display:flex;gap:8px"><button class="btn" onclick="go('${m.id}-quiz')">Recomeçar</button><button class="btn primary" onclick="grade('${m.id}')">Corrigir prova</button></div></div>`;
}
function grade(mid) {
  const m = modById(mid); let ok = 0;
  const miss = m.quiz.filter((q, i) => !document.querySelector(`input[name=q${i}]:checked`)).length;
  if (miss && !confirm(miss + ' questão(ões) sem resposta. Corrigir mesmo assim?')) return;
  m.quiz.forEach((q, i) => {
    const card = $('qc' + i); card.classList.add('graded');
    const s = document.querySelector(`input[name=q${i}]:checked`);
    card.querySelectorAll('.opt').forEach((lab, j) => {
      lab.querySelector('input').disabled = true;
      if (q.opts[j].ok) lab.classList.add('right'); else if (s && +s.value === j) lab.classList.add('wrong');
    });
    const right = s && q.opts[+s.value].ok; if (right) ok++;
    card.querySelector('.qn').innerHTML = `QUESTÃO ${i + 1} <span class="pill ${right ? 'ok' : 'no'}">${right ? 'Acertou' : 'Errou'}</span>`;
  });
  const pct = Math.round(ok / m.quiz.length * 100), prev = S.quiz[mid] || { best: 0, tries: 0 };
  S.quiz[mid] = { best: Math.max(prev.best, pct), last: pct, tries: prev.tries + 1 }; save(); renderNav();
  const msg = pct >= 90 ? 'Excelente domínio do módulo.' : pct >= 70 ? 'Aprovado(a). Revise as questões erradas.' : 'Abaixo da meta. Releia a apostila e refaça.';
  $('qres').innerHTML = `<div><div class="score">${ok}/${m.quiz.length} · ${pct}%</div><div style="color:var(--muted)">${msg} Leia a explicação de todas as alternativas.</div></div>
    <button class="btn primary" onclick="go('${mid}-quiz')">Refazer</button>`;
  $('qres').scrollIntoView({ behavior: 'smooth', block: 'center' });
}

/* ---------------- PAINEL DA EQUIPE ---------------- */
async function painel() {
  $('view').innerHTML = `<div class="hero"><div class="kicker">Acompanhamento</div><h2>👥 Painel da equipe</h2><p>Avanço de cada pessoa na própria trilha.</p></div><div class="card" id="teamBox">Carregando…</div>`;
  teamInto('teamBox');
}
async function teamInto(boxId) {
  const [{ data: users }, { data: rows }] = await Promise.all([
    sb.from('allowed_users').select('*').order('display_name'),
    sb.from('progress').select('email,data,updated_at')
  ]);
  const by = {}; (rows || []).forEach(r => by[r.email.toLowerCase()] = r);
  let h = `<div class="tableWrap"><table>
    <tr><th>Pessoa</th><th>Trilha</th><th>Progresso</th><th>Provas</th><th>Última atividade</th></tr>`;
  (users || []).forEach(u => {
    const r = by[u.email.toLowerCase()], d = (r && r.data) || {}, mods = TRACKS[u.track].modules;
    const p = itemsOf(mods, d.done || {});
    const provas = mods.filter(m => m.quiz).map(m => { const q = (d.quiz || {})[m.id]; return `${m.label || m.id.toUpperCase()}: ${q ? q.best + '%' : '—'}`; }).join('<br>') || '—';
    const quando = r ? new Date(r.updated_at).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' }) : 'ainda não entrou';
    h += `<tr><td><b>${esc(u.display_name)}</b></td><td>${TRACKS[u.track].name}</td>
      <td><div style="display:flex;gap:10px;align-items:center"><div class="bar2"><div style="width:${p.pct}%"></div></div><b>${p.pct}%</b></div><span style="font-size:12px;color:var(--muted)">${p.d} de ${p.all} itens</span></td>
      <td style="font-size:13px">${provas}</td><td style="font-size:13px">${quando}</td></tr>`;
  });
  const box = $(boxId); if (box) box.innerHTML = h + `</table></div>`;
}

/* ---------------- CALCULADORA DE CUSTO ---------------- */
const brl = n => isFinite(n) ? n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) : '—';
function initCalcs() {
  document.querySelectorAll('.calc').forEach(box => {
    const key = 'calc_' + box.id; S.calc = S.calc || {};
    const saved = S.calc[key] || {};
    box.querySelectorAll('input[data-k]').forEach(inp => {
      if (saved[inp.dataset.k] !== undefined) inp.value = saved[inp.dataset.k];
      inp.oninput = () => { S.calc[key] = S.calc[key] || {}; S.calc[key][inp.dataset.k] = inp.value; save(); calc(box); };
    });
    calc(box);
  });
}
function calc(box) {
  const v = {}; box.querySelectorAll('input[data-k]').forEach(i => v[i.dataset.k] = parseFloat(i.value) || 0);
  const mat = v.g * v.kg / 1000, ene = v.h * v.w / 1000 * v.kwh, dep = v.vida ? v.pr / v.vida * v.h : 0, man = v.man * v.h;
  const maq = mat + ene + dep + man, fator = v.falha < 100 ? 1 / (1 - v.falha / 100) : NaN, maqF = maq * fator;
  const mo = v.min / 60 * v.vh, total = maqF + mo + v.emb;
  const div = 1 - v.com / 100 - v.mg / 100, preco = div > 0 ? (total + v.fixa) / div : NaN;
  box.querySelector('[data-out]').innerHTML = `<table>
    <tr><th>Item</th><th>Valor</th></tr>
    <tr><td>Material</td><td>${brl(mat)}</td></tr><tr><td>Energia</td><td>${brl(ene)}</td></tr>
    <tr><td>Depreciação da impressora</td><td>${brl(dep)}</td></tr><tr><td>Manutenção</td><td>${brl(man)}</td></tr>
    <tr><td>Acréscimo pelas falhas (${v.falha}%)</td><td>${brl(maqF - maq)}</td></tr>
    <tr><td>Mão de obra</td><td>${brl(mo)}</td></tr><tr><td>Embalagem</td><td>${brl(v.emb)}</td></tr>
    <tr><th>Custo total por peça</th><th class="big">${brl(total)}</th></tr>
    <tr><td>Preço sugerido (comissão ${v.com}%, tarifa ${brl(v.fixa)}, margem ${v.mg}%)</td><td class="big">${div > 0 ? brl(preco) : 'comissão + margem ≥ 100%'}</td></tr>
    <tr><td>Peso das falhas e da mão de obra no custo</td><td>${total ? Math.round((maqF - maq + mo) / total * 100) : 0}%</td></tr></table>
    <p style="font-size:12.5px;color:var(--muted)">Preço = (custo + tarifa fixa) ÷ (1 − comissão − margem). DAS e deslocamento ficam fora, como vocês definiram, e entram no controle de caixa.</p>`;
}

/* ---------------- VÍDEOS ---------------- */
function playVid(el, id) {
  el.outerHTML = `<div class="vplayer"><iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" title="Vídeo" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>`;
}

/* ---------------- UTILITÁRIOS ---------------- */
function toggleDark() { const on = document.body.classList.toggle('dark'); try { localStorage.setItem('curso3d_dark', on ? '1' : '0'); } catch (e) {} }
function openModal(id) {
  if (id === 'upd') {
    const done = MODS.flatMap(m => m.lessons).filter(l => S.done[l.id]).map(l => l.id.toUpperCase());
    $('updPrompt').textContent = `Sou ${ME.display_name} (${TRACKS[ME.track].name}). Concluí até ${done.length ? done[done.length - 1] : 'nenhuma aula'}. Libere a próxima aula no Portal do Curso 3D (repositório curso-3d no GitHub): apostila, vídeos/referências e, se for o fim do módulo, a prova.`;
  }
  $(id).classList.add('on');
}
function closeModal(id) { $(id).classList.remove('on'); }
function copyPrompt() {
  const t = $('updPrompt').textContent;
  (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => alert('Mensagem copiada.'), () => alert('Selecione o texto e copie manualmente.'));
}

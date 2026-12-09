(() => {
  'use strict';

  const STORAGE_KEY = 'northstar.workspace.v1';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const todayISO = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };
  const offsetISO = (offset) => {
    const d = new Date(); d.setDate(d.getDate() + offset);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };
  const makeId = (prefix = 'id') => `${prefix}-${Math.random().toString(36).slice(2, 8)}-${Date.now().toString(36).slice(-4)}`;
  const escapeHtml = (value = '') => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const formatDate = (iso, options = { month: 'short', day: 'numeric' }) => iso ? new Date(`${iso}T12:00:00`).toLocaleDateString(undefined, options) : 'No date';
  const dayDiff = (iso) => {
    if (!iso) return Infinity;
    return Math.round((new Date(`${iso}T12:00:00`) - new Date(`${todayISO()}T12:00:00`)) / 86400000);
  };
  const dueLabel = (iso) => {
    const diff = dayDiff(iso);
    if (!iso) return 'Unscheduled';
    if (diff === 0) return 'Today';
    if (diff === 1) return 'Tomorrow';
    if (diff === -1) return 'Yesterday';
    if (diff < -1) return `${Math.abs(diff)} days ago`;
    return formatDate(iso, { weekday: 'short', month: 'short', day: 'numeric' });
  };
  const dateHeading = (iso) => {
    if (iso === todayISO()) return 'Today';
    if (iso === offsetISO(1)) return 'Tomorrow';
    if (dayDiff(iso) < 0) return `Overdue · ${formatDate(iso, { weekday: 'long', month: 'long', day: 'numeric' })}`;
    return formatDate(iso, { weekday: 'long', month: 'long', day: 'numeric' });
  };
  const weekDates = () => {
    const start = new Date();
    const weekday = (start.getDay() + 6) % 7;
    start.setDate(start.getDate() - weekday);
    return Array.from({ length: 7 }, (_, i) => { const d = new Date(start); d.setDate(start.getDate() + i); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; });
  };
  const sampleData = () => {
    const courses = [
      { id: 'chem', name: 'Organic Chemistry', code: 'CHEM 204', color: '#8c78dc', tint: '#eeebff', credits: 4, examDate: offsetISO(6), instructor: 'Dr. Lin', topics: [{ id: 'c1', name: 'Resonance & aromaticity', done: true }, { id: 'c2', name: 'Reaction mechanisms', done: true }, { id: 'c3', name: 'Stereochemistry', done: true }, { id: 'c4', name: 'Carbonyl chemistry', done: false }, { id: 'c5', name: 'Enolate reactions', done: false }, { id: 'c6', name: 'Spectroscopy review', done: false }, { id: 'c7', name: 'Synthesis problems', done: false }] },
      { id: 'linear', name: 'Linear Algebra', code: 'MATH 221', color: '#5d8fb9', tint: '#e9f3fa', credits: 3, examDate: offsetISO(12), instructor: 'Prof. Reed', topics: [{ id: 'l1', name: 'Vector spaces', done: true }, { id: 'l2', name: 'Linear transformations', done: true }, { id: 'l3', name: 'Determinants', done: false }, { id: 'l4', name: 'Eigenvalues', done: false }, { id: 'l5', name: 'Diagonalization', done: false }] },
      { id: 'cog', name: 'Cognitive Science', code: 'COGS 130', color: '#d98773', tint: '#fff0eb', credits: 3, examDate: offsetISO(19), instructor: 'Dr. Patel', topics: [{ id: 'g1', name: 'Attention & perception', done: true }, { id: 'g2', name: 'Working memory', done: true }, { id: 'g3', name: 'Language & thought', done: false }, { id: 'g4', name: 'Decision making', done: false }] },
      { id: 'history', name: 'World History', code: 'HIST 112', color: '#8b9e50', tint: '#eef3df', credits: 3, examDate: null, instructor: 'Prof. Okafor', topics: [{ id: 'h1', name: 'Trade routes', done: true }, { id: 'h2', name: 'Early modern cities', done: true }, { id: 'h3', name: 'Industrial change', done: true }, { id: 'h4', name: 'Primary-source essay', done: false }] }
    ];
    const cards = (items) => items.map(([front, back]) => ({ id: makeId('card'), front, back, status: 'new' }));
    return {
      profile: { name: 'Alex Morgan' },
      theme: 'light',
      courses,
      tasks: [
        { id: 't1', title: 'Review lecture 7 notes', courseId: 'chem', due: todayISO(), kind: 'Review', priority: 'Low', estimate: 20, done: true },
        { id: 't2', title: 'Build the carbonyl reaction map', courseId: 'chem', due: todayISO(), kind: 'Study session', priority: 'High', estimate: 35, done: false },
        { id: 't3', title: 'Read section 4.2 on eigenvectors', courseId: 'linear', due: todayISO(), kind: 'Reading', priority: 'Medium', estimate: 40, done: false },
        { id: 't4', title: 'Problem set 4: eigenvalues', courseId: 'linear', due: offsetISO(1), kind: 'Assignment', priority: 'High', estimate: 75, done: false },
        { id: 't5', title: 'Outline the attention essay', courseId: 'cog', due: offsetISO(2), kind: 'Assignment', priority: 'Medium', estimate: 45, done: false },
        { id: 't6', title: 'Compare two primary sources', courseId: 'history', due: offsetISO(4), kind: 'Reading', priority: 'Low', estimate: 30, done: false },
        { id: 't7', title: 'Make five synthesis flashcards', courseId: 'chem', due: offsetISO(5), kind: 'Review', priority: 'Medium', estimate: 25, done: false }
      ],
      notes: [
        { id: 'n1', title: 'Carbonyl reactions — the big map', courseId: 'chem', tag: 'Lecture notes', body: 'Nucleophilic addition is the key pattern. Aldehydes are more reactive than ketones; electron-withdrawing groups increase electrophilicity. Keep acid-catalyzed and base-catalyzed mechanisms separate.', updated: offsetISO(0) },
        { id: 'n2', title: 'Eigenvectors, intuitively', courseId: 'linear', tag: 'Concept', body: 'An eigenvector keeps its direction when a linear transformation is applied. The eigenvalue describes the stretch or flip along that direction. Start with Av = λv and rearrange to (A − λI)v = 0.', updated: offsetISO(-1) },
        { id: 'n3', title: 'Attention is a limited resource', courseId: 'cog', tag: 'Reading notes', body: 'Selective attention filters inputs before deeper processing. Compare early-selection and late-selection models, then connect the bottleneck idea to working-memory capacity.', updated: offsetISO(-2) },
        { id: 'n4', title: 'Questions for the history seminar', courseId: 'history', tag: 'Open questions', body: 'Who benefits from the trade route in each source? What is missing from the map? How does the author describe risk, and whose point of view is treated as neutral?', updated: offsetISO(-3) }
      ],
      decks: [
        { id: 'd1', name: 'Carbonyl chemistry', courseId: 'chem', cards: cards([['What makes a carbonyl carbon electrophilic?', 'The C=O bond is polarized toward oxygen, leaving the carbon partially positive and open to nucleophilic attack.'], ['Why are aldehydes usually more reactive than ketones?', 'Aldehydes have less steric hindrance and one fewer electron-donating alkyl group.'], ['What is the first step in acid-catalyzed nucleophilic addition?', 'Protonate the carbonyl oxygen to make the carbonyl carbon more electrophilic.'], ['What is an enolate?', 'A resonance-stabilized anion formed by deprotonation at the alpha carbon of a carbonyl compound.'], ['What is the purpose of a protecting group?', 'Temporarily mask a reactive functional group so a different transformation can happen selectively.']]) },
        { id: 'd2', name: 'Linear transformations', courseId: 'linear', cards: cards([['What does it mean for a set to span a vector space?', 'Every vector in the space can be written as a linear combination of vectors in the set.'], ['When is a transformation invertible?', 'When its kernel contains only the zero vector; equivalently, its matrix has full rank.'], ['What is the null space?', 'The set of all vectors mapped to zero by a matrix or linear transformation.'], ['How are eigenvalues found?', 'Solve det(A − λI) = 0, the characteristic equation.']]) },
        { id: 'd3', name: 'Memory & attention', courseId: 'cog', cards: cards([['What is working memory?', 'A limited-capacity system for holding and manipulating information over short periods.'], ['What does selective attention do?', 'Prioritizes some information for processing while filtering or down-weighting other input.'], ['What is the spacing effect?', 'Learning is retained better when practice is distributed over time rather than massed.'], ['What is a retrieval cue?', 'A prompt that helps bring stored information back into working awareness.']]) }
      ],
      studyLog: weekDates().map((date, index) => ({ date, minutes: [38, 52, 42, 65, 54, 72, 48][index] })),
      streak: 8,
      focus: { duration: 25, remaining: 1500, running: false, endAt: null, taskId: 't2', sessions: 2, dailyGoal: 90 }
    };
  };

  const fresh = sampleData();
  const readState = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved && Array.isArray(saved.courses) && Array.isArray(saved.tasks)) {
        return { ...fresh, ...saved, profile: { ...fresh.profile, ...(saved.profile || {}) }, focus: { ...fresh.focus, ...(saved.focus || {}) }, notes: Array.isArray(saved.notes) ? saved.notes : [], decks: Array.isArray(saved.decks) ? saved.decks : [], studyLog: Array.isArray(saved.studyLog) ? saved.studyLog : fresh.studyLog, dayPlan: saved.dayPlan && Array.isArray(saved.dayPlan.taskIds) ? saved.dayPlan : null };
      }
    } catch (_) { /* Start with the built-in sample workspace if saved data is not readable. */ }
    return fresh;
  };
  let state = readState();
  let view = 'overview';
  let plannerRange = 'week';
  let plannerCourse = 'all';
  let noteQuery = '';
  let selectedDeckId = state.decks[0]?.id || '';
  let cardIndex = 0;
  let cardFlipped = false;
  let openCourseId = '';
  let searchQuery = '';
  let toastTimer = 0;

  const save = () => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
    catch (_) { showToast('This browser could not save the workspace.', 'error'); }
  };
  const getCourse = (id) => state.courses.find(course => course.id === id);
  const courseName = (id) => getCourse(id)?.name || 'Personal study';
  const courseColor = (id) => getCourse(id)?.color || '#898ba0';
  const courseProgress = (course) => course.topics?.length ? Math.round(course.topics.filter(topic => topic.done).length / course.topics.length * 100) : 0;
  const courseTopicStats = (course) => ({ done: (course.topics || []).filter(topic => topic.done).length, total: (course.topics || []).length });
  const sortedTasks = (items = state.tasks) => [...items].sort((a, b) => Number(a.done) - Number(b.done) || (a.due || '9999').localeCompare(b.due || '9999'));
  const pendingTasks = () => sortedTasks(state.tasks.filter(task => !task.done));
  const weekMinutes = () => {
    const dates = new Set(weekDates());
    return state.studyLog.filter(log => dates.has(log.date)).reduce((sum, log) => sum + (Number(log.minutes) || 0), 0);
  };
  const logFor = (date) => state.studyLog.find(log => log.date === date)?.minutes || 0;
  const pageNames = { overview: 'Overview', planner: 'Planner', courses: 'My courses', notes: 'Notes', flashcards: 'Flashcards', focus: 'Focus room', insights: 'Insights', settings: 'Settings' };

  function showToast(message, type = 'success') {
    const root = $('#toastRoot');
    const toast = document.createElement('div');
    toast.className = `toast${type === 'error' ? ' error' : ''}`;
    toast.innerHTML = `<i>${type === 'error' ? '!' : '✓'}</i><span>${escapeHtml(message)}</span>`;
    root.append(toast);
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.remove(), 3200);
  }

  function renderCourseNav() {
    const root = $('#courseNav');
    root.innerHTML = state.courses.slice(0, 5).map(course => `<button class="course-nav-item" data-action="open-course" data-id="${escapeHtml(course.id)}"><i class="course-nav-dot" style="background:${escapeHtml(course.color)}"></i><span>${escapeHtml(course.name)}</span></button>`).join('');
  }

  function renderShell() {
    $('#profileName').textContent = state.profile.name || 'Your workspace';
    $('#streakCount').textContent = state.streak || 0;
    const plannedCount = state.dayPlan?.date === todayISO() ? state.dayPlan.taskIds.filter(id => state.tasks.some(task => task.id === id && !task.done)).length : state.tasks.filter(task => !task.done && task.due === todayISO()).length;
    $('#navTaskCount').textContent = plannedCount;
    $('#pageCrumb').textContent = pageNames[view] || 'Overview';
    $$('.nav-item').forEach(button => button.classList.toggle('active', button.dataset.view === view));
    $('#app').classList.toggle('theme-night', state.theme === 'night');
    renderCourseNav();
  }

  function pageHeader(title, subtitle, actions = '') {
    return `<div class="page-title-row"><div><h1 class="page-title">${title}</h1><p class="page-subtitle">${subtitle}</p></div>${actions ? `<div class="title-actions">${actions}</div>` : ''}</div>`;
  }

  function progressMarkup(value, color = '') {
    return `<div class="progress-track"><div class="progress-fill" style="width:${Math.max(0, Math.min(100, value))}%;${color ? `background:${escapeHtml(color)}` : ''}"></div></div>`;
  }

  function taskRow(task, compact = false) {
    const course = getCourse(task.courseId);
    const priority = task.priority && task.priority !== 'Low' ? `<span class="priority ${task.priority === 'Medium' ? 'medium' : ''}">${escapeHtml(task.priority)}</span>` : '';
    return `<div class="task-row${task.done ? ' done' : ''}"><button class="task-check" data-action="toggle-task" data-id="${escapeHtml(task.id)}" aria-label="${task.done ? 'Mark incomplete' : 'Complete task'}">${task.done ? '✓' : ''}</button><div class="task-main"><button class="task-title" data-action="edit-task" data-id="${escapeHtml(task.id)}">${escapeHtml(task.title)}</button><div class="task-meta"><i class="course-dot" style="background:${escapeHtml(course?.color || '#888')}"></i>${escapeHtml(course?.name || 'Personal')}<span>·</span>${escapeHtml(compact ? dueLabel(task.due) : task.kind || 'Study')}${priority}</div></div><span class="task-time">${task.estimate ? `${task.estimate}m` : ''}</span><button class="task-more" data-action="task-menu" data-id="${escapeHtml(task.id)}" aria-label="Task options">···</button></div>`;
  }

  function miniCourse(course) {
    const stats = courseTopicStats(course);
    return `<button class="course-mini" data-action="open-course" data-id="${escapeHtml(course.id)}"><span class="course-symbol" style="background:${escapeHtml(course.tint)};color:${escapeHtml(course.color)}">${escapeHtml(course.code.slice(0, 2))}</span><span class="course-mini-copy"><strong>${escapeHtml(course.name)}</strong><span>${escapeHtml(course.code)} · ${stats.done}/${stats.total} topics</span></span><span class="course-mini-progress"><i style="width:${courseProgress(course)}%"></i></span></button>`;
  }

  function renderOverview() {
    const dueToday = sortedTasks(state.tasks.filter(task => task.due === todayISO()));
    const activeDayPlan = state.dayPlan?.date === todayISO() ? state.dayPlan : null;
    const todayPlan = activeDayPlan ? activeDayPlan.taskIds.map(id => state.tasks.find(task => task.id === id)).filter(Boolean) : dueToday;
    const closestExam = state.courses.filter(course => course.examDate && dayDiff(course.examDate) >= 0).sort((a, b) => a.examDate.localeCompare(b.examDate))[0];
    const hour = new Date().getHours();
    const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
    const mins = weekMinutes();
    const hours = `${Math.floor(mins / 60)}h ${String(mins % 60).padStart(2, '0')}m`;
    const planned = todayPlan.filter(task => !task.done).length;
    const dailyLine = planned ? `${planned} focused session${planned === 1 ? '' : 's'} can move your week forward.` : 'A little progress today keeps your momentum alive.';
    const days = weekDates();
    const max = Math.max(20, ...days.map(logFor));
    const bars = days.map((date, index) => `<div class="week-day ${date === todayISO() ? 'today' : ''}"><div class="week-bar-wrap"><div class="week-bar" style="height:${Math.max(6, Math.round(logFor(date) / max * 100))}%"></div></div><span class="week-day-label">${new Date(`${date}T12:00:00`).toLocaleDateString(undefined, { weekday: 'short' }).slice(0, 1)}</span></div>`).join('');
    const upcoming = sortedTasks(state.tasks.filter(task => !task.done && task.due && dayDiff(task.due) >= 0)).slice(0, 3);
    return `${pageHeader(`<span class="eyebrow">${new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' }).toUpperCase()}</span><br>${greeting}, ${escapeHtml((state.profile.name || 'Alex').split(' ')[0])}.`, 'A clear plan makes space for deep work.', '<button class="button primary" data-action="add-task"><span class="button-icon">＋</span> Add a task</button>')}
      <div class="overview-grid">
        <section class="plan-hero"><div class="plan-copy"><p class="eyebrow">YOUR NORTHSTAR PLAN</p><h2>Small steps.<br>Bright future.</h2><p>${escapeHtml(dailyLine)}</p><button class="button lime" data-action="build-plan">${activeDayPlan ? 'Edit today’s plan' : 'Build today’s plan'} <span class="button-icon">↗</span></button></div><div class="plan-orbit" aria-hidden="true"><i class="orbit-ring"></i><i class="orbit-ring"></i><i class="orbit-ring"></i><span class="orbit-spark"></span></div><span class="hero-stat">${todayPlan.filter(task => task.done).length} of ${todayPlan.length} planned steps complete</span></section>
        <div class="overview-side">
          <article class="metric-card exam card"><div class="metric-label">Next exam <span class="metric-badge">${closestExam ? escapeHtml(closestExam.code) : 'All clear'}</span></div><h3 class="metric-title">${closestExam ? escapeHtml(closestExam.name) : 'Room to breathe'}</h3><p class="metric-caption">${closestExam ? `Exam · ${formatDate(closestExam.examDate, { month: 'short', day: 'numeric' })}` : 'No exams scheduled yet'}</p>${closestExam ? `<span class="countdown"><strong>${dayDiff(closestExam.examDate)}</strong><small>DAYS</small></span><div class="progress-track"><div class="progress-fill" style="width:${courseProgress(closestExam)}%"></div></div>` : ''}</article>
          <article class="metric-card study card"><div class="metric-label">This week <span class="metric-badge">${state.studyLog.length ? 'On your way' : 'New week'}</span></div><div class="study-stat"><strong>${hours}</strong><span>of 7h weekly goal</span></div><p class="metric-caption">Your time is adding up.</p><div class="mini-bars" aria-hidden="true">${days.slice(0, 6).map(date => `<i style="height:${Math.max(9, Math.round(logFor(date) / 72 * 36))}px"></i>`).join('')}</div></article>
        </div>
      </div>
      <div class="overview-lower">
        <section class="today-card card"><div class="today-card-head"><div class="today-card-title"><span class="calendar-chip">◷</span><div><strong>Today's plan <span class="muted">${todayPlan.length}</span></strong><span>${activeDayPlan ? `${activeDayPlan.budget} minutes set aside` : 'One thing at a time'}</span></div></div><span>${formatDate(todayISO(), { weekday: 'long', month: 'long', day: 'numeric' })}</span></div><div class="task-list">${todayPlan.length ? todayPlan.slice(0, 5).map(task => taskRow(task, true)).join('') : `<div class="empty-state"><div><span class="empty-icon">✦</span><strong>Your day is open</strong><p>Add a study block whenever you’re ready.</p></div></div>`}</div><button class="task-create-inline" data-action="add-task">＋ Add a task to today</button></section>
        <section class="week-card card"><div class="week-card-head"><div><h3>Your weekly rhythm</h3><p>Study minutes across this week</p></div><div class="week-total"><strong>${hours}</strong><span>focused this week</span></div></div><div class="week-chart">${bars}</div><div class="divider" style="margin-top:14px"></div><div class="summary-row"><span>Weekly target</span><strong>7 hours</strong></div>${progressMarkup(Math.min(100, Math.round(mins / 420 * 100)), '#0071e3')}</section>
      </div>
      <div class="section-heading"><div><h2>Keep your courses close</h2><p>A quick read on where your energy is going.</p></div><button class="text-link" data-view="courses">All courses ↗</button></div>
      <section class="course-preview card"><div class="course-mini-grid">${state.courses.slice(0, 4).map(miniCourse).join('')}</div></section>
      <div class="section-heading"><div><h2>Coming into view</h2><p>Small deadlines are easier to meet when you see them early.</p></div><button class="text-link" data-view="planner">Open planner ↗</button></div>
      <section class="next-up-card card">${upcoming.length ? upcoming.map(task => { const course = getCourse(task.courseId); const date = task.due.split('-'); return `<div class="upcoming-item"><span class="date-block"><strong>${date[2]}</strong><small>${new Date(`${task.due}T12:00:00`).toLocaleDateString(undefined, { month: 'short' })}</small></span><div class="upcoming-copy"><strong>${escapeHtml(task.title)}</strong><span>${escapeHtml(course?.name || 'Personal')} · ${task.estimate || 25} min</span></div><span class="upcoming-kind">${escapeHtml(task.kind)}</span></div>`; }).join('') : `<div class="empty-state"><div><strong>No upcoming tasks</strong><p>Add a deadline to see it here.</p></div></div>`}</section>`;
  }

  function renderPlanner() {
    let tasks = sortedTasks(state.tasks);
    if (plannerCourse !== 'all') tasks = tasks.filter(task => task.courseId === plannerCourse);
    const dates = plannerRange === 'week' ? weekDates() : [...new Set(tasks.map(task => task.due).filter(Boolean))].sort();
    const groups = new Map();
    dates.forEach(date => { const rows = tasks.filter(task => task.due === date); if (rows.length) groups.set(date, rows); });
    const undated = tasks.filter(task => !task.due);
    const datedOutside = plannerRange === 'week' ? tasks.filter(task => task.due && dayDiff(task.due) < 0) : [];
    if (datedOutside.length) groups.set('overdue', datedOutside);
    if (undated.length) groups.set('unscheduled', undated);
    const groupMarkup = [...groups.entries()].map(([date, rows]) => `<section class="agenda-day"><div class="agenda-day-label">${date === 'overdue' ? 'Earlier' : date === 'unscheduled' ? 'Unscheduled' : escapeHtml(dateHeading(date))}<span>${rows.filter(task => !task.done).length}</span></div>${rows.map(task => { const course = getCourse(task.courseId); return `<div class="agenda-task" style="--task-color:${escapeHtml(course?.color || '#777')}"><button class="task-check" data-action="toggle-task" data-id="${escapeHtml(task.id)}" aria-label="${task.done ? 'Mark incomplete' : 'Complete task'}">${task.done ? '✓' : ''}</button><div class="task-main"><button class="task-title" data-action="edit-task" data-id="${escapeHtml(task.id)}">${escapeHtml(task.title)}</button><div class="task-meta">${escapeHtml(course?.name || 'Personal')} · ${escapeHtml(task.kind)} · ${escapeHtml(task.priority)}</div></div><span class="agenda-task-date">${task.estimate || 25} min</span><button class="task-more" data-action="task-menu" data-id="${escapeHtml(task.id)}" aria-label="Task options">···</button></div>`; }).join('')}</section>`).join('');
    const activeDayPlan = state.dayPlan?.date === todayISO() ? state.dayPlan : null;
    const todayTasks = (activeDayPlan ? activeDayPlan.taskIds.map(id => state.tasks.find(task => task.id === id)).filter(Boolean) : state.tasks.filter(task => task.due === todayISO())).filter(task => !task.done);
    const todayOpen = todayTasks.length;
    const todayMinutes = todayTasks.reduce((sum, task) => sum + (Number(task.estimate) || 25), 0);
    const totalOpen = state.tasks.filter(task => !task.done).length;
    return `${pageHeader('Your planner', 'A steady view of deadlines and the small blocks that get you there.', '<button class="button secondary" data-action="add-task"><span class="button-icon">＋</span> Quick add</button><button class="button primary" data-action="build-plan">Plan my day ↗</button>')}
      <div class="planner-toolbar"><div class="view-switch"><button class="${plannerRange === 'week' ? 'active' : ''}" data-action="planner-range" data-value="week">This week</button><button class="${plannerRange === 'all' ? 'active' : ''}" data-action="planner-range" data-value="all">All tasks</button></div><select class="filter-select" id="plannerCourse"><option value="all">All courses</option>${state.courses.map(course => `<option value="${escapeHtml(course.id)}" ${plannerCourse === course.id ? 'selected' : ''}>${escapeHtml(course.name)}</option>`).join('')}</select></div>
      <div class="planner-layout"><section class="agenda-card card"><div class="agenda-head"><h3>${plannerRange === 'week' ? 'Week at a glance' : 'Every assignment'}</h3><span class="muted">${totalOpen} open · ${state.tasks.filter(task => task.done).length} done</span></div>${groupMarkup || `<div class="empty-state" style="margin:16px"><div><span class="empty-icon">✦</span><strong>Nothing on this view</strong><p>Add a task or switch to all tasks.</p></div></div>`}</section>
        <aside class="agenda-sidebar"><section class="planner-summary card"><h3>Today, gently</h3><div class="summary-row"><span>Planned tasks</span><strong>${todayOpen}</strong></div><div class="summary-row"><span>Time estimated</span><strong>${todayMinutes} min${activeDayPlan ? ` / ${activeDayPlan.budget} min` : ''}</strong></div><div class="summary-row"><span>Courses in motion</span><strong>${new Set(todayTasks.map(task => task.courseId)).size}</strong></div><button class="text-link" data-action="build-plan" style="margin-top:8px">${activeDayPlan ? 'Adjust today’s plan ↗' : 'Build a day plan ↗'}</button></section><section class="week-goal card"><p class="eyebrow">WEEKLY FOCUS GOAL</p><strong>${Math.floor(weekMinutes() / 60)}h ${weekMinutes() % 60}m</strong><p>of 7 hours of thoughtful study</p>${progressMarkup(Math.min(100, Math.round(weekMinutes() / 420 * 100)), '#0071e3')}</section><section class="planner-summary card"><h3>How to make this manageable</h3><p class="muted" style="margin:0;font-size:9px;line-height:1.7">Pick one course, start with the next small task, and leave room between sessions. Your plan is allowed to change.</p><button class="text-link" data-view="focus" style="margin-top:8px">Open focus room ↗</button></section></aside></div>`;
  }

  function renderCourses() {
    const cards = state.courses.map(course => {
      const stats = courseTopicStats(course);
      const tasksOpen = state.tasks.filter(task => task.courseId === course.id && !task.done).length;
      const next = sortedTasks(state.tasks.filter(task => task.courseId === course.id && !task.done))[0];
      const expanded = openCourseId === course.id;
      return `<article class="course-card card" style="--course-accent:${escapeHtml(course.color)}"><div class="course-card-top"><span class="course-symbol" style="background:${escapeHtml(course.tint)};color:${escapeHtml(course.color)}">${escapeHtml(course.code.slice(0, 2))}</span><div class="course-card-info"><h3>${escapeHtml(course.name)}</h3><p>${escapeHtml(course.code)} · ${escapeHtml(course.instructor || 'Course workspace')}</p></div><button class="course-card-menu" data-action="toggle-course-detail" data-id="${escapeHtml(course.id)}" aria-label="${expanded ? 'Collapse' : 'Expand'} course details">${expanded ? '⌃' : '···'}</button></div><div class="course-progress-line">${progressMarkup(courseProgress(course), course.color)}<span>${courseProgress(course)}%</span></div><div class="course-stat-grid"><div><strong>${stats.done}/${stats.total}</strong><span>Topics covered</span></div><div><strong>${tasksOpen}</strong><span>Open tasks</span></div><div><strong>${course.credits || 3}</strong><span>Credits</span></div></div><div class="course-next"><span>Next step</span><strong>${escapeHtml(next?.title || 'Choose a topic')}</strong><span class="date-chip">${next ? escapeHtml(dueLabel(next.due)) : 'On track'}</span></div>${expanded ? `<div class="course-detail"><p class="eyebrow">SYLLABUS CHECKLIST</p>${(course.topics || []).map(topic => `<div class="topic-row ${topic.done ? 'complete' : ''}"><button class="topic-toggle" data-action="toggle-topic" data-course="${escapeHtml(course.id)}" data-id="${escapeHtml(topic.id)}" aria-label="${topic.done ? 'Mark topic incomplete' : 'Complete topic'}">${topic.done ? '✓' : ''}</button><span>${escapeHtml(topic.name)}</span></div>`).join('')}<button class="text-link" data-action="add-task-course" data-id="${escapeHtml(course.id)}">＋ Add a course task</button></div>` : ''}</article>`;
    }).join('');
    return `${pageHeader('Your courses', 'One home for every class, milestone, and idea you want to keep moving.', '<button class="button primary" data-action="add-course"><span class="button-icon">＋</span> Add course</button>')}<div class="course-grid">${cards || `<div class="empty-state"><div><strong>No courses yet</strong><p>Add a class to build your study map.</p></div></div>`}</div>`;
  }

  function renderNotes() {
    const query = noteQuery.trim().toLowerCase();
    const notes = [...state.notes].filter(note => !query || `${note.title} ${note.body} ${note.tag} ${courseName(note.courseId)}`.toLowerCase().includes(query)).sort((a, b) => (b.updated || '').localeCompare(a.updated || ''));
    return `${pageHeader('Your notes', 'Keep the useful bits. Find the thread again when you need it.', '<button class="button primary" data-action="add-note"><span class="button-icon">＋</span> Capture a note</button>')}<div class="notes-toolbar"><label class="notes-search"><span>⌕</span><input id="noteSearch" value="${escapeHtml(noteQuery)}" placeholder="Search notes, classes, or ideas…" aria-label="Search notes"></label><span class="muted" style="font-size:9px">${notes.length} note${notes.length === 1 ? '' : 's'}</span></div><div class="notes-grid" id="notesGrid">${notes.map(note => { const course = getCourse(note.courseId); return `<article class="note-card card" style="--note-accent:${escapeHtml(course?.color || '#777be0')}" data-action="edit-note" data-id="${escapeHtml(note.id)}"><div class="note-card-top"><span class="note-tag">${escapeHtml(note.tag || 'Note')}</span><time>${escapeHtml(dueLabel(note.updated))}</time></div><h3>${escapeHtml(note.title)}</h3><p>${escapeHtml(note.body)}</p><div class="note-card-foot"><i class="course-dot" style="background:${escapeHtml(course?.color || '#888')}"></i>${escapeHtml(course?.name || 'Personal')}</div></article>`; }).join('') || `<div class="empty-state"><div><span class="empty-icon">▧</span><strong>${query ? 'No notes found' : 'Your notebook is waiting'}</strong><p>${query ? 'Try another phrase.' : 'Capture a thought from any class.'}</p></div></div>`}</div>`;
  }

  function selectedDeck() { return state.decks.find(deck => deck.id === selectedDeckId) || state.decks[0]; }
  function renderFlashcards() {
    const deck = selectedDeck();
    const course = deck && getCourse(deck.courseId);
    const current = deck?.cards?.[cardIndex % (deck.cards.length || 1)];
    const known = deck?.cards?.filter(card => card.status === 'known').length || 0;
    const progress = deck?.cards?.length ? Math.round(known / deck.cards.length * 100) : 0;
    const activeCards = deck?.cards?.length ? Array.from({ length: Math.min(deck.cards.length, 8) }, (_, index) => `<i class="${index <= cardIndex % 8 ? 'active' : ''}"></i>`).join('') : '';
    const review = deck && current ? `<div class="deck-review-head"><span>${escapeHtml(deck.name)} · ${escapeHtml(course?.code || 'Personal')}</span><span>${cardIndex % deck.cards.length + 1} / ${deck.cards.length} · ${progress}% learned</span></div><div class="flash-progress">${activeCards}</div><div class="flashcard-stage"><article class="flashcard ${cardFlipped ? 'flipped' : ''}" data-action="flip-card" role="button" tabindex="0" aria-label="Flip flashcard"><div class="flashcard-face"><small>Prompt</small><strong>${escapeHtml(current.front)}</strong><span>Tap or press Enter to reveal</span></div><div class="flashcard-face answer"><small>Answer</small><strong>${escapeHtml(current.back)}</strong><span>Recall it once, then mark how it felt</span></div></article></div><div class="flash-controls"><button class="button secondary" data-action="review-card" data-status="again">↻ Review again</button><button class="button primary" data-action="review-card" data-status="known">✓ I know this</button></div>` : `<div class="empty-state"><div><span class="empty-icon">◫</span><strong>Start with a small deck</strong><p>Create a deck and add your first prompt.</p><button class="button primary" data-action="add-deck" style="margin-top:13px">＋ Create a deck</button></div></div>`;
    return `${pageHeader('Flashcards', 'Active recall makes the details easier to find later.', '<button class="button secondary" data-action="add-card" ' + (!deck ? 'disabled' : '') + '>＋ Add a card</button><button class="button primary" data-action="add-deck">＋ New deck</button>')}<div class="flash-layout"><aside class="deck-list card"><h3>Your decks <span class="muted">${state.decks.length}</span></h3>${state.decks.map(item => { const c = getCourse(item.courseId); return `<button class="deck-item ${item.id === deck?.id ? 'active' : ''}" data-action="select-deck" data-id="${escapeHtml(item.id)}"><span class="deck-symbol">◫</span><span><strong>${escapeHtml(item.name)}</strong><small>${item.cards.length} cards · ${escapeHtml(c?.code || 'Personal')}</small></span></button>`; }).join('') || `<p class="muted" style="font-size:9px">Create a deck to begin.</p>`}</aside><section class="deck-review card">${review}</section></div><div class="section-heading"><div><h2>Review rhythm</h2><p>Small, spaced reviews beat last-minute cramming.</p></div><span class="metric-badge">${state.decks.reduce((sum, item) => sum + item.cards.filter(card => card.status === 'again').length, 0)} cards to revisit</span></div>`;
  }

  function timerRemaining() {
    if (state.focus.running && state.focus.endAt) return Math.max(0, Math.ceil((state.focus.endAt - Date.now()) / 1000));
    return Math.max(0, state.focus.remaining || 0);
  }
  function clockText(seconds) { return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`; }
  function renderFocus() {
    const focusTask = state.tasks.find(task => task.id === state.focus.taskId && !task.done);
    const course = getCourse(focusTask?.courseId);
    const seconds = timerRemaining();
    const savedQueue = state.dayPlan?.date === todayISO() ? state.dayPlan.taskIds.map(id => state.tasks.find(task => task.id === id)).filter(task => task && !task.done) : [];
    const queue = (savedQueue.length ? savedQueue : pendingTasks()).slice(0, 4);
    return `${pageHeader('Focus room', 'Give one thing a little space. The rest can wait for a while.', '<button class="button secondary" data-action="focus-reset">Reset session</button>')}<div class="focus-layout"><section class="focus-room"><div class="focus-course-tag"><i style="background:${escapeHtml(course?.color || '#d3f477')}"></i>${escapeHtml(course?.name || 'A quiet block for anything')}</div><h2>${escapeHtml(focusTask?.title || 'Choose your next focus')}</h2><p>${state.focus.running ? 'You’re here. Stay with the work in front of you.' : 'Pick one task, then let the timer hold the edges.'}</p><div class="timer-dial"><div><strong id="focusClock">${clockText(seconds)}</strong><small>${state.focus.running ? 'IN THE FLOW' : 'FOCUS SESSION'}</small></div></div><div class="timer-actions"><button class="button primary" data-action="focus-toggle">${state.focus.running ? 'Ⅱ Pause session' : '▶ Start focus'}</button><button class="button ghost" data-action="focus-reset">↻ Reset</button><button class="button ghost" data-action="fullscreen-focus">⛶ Fullscreen</button></div></section><aside class="focus-side"><section class="focus-task-card card"><h3>Choose your focus</h3><select class="focus-task-select" id="focusTaskSelect"><option value="">Anything, for now</option>${pendingTasks().map(task => `<option value="${escapeHtml(task.id)}" ${state.focus.taskId === task.id ? 'selected' : ''}>${escapeHtml(task.title)}</option>`).join('')}</select><div class="timer-lengths"><button class="${state.focus.duration === 25 ? 'active' : ''}" data-action="focus-length" data-value="25">25 min</button><button class="${state.focus.duration === 50 ? 'active' : ''}" data-action="focus-length" data-value="50">50 min</button></div></section><section class="focus-queue card"><h3>Up next</h3>${queue.length ? queue.map((task, index) => `<div class="queue-item"><span class="queue-number">0${index + 1}</span><span style="min-width:0"><strong>${escapeHtml(task.title)}</strong><span>${escapeHtml(courseName(task.courseId))}</span></span><span class="queue-time">${task.estimate || 25}m</span></div>`).join('') : `<p class="muted" style="font-size:9px">Your list is clear. Nice work.</p>`}</section><section class="planner-summary card"><h3>Today’s quiet wins</h3><div class="summary-row"><span>Sessions completed</span><strong>${state.focus.sessions || 0}</strong></div><div class="summary-row"><span>Study time today</span><strong>${logFor(todayISO())} min</strong></div></section></aside></div>`;
  }

  function renderInsights() {
    const days = weekDates();
    const max = Math.max(30, ...days.map(logFor));
    const total = weekMinutes();
    const completed = state.tasks.filter(task => task.done).length;
    const totalTasks = state.tasks.length;
    const known = state.decks.reduce((sum, deck) => sum + deck.cards.filter(card => card.status === 'known').length, 0);
    const cards = state.decks.reduce((sum, deck) => sum + deck.cards.length, 0);
    const bars = days.map(date => { const value = logFor(date); const h = Math.max(3, Math.round(value / max * 100)); return `<div class="analytics-day"><div class="analytics-bar-area"><i class="analytics-bar" style="height:${Math.max(4, h * .58)}%"></i><i class="analytics-bar focused" style="height:${h}%"></i></div><span>${new Date(`${date}T12:00:00`).toLocaleDateString(undefined, { weekday: 'short' }).slice(0, 1)}</span></div>`; }).join('');
    const courseRows = state.courses.map(course => `<div class="course-progress-item"><div class="course-progress-top"><strong>${escapeHtml(course.name)}</strong><span>${courseProgress(course)}%</span></div>${progressMarkup(courseProgress(course), course.color)}</div>`).join('');
    return `${pageHeader('Your learning, in view', 'Progress is made of small sessions you chose to begin.', '<button class="button secondary" data-action="export-data">↧ Export workspace</button>')}<div class="insights-hero"><section class="insight-banner"><p class="eyebrow">THIS SEMESTER · YOUR SNAPSHOT</p><h2>You’re building a rhythm that belongs to you.</h2><p>Not every day needs to be perfect. The pattern is already taking shape.</p><div class="insight-stats"><div class="insight-stat"><strong>${Math.floor(total / 60)}h ${total % 60}m</strong><span>focused this week</span></div><div class="insight-stat"><strong>${completed}/${totalTasks}</strong><span>tasks completed</span></div><div class="insight-stat"><strong>${state.streak || 0} days</strong><span>learning streak</span></div></div></section><aside class="insight-quote card"><span class="quote-mark">“</span><blockquote>Small, consistent effort compounds into deep understanding.</blockquote><p>Keep showing up for the next small step.</p></aside></div><div class="analytics-grid"><section class="analytics-card card"><h3>Focus time, day by day</h3><p>Your last seven days, in minutes. No judgment in the shape of the week.</p><div class="analytics-bars">${bars}</div></section><section class="analytics-card card"><h3>Course momentum</h3><p>Topics you’ve marked as covered.</p><div class="course-progress-list">${courseRows}</div></section></div><div class="section-heading"><div><h2>Learning loops</h2><p>Tools that help information stick over time.</p></div></div><div class="course-grid"><article class="course-card card"><div class="course-card-top"><span class="course-symbol" style="background:#eaf4ff;color:#0071e3">◫</span><div class="course-card-info"><h3>Active recall</h3><p>Flashcards marked as known</p></div></div><div class="course-stat-grid" style="margin-top:16px"><div><strong>${known}</strong><span>Known</span></div><div><strong>${cards - known}</strong><span>Still learning</span></div><div><strong>${cards}</strong><span>Total cards</span></div></div><button class="text-link" data-view="flashcards" style="margin-top:10px">Continue a review ↗</button></article><article class="course-card card"><div class="course-card-top"><span class="course-symbol" style="background:#eaf4ff;color:#0071e3">✦</span><div class="course-card-info"><h3>Next best investment</h3><p>Recommended from your open work</p></div></div><p class="muted" style="font-size:10px;line-height:1.65;margin:15px 0">${escapeHtml(pendingTasks()[0]?.title || 'Choose the next step that feels clear.')}</p><button class="button primary" data-action="build-plan">Build a plan around it ↗</button></article></div>`;
  }

  function renderSettings() {
    return `${pageHeader('Make it yours', 'A few small choices for a workspace that feels like your own.', '')}<div class="settings-grid"><section class="settings-card card"><h3>Your profile</h3><p>Change the name Northstar uses to greet you.</p><form id="profileForm"><div class="form-field"><label for="profileNameInput">Your name</label><input id="profileNameInput" name="name" value="${escapeHtml(state.profile.name)}" maxlength="40" /></div><button class="button primary" style="margin-top:11px">Save profile</button></form></section><section class="settings-card card"><h3>Appearance</h3><p>Make the study space easier on your eyes.</p><div class="setting-row"><span><strong>Night mode</strong><small>Use a softer dark palette</small></span><button class="toggle ${state.theme === 'night' ? 'on' : ''}" data-action="toggle-theme" aria-label="Toggle night mode" aria-pressed="${state.theme === 'night'}"></button></div></section><section class="settings-card card"><h3>Your data</h3><p>Your workspace stays in this browser unless you export it.</p><div class="setting-row"><span><strong>Export workspace</strong><small>Download courses, tasks, notes, and cards as JSON</small></span><button class="button secondary" data-action="export-data">Export</button></div><div class="setting-row"><span><strong>Import a backup</strong><small>Restore a Northstar JSON export</small></span><button class="button secondary" data-action="import-data">Import</button><input id="importInput" type="file" accept="application/json,.json" hidden /></div></section><section class="settings-card card"><h3>Reset sample workspace</h3><p>Start fresh with the built-in courses and examples. This replaces the data stored in this browser.</p><button class="button danger-soft" data-action="reset-data">Restore sample data</button></section></div>`;
  }

  function render() {
    renderShell();
    const content = $('#pageContent');
    const screens = { overview: renderOverview, planner: renderPlanner, courses: renderCourses, notes: renderNotes, flashcards: renderFlashcards, focus: renderFocus, insights: renderInsights, settings: renderSettings };
    content.innerHTML = (screens[view] || renderOverview)();
    if (view === 'focus') {
      renderFocusPresets();
      renderFocusGoal();
      renderFocusRing();
    }
  }

  function setView(next) {
    if (!pageNames[next] && next !== 'settings') return;
    view = next;
    $('#sidebar').classList.remove('open');
    render();
    const page = $('#pageContent');
    page.classList.remove('view-enter');
    void page.offsetWidth;
    page.classList.add('view-enter');
    $('#pageContent').focus({ preventScroll: true });
  }

  function openModal(kind, id = '') {
    const editTask = kind === 'task' && id ? state.tasks.find(task => task.id === id) : null;
    const editNote = kind === 'note' && id ? state.notes.find(note => note.id === id) : null;
    const courseOptions = `<option value="">Personal study</option>${state.courses.map(course => `<option value="${escapeHtml(course.id)}">${escapeHtml(course.name)}</option>`).join('')}`;
    let title = '', description = '', fields = '', submit = 'Save';
    if (kind === 'task') {
      title = editTask ? 'Adjust this task' : 'Add a task'; description = 'Keep it concrete. A small clear next step is enough.'; submit = editTask ? 'Save changes' : 'Add to planner';
      fields = `<div class="form-grid"><div class="form-field full"><label for="taskTitle">What needs doing?</label><input id="taskTitle" name="title" required maxlength="100" placeholder="e.g. Work through practice problems" value="${escapeHtml(editTask?.title || '')}" /></div><div class="form-field"><label for="taskCourse">Course</label><select id="taskCourse" name="courseId">${state.courses.map(course => `<option value="${escapeHtml(course.id)}" ${(editTask?.courseId || '') === course.id ? 'selected' : ''}>${escapeHtml(course.name)}</option>`).join('')}<option value="" ${!editTask?.courseId ? 'selected' : ''}>Personal study</option></select></div><div class="form-field"><label for="taskDue">Due date</label><input id="taskDue" name="due" type="date" value="${escapeHtml(editTask?.due || todayISO())}" /></div><div class="form-field"><label for="taskKind">Type</label><select id="taskKind" name="kind">${['Study session','Assignment','Reading','Review','Project','Exam prep'].map(x => `<option ${editTask?.kind === x ? 'selected' : ''}>${x}</option>`).join('')}</select></div><div class="form-field"><label for="taskPriority">Priority</label><select id="taskPriority" name="priority">${['Low','Medium','High'].map(x => `<option ${editTask?.priority === x ? 'selected' : ''}>${x}</option>`).join('')}</select></div><div class="form-field"><label for="taskEstimate">Time estimate</label><select id="taskEstimate" name="estimate">${[15,20,25,30,35,40,45,50,60,75,90,120].map(x => `<option value="${x}" ${Number(editTask?.estimate || 25) === x ? 'selected' : ''}>${x} minutes</option>`).join('')}</select></div></div>`;
    } else if (kind === 'note') {
      title = editNote ? 'Edit your note' : 'Capture a note'; description = 'Keep the useful bits. Future you will thank you.'; submit = editNote ? 'Save note' : 'Save note';
      fields = `<div class="form-grid"><div class="form-field full"><label for="noteTitle">Title</label><input id="noteTitle" name="title" required maxlength="100" placeholder="Give this idea a name" value="${escapeHtml(editNote?.title || '')}" /></div><div class="form-field"><label for="noteCourse">Course</label><select id="noteCourse" name="courseId">${state.courses.map(course => `<option value="${escapeHtml(course.id)}" ${editNote?.courseId === course.id ? 'selected' : ''}>${escapeHtml(course.name)}</option>`).join('')}<option value="" ${!editNote?.courseId ? 'selected' : ''}>Personal study</option></select></div><div class="form-field"><label for="noteTag">Kind</label><select id="noteTag" name="tag">${['Lecture notes','Concept','Reading notes','Open questions','Exam prep','Idea'].map(x => `<option ${editNote?.tag === x ? 'selected' : ''}>${x}</option>`).join('')}</select></div><div class="form-field full"><label for="noteBody">Your notes</label><textarea id="noteBody" name="body" required placeholder="Write the part you want to remember…">${escapeHtml(editNote?.body || '')}</textarea></div></div>`;
    } else if (kind === 'course') {
      title = 'Add a course'; description = 'Create a home for the ideas and milestones in this class.';
      fields = `<div class="form-grid"><div class="form-field full"><label for="courseName">Course name</label><input id="courseName" name="name" required maxlength="60" placeholder="e.g. Environmental Systems" /></div><div class="form-field"><label for="courseCode">Course code</label><input id="courseCode" name="code" maxlength="20" placeholder="ENVS 204" /></div><div class="form-field"><label for="courseInstructor">Instructor</label><input id="courseInstructor" name="instructor" maxlength="50" placeholder="Name" /></div><div class="form-field"><label for="courseCredits">Credits</label><select id="courseCredits" name="credits">${[1,2,3,4,5,6].map(x => `<option value="${x}" ${x === 3 ? 'selected' : ''}>${x} credits</option>`).join('')}</select></div><div class="form-field"><label for="courseExam">Exam date</label><input id="courseExam" name="examDate" type="date" /></div><div class="form-field full"><label for="courseColor">Course color</label><select id="courseColor" name="color"><option value="#8c78dc">Violet</option><option value="#5d8fb9">Blue</option><option value="#d98773">Coral</option><option value="#8b9e50">Olive</option><option value="#c47dad">Rose</option></select></div></div>`;
    } else if (kind === 'deck') {
      title = 'Create a deck'; description = 'Make a small set of questions you can return to.';
      fields = `<div class="form-grid"><div class="form-field full"><label for="deckName">Deck name</label><input id="deckName" name="name" required maxlength="60" placeholder="e.g. Chapter 5 · Key concepts" /></div><div class="form-field full"><label for="deckCourse">Course</label><select id="deckCourse" name="courseId">${courseOptions}</select></div></div>`;
    } else if (kind === 'card') {
      title = 'Add a flashcard'; description = `Add a prompt to ${escapeHtml(selectedDeck()?.name || 'this deck')}.`;
      fields = `<div class="form-grid"><div class="form-field full"><label for="cardFront">Prompt</label><textarea id="cardFront" name="front" required maxlength="500" placeholder="What do you want to recall?"></textarea></div><div class="form-field full"><label for="cardBack">Answer</label><textarea id="cardBack" name="back" required maxlength="1000" placeholder="Write the answer in your own words…"></textarea></div></div>`;
    }
    if (!fields) return;
    $('#modalRoot').innerHTML = `<div class="modal-backdrop" data-action="backdrop-close"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle"><div class="modal-header"><div><h2 id="modalTitle">${title}</h2><p>${description}</p></div><button class="modal-close" data-action="close-modal" aria-label="Close dialog">×</button></div><form data-form="${kind}" data-id="${escapeHtml(id)}">${fields}<div class="modal-footer"><button type="button" class="button secondary" data-action="close-modal">Cancel</button><button class="button primary">${submit}</button></div></form></section></div>`;
    const focusTarget = $('#modalRoot input:not([type=date]), #modalRoot textarea');
    focusTarget?.focus();
  }

  function planCandidates() {
    const priority = { High: 0, Medium: 1, Low: 2 };
    return pendingTasks().filter(task => !task.due || dayDiff(task.due) <= 7)
      .sort((a, b) => (priority[a.priority] ?? 1) - (priority[b.priority] ?? 1) || dayDiff(a.due) - dayDiff(b.due));
  }

  function suggestPlanIds(budget) {
    let remaining = budget;
    const selected = [];
    for (const task of planCandidates()) {
      const minutes = Math.max(10, Number(task.estimate) || 25);
      if (minutes <= remaining) { selected.push(task.id); remaining -= minutes; }
    }
    return selected;
  }

  function renderPlanChoices(budget, selectedIds) {
    const root = $('#planSuggestions');
    if (!root) return;
    const candidates = planCandidates();
    root.innerHTML = candidates.length ? candidates.map(task => `<label class="plan-choice"><input type="checkbox" name="planTask" value="${escapeHtml(task.id)}" ${selectedIds.includes(task.id) ? 'checked' : ''} /><span class="plan-choice-copy"><strong>${escapeHtml(task.title)}</strong><small>${escapeHtml(courseName(task.courseId))} · ${escapeHtml(task.due ? dueLabel(task.due) : 'No due date')} · ${escapeHtml(task.priority || 'Medium')} priority</small></span><span class="plan-choice-time">${Math.max(10, Number(task.estimate) || 25)}m</span></label>`).join('') : `<div class="plan-empty">Your list is clear. Add a task to create a study plan.</div>`;
    refreshPlanTotal(budget);
  }

  function refreshPlanTotal(budget = Number($('#planBudget')?.value) || 90) {
    const checked = $$('#planSuggestions input[name="planTask"]:checked');
    const minutes = checked.reduce((sum, input) => {
      const task = state.tasks.find(item => item.id === input.value);
      return sum + Math.max(10, Number(task?.estimate) || 25);
    }, 0);
    const total = $('#planTotal');
    if (total) { total.textContent = `${minutes} / ${budget} min`; total.classList.toggle('over', minutes > budget); }
    const submit = $('#planSubmit');
    if (submit) submit.disabled = minutes === 0 || minutes > budget;
  }

  function openPlanBuilder() {
    const candidates = planCandidates();
    if (!candidates.length) { setView('planner'); showToast('Add a task and Northstar can shape a study block around it.'); return; }
    const todayPlan = state.dayPlan?.date === todayISO() ? state.dayPlan : null;
    const budget = Number(todayPlan?.budget) || 90;
    const validIds = todayPlan?.taskIds.filter(id => candidates.some(task => task.id === id)) || [];
    const suggestedIds = validIds.length ? validIds : suggestPlanIds(budget);
    $('#modalRoot').innerHTML = `<div class="modal-backdrop" data-action="backdrop-close"><section class="modal plan-modal" role="dialog" aria-modal="true" aria-labelledby="planModalTitle"><div class="modal-header"><div><p class="eyebrow">A PLAN THAT FITS YOUR DAY</p><h2 id="planModalTitle">Make room for what matters.</h2><p>Choose a time window. Northstar will suggest the most urgent tasks that fit.</p></div><button class="modal-close" data-action="close-modal" aria-label="Close dialog">×</button></div><form data-form="day-plan"><div class="plan-budget-row"><label for="planBudget">Available focus time</label><select id="planBudget" name="budget">${[25,50,90,120,180,240].map(minutes => { const hours = Math.floor(minutes / 60); const label = minutes < 60 ? `${minutes} minutes` : `${hours} hour${hours === 1 ? '' : 's'}${minutes % 60 ? ` ${minutes % 60} min` : ''}`; return `<option value="${minutes}" ${minutes === budget ? 'selected' : ''}>${label}</option>`; }).join('')}</select><strong id="planTotal"></strong></div><p class="plan-helper">Prioritizes by urgency and importance. Your due dates stay exactly as they are.</p><div class="plan-suggestions" id="planSuggestions"></div><div class="modal-footer"><button type="button" class="button secondary" data-action="close-modal">Cancel</button><button class="button primary" id="planSubmit">Save today’s plan</button></div></form></section></div>`;
    renderPlanChoices(budget, suggestedIds);
  }

  function closeModal() { $('#modalRoot').innerHTML = ''; }

  function openSearch() {
    searchQuery = '';
    $('#modalRoot').innerHTML = `<div class="modal-backdrop" data-action="backdrop-close"><section class="modal search-modal" role="dialog" aria-modal="true" aria-label="Search workspace"><div class="search-input-row"><span>⌕</span><input id="commandSearch" placeholder="Search courses, tasks, notes…" autocomplete="off" /><kbd>ESC</kbd></div><div class="search-results" id="searchResults"></div></section></div>`;
    renderSearchResults();
    $('#commandSearch')?.focus();
  }

  function renderSearchResults() {
    const root = $('#searchResults');
    if (!root) return;
    const q = searchQuery.toLowerCase().trim();
    const results = [
      ...state.tasks.map(item => ({ type: 'Task', title: item.title, subtitle: `${courseName(item.courseId)} · ${dueLabel(item.due)}`, id: item.id, action: 'open-task-focus', icon: '✓' })),
      ...state.courses.map(item => ({ type: 'Course', title: item.name, subtitle: item.code, id: item.id, action: 'open-course', icon: '▤' })),
      ...state.notes.map(item => ({ type: 'Note', title: item.title, subtitle: courseName(item.courseId), id: item.id, action: 'edit-note', icon: '▧' }))
    ].filter(item => !q || `${item.title} ${item.subtitle} ${item.type}`.toLowerCase().includes(q)).slice(0, 8);
    root.innerHTML = results.length ? results.map(item => `<button class="search-result" data-action="${item.action}" data-id="${escapeHtml(item.id)}"><span class="search-result-icon">${item.icon}</span><span><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(item.type)} · ${escapeHtml(item.subtitle)}</small></span></button>`).join('') : `<div class="empty-state" style="min-height:105px;border:0"><div><strong>No matches</strong><p>Try a course, task, or note title.</p></div></div>`;
  }

  function startFocus(taskId = state.focus.taskId) {
    if (taskId) state.focus.taskId = taskId;
    if (!state.focus.remaining || state.focus.remaining <= 0) state.focus.remaining = state.focus.duration * 60;
    state.focus.running = true;
    state.focus.endAt = Date.now() + state.focus.remaining * 1000;
    save();
    setView('focus');
  }

  function pauseFocus() {
    state.focus.remaining = timerRemaining();
    state.focus.running = false;
    state.focus.endAt = null;
    save();
    render();
  }

  function resetFocus() {
    state.focus.running = false;
    state.focus.remaining = state.focus.duration * 60;
    state.focus.endAt = null;
    save();
    render();
  }

  function updateClock() {
    const clock = $('#focusClock');
    const remaining = timerRemaining();
    if (clock) clock.textContent = clockText(remaining);
    const progress = $('#focusProgress');
    if (progress) {
      const total = Math.max(1, Number(state.focus.duration) || 25) * 60;
      const ratio = Math.min(1, Math.max(0, 1 - remaining / total));
      const circumference = 2 * Math.PI * 94;
      progress.style.strokeDasharray = String(circumference);
      progress.style.strokeDashoffset = String(circumference * (1 - ratio));
    }
  }

  function renderFocusPresets() {
    const root = $('.timer-lengths');
    if (!root) return;
    const selected = Number(state.focus.duration) || 25;
    root.replaceChildren(...[15, 25, 45, 60].map(minutes => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = selected === minutes ? 'active' : '';
      button.dataset.action = 'focus-length';
      button.dataset.value = String(minutes);
      button.setAttribute('aria-pressed', String(selected === minutes));
      button.textContent = minutes + ' min';
      return button;
    }));
  }

  function renderFocusGoal() {
    const summary = $('.planner-summary');
    if (!summary) return;
    const choices = [30, 60, 90, 120, 180, 240];
    let goal = Number(state.focus.dailyGoal) || 90;
    if (!choices.includes(goal)) {
      goal = 90;
      state.focus.dailyGoal = goal;
      save();
    }
    const minutes = Math.max(0, Number(logFor(todayISO())) || 0);
    const progress = Math.min(100, Math.round(minutes / goal * 100));
    const remaining = Math.max(0, goal - minutes);
    const options = choices.map(value => '<option value="' + value + '"' + (value === goal ? ' selected' : '') + '>' + value + ' min</option>').join('');
    const message = remaining ? remaining + ' minutes to your target' : 'Daily target reached. Nice work.';
    summary.insertAdjacentHTML('beforeend',
      '<section class="focus-goal" aria-label="Daily focus target">' +
        '<div class="focus-goal-heading"><span><strong>Daily focus target</strong><small>' + message + '</small></span><b>' + progress + '%</b></div>' +
        '<div class="focus-goal-track" role="progressbar" aria-label="Today’s focus goal progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + progress + '"><i style="width:' + progress + '%"></i></div>' +
        '<label class="focus-goal-control" for="focusGoalSelect"><span>Daily minutes</span><select id="focusGoalSelect">' + options + '</select></label>' +
      '</section>');
  }

  function renderFocusRing() {
    const dial = $('.timer-dial');
    if (!dial) return;
    let svg = $('.timer-ring', dial);
    if (!svg) {
      const namespace = 'http://www.w3.org/2000/svg';
      svg = document.createElementNS(namespace, 'svg');
      svg.classList.add('timer-ring');
      svg.setAttribute('viewBox', '0 0 200 200');
      svg.setAttribute('aria-hidden', 'true');
      const track = document.createElementNS(namespace, 'circle');
      track.setAttribute('cx', '100'); track.setAttribute('cy', '100'); track.setAttribute('r', '94');
      track.classList.add('timer-ring-track');
      const progress = document.createElementNS(namespace, 'circle');
      progress.setAttribute('id', 'focusProgress');
      progress.setAttribute('cx', '100'); progress.setAttribute('cy', '100'); progress.setAttribute('r', '94');
      progress.classList.add('timer-ring-progress');
      svg.append(track, progress);
      dial.prepend(svg);
    }
    $('.focus-room')?.classList.toggle('is-running', state.focus.running);
    updateClock();
  }

  function finishFocus() {
    const duration = Number(state.focus.duration) || 25;
    state.focus.running = false;
    state.focus.remaining = 0;
    state.focus.endAt = null;
    state.focus.sessions = (state.focus.sessions || 0) + 1;
    const log = state.studyLog.find(item => item.date === todayISO());
    if (log) log.minutes += duration;
    else state.studyLog.push({ date: todayISO(), minutes: duration });
    save(); render();
    showToast(`${duration} focused minutes. Nicely done.`);
  }

  function updateStreak() {
    const todayLog = state.studyLog.find(item => item.date === todayISO());
    if (!todayLog) state.streak = Math.max(1, Number(state.streak) || 1);
  }

  function submitForm(form) {
    const data = Object.fromEntries(new FormData(form).entries());
    const kind = form.dataset.form;
    if (kind === 'task') {
      const current = state.tasks.find(task => task.id === form.dataset.id);
      const item = { id: current?.id || makeId('task'), title: data.title.trim(), courseId: data.courseId, due: data.due || '', kind: data.kind, priority: data.priority, estimate: Number(data.estimate) || 25, done: current?.done || false };
      if (!item.title) return;
      if (current) Object.assign(current, item); else state.tasks.push(item);
      showToast(current ? 'Task updated.' : 'Added to your planner.');
    } else if (kind === 'note') {
      const current = state.notes.find(note => note.id === form.dataset.id);
      const item = { id: current?.id || makeId('note'), title: data.title.trim(), courseId: data.courseId, tag: data.tag, body: data.body.trim(), updated: todayISO() };
      if (current) Object.assign(current, item); else state.notes.unshift(item);
      showToast(current ? 'Note updated.' : 'Note saved.');
    } else if (kind === 'course') {
      const id = makeId('course');
      state.courses.push({ id, name: data.name.trim(), code: (data.code || '').trim().toUpperCase() || 'NEW 101', instructor: (data.instructor || '').trim(), credits: Number(data.credits) || 3, examDate: data.examDate || null, color: data.color, tint: tintFor(data.color), topics: [] });
      showToast('Course space created.');
    } else if (kind === 'deck') {
      const deck = { id: makeId('deck'), name: data.name.trim(), courseId: data.courseId, cards: [] };
      state.decks.push(deck); selectedDeckId = deck.id; cardIndex = 0; cardFlipped = false;
      showToast('New deck ready. Add a prompt to begin.');
    } else if (kind === 'card') {
      const deck = selectedDeck();
      if (deck) { deck.cards.push({ id: makeId('card'), front: data.front.trim(), back: data.back.trim(), status: 'new' }); cardIndex = deck.cards.length - 1; cardFlipped = false; showToast('Flashcard added.'); }
    } else if (kind === 'day-plan') {
      const budget = Number(data.budget) || 90;
      const taskIds = $$('input[name="planTask"]:checked', form).map(input => input.value);
      const minutes = taskIds.reduce((sum, id) => { const task = state.tasks.find(item => item.id === id); return sum + Math.max(10, Number(task?.estimate) || 25); }, 0);
      if (!taskIds.length || minutes > budget) { showToast('Choose tasks that fit your focus time.', 'error'); return; }
      state.dayPlan = { date: todayISO(), budget, taskIds, updatedAt: new Date().toISOString() };
      state.focus.taskId = taskIds.find(id => state.tasks.some(task => task.id === id && !task.done)) || state.focus.taskId;
      showToast(`Today’s plan is set · ${minutes} focused minutes.`);
    }
    save(); closeModal(); render();
  }

  function tintFor(color) {
    const colors = { '#8c78dc': '#eeebff', '#5d8fb9': '#e9f3fa', '#d98773': '#fff0eb', '#8b9e50': '#eef3df', '#c47dad': '#faeaf4' };
    return colors[color] || '#efeff7';
  }

  function exportData() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a'); link.href = url; link.download = `northstar-backup-${todayISO()}.json`; link.click();
    URL.revokeObjectURL(url); showToast('Workspace backup downloaded.');
  }

  function importData(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(String(reader.result || ''));
        if (!Array.isArray(imported.courses) || !Array.isArray(imported.tasks) || !Array.isArray(imported.notes) || !Array.isArray(imported.decks)) throw new Error('Not a Northstar workspace');
        state = { ...fresh, ...imported, focus: { ...fresh.focus, ...(imported.focus || {}) }, profile: { ...fresh.profile, ...(imported.profile || {}) } };
        selectedDeckId = state.decks[0]?.id || ''; cardIndex = 0; save(); render(); showToast('Workspace restored from backup.');
      } catch (_) { showToast('That file is not a valid Northstar backup.', 'error'); }
    };
    reader.readAsText(file);
  }

  function handleAction(action, element, eventObj) {
    const id = element.dataset.id;
    switch (action) {
      case 'add-task': openModal('task'); break;
      case 'add-task-course': openModal('task'); $('#modalRoot select[name="courseId"]') && ($('#modalRoot select[name="courseId"]').value = id); break;
      case 'add-note': openModal('note'); break;
      case 'add-course': openModal('course'); break;
      case 'add-deck': openModal('deck'); break;
      case 'add-card': if (selectedDeck()) openModal('card'); else showToast('Create a deck first.', 'error'); break;
      case 'settings': setView('settings'); break;
      case 'search': openSearch(); break;
      case 'close-modal': closeModal(); break;
      case 'backdrop-close': if (element === eventObj.target) closeModal(); break;
      case 'mobile-menu': $('#sidebar').classList.toggle('open'); break;
      case 'toggle-task': {
        const task = state.tasks.find(item => item.id === id);
        if (task) { task.done = !task.done; if (task.done) showToast('Task complete. Keep that momentum.'); save(); render(); }
        break;
      }
      case 'edit-task': openModal('task', id); break;
      case 'task-menu': {
        const task = state.tasks.find(item => item.id === id);
        if (task && window.confirm(`Delete “${task.title}” from your planner?`)) { state.tasks = state.tasks.filter(item => item.id !== id); save(); render(); showToast('Task removed.'); }
        break;
      }
      case 'build-plan': {
        openPlanBuilder();
        break;
      }
      case 'open-task-focus': {
        const task = state.tasks.find(item => item.id === id);
        if (task) { closeModal(); state.focus.taskId = task.id; save(); setView('focus'); }
        break;
      }
      case 'planner-range': plannerRange = element.dataset.value; render(); break;
      case 'open-course': closeModal(); openCourseId = id; setView('courses'); break;
      case 'toggle-course-detail': openCourseId = openCourseId === id ? '' : id; render(); break;
      case 'toggle-topic': {
        const course = getCourse(element.dataset.course);
        const topic = course?.topics?.find(item => item.id === id);
        if (topic) { topic.done = !topic.done; save(); render(); showToast(topic.done ? 'Milestone marked complete.' : 'Milestone reopened.'); }
        break;
      }
      case 'edit-note': openModal('note', id); break;
      case 'select-deck': selectedDeckId = id; cardIndex = 0; cardFlipped = false; render(); break;
      case 'flip-card': cardFlipped = !cardFlipped; render(); break;
      case 'review-card': {
        const deck = selectedDeck();
        if (!deck?.cards?.length) break;
        const card = deck.cards[cardIndex % deck.cards.length];
        card.status = element.dataset.status === 'known' ? 'known' : 'again';
        cardIndex = (cardIndex + 1) % deck.cards.length; cardFlipped = false; save(); render();
        if (deck.cards.every(item => item.status === 'known')) showToast('Deck complete. That knowledge is getting stronger.');
        break;
      }
      case 'focus-toggle': state.focus.running ? pauseFocus() : startFocus(state.focus.taskId); break;
      case 'focus-reset': resetFocus(); showToast('Focus timer reset.'); break;
      case 'focus-length': state.focus.duration = Number(element.dataset.value) || 25; state.focus.remaining = state.focus.duration * 60; state.focus.running = false; state.focus.endAt = null; save(); render(); break;
      case 'fullscreen-focus': document.body.classList.toggle('focus-fullscreen'); element.textContent = document.body.classList.contains('focus-fullscreen') ? '⛶ Exit fullscreen' : '⛶ Fullscreen'; break;
      case 'toggle-theme': state.theme = state.theme === 'night' ? 'light' : 'night'; save(); render(); break;
      case 'export-data': exportData(); break;
      case 'import-data': $('#importInput')?.click(); break;
      case 'reset-data': if (window.confirm('Restore the sample workspace? Your current browser data will be replaced. Export a backup first if you want to keep it.')) { state = sampleData(); selectedDeckId = state.decks[0]?.id || ''; cardIndex = 0; save(); render(); showToast('Sample workspace restored.'); } break;
      case 'notifications': {
        const next = pendingTasks()[0];
        showToast(next ? `Next up: ${next.title}` : 'You’re all caught up.');
        break;
      }
      case 'semester-menu': showToast('Fall semester · Week 14'); break;
    }
  }

  document.addEventListener('click', event => {
    const action = event.target.closest('[data-action]');
    if (action) { handleAction(action.dataset.action, action, event); return; }
    const route = event.target.closest('[data-view]');
    if (route) { event.preventDefault(); setView(route.dataset.view); }
  });

  document.addEventListener('submit', event => {
    const form = event.target.closest('form[data-form]');
    if (form) { event.preventDefault(); submitForm(form); return; }
    if (event.target.id === 'profileForm') {
      event.preventDefault(); const value = new FormData(event.target).get('name')?.toString().trim();
      if (value) { state.profile.name = value; save(); render(); showToast('Profile updated.'); }
    }
  });

  document.addEventListener('input', event => {
    if (event.target.id === 'noteSearch') { noteQuery = event.target.value; const cursor = event.target.selectionStart; render(); const input = $('#noteSearch'); input?.focus(); input?.setSelectionRange(cursor, cursor); }
    if (event.target.id === 'commandSearch') { searchQuery = event.target.value; renderSearchResults(); }
  });

  document.addEventListener('change', event => {
    if (event.target.id === 'plannerCourse') { plannerCourse = event.target.value; render(); }
    if (event.target.id === 'focusTaskSelect') { state.focus.taskId = event.target.value; save(); render(); }
    if (event.target.id === 'focusGoalSelect') {
      const goal = Number(event.target.value);
      if ([30, 60, 90, 120, 180, 240].includes(goal)) { state.focus.dailyGoal = goal; save(); render(); }
    }
    if (event.target.id === 'planBudget') renderPlanChoices(Number(event.target.value) || 90, suggestPlanIds(Number(event.target.value) || 90));
    if (event.target.matches('#planSuggestions input[name="planTask"]')) refreshPlanTotal();
    if (event.target.id === 'importInput' && event.target.files?.[0]) importData(event.target.files[0]);
  });

  document.addEventListener('keydown', event => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); openSearch(); return; }
    if (event.key === 'Escape' && $('#modalRoot').innerHTML) { closeModal(); return; }
    if (event.target.closest('.flashcard') && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); cardFlipped = !cardFlipped; render(); return; }
    if (!event.target.matches('input,textarea,select') && /^[1-7]$/.test(event.key)) { const routes = ['overview','planner','courses','notes','flashcards','focus','insights']; setView(routes[Number(event.key) - 1]); }
  });

  window.setInterval(() => {
    if (state.focus.running) {
      if (timerRemaining() <= 0) finishFocus(); else updateClock();
    }
  }, 1000);

  if (state.focus.running && timerRemaining() <= 0) finishFocus();
  updateStreak();
  render();
})();


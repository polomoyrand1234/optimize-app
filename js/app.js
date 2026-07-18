/* Optimize — V5.0 Stable
   Application PWA locale de productivité gamifiée.
   Profil enrichi, événements mensuels, prestige et identité sonore.
*/

const APP_MODE = 'local-personal';
const APP_VERSION = '5.0.0';
const BACKUP_FORMAT = 'optimize-local-backup';
const BACKUP_SCHEMA_VERSION = 1;
const MAX_BACKUP_SIZE = 25 * 1024 * 1024;

const TABLES = [
  'profiles','tasks','events','projects','subjects','topics','objectives','homework','ideas','budget_entries','deadlines',
  'course_followups','documents','site_links','progress_journal','purchases','skills','contacts','creative_projects',
  'personal_events','inventory_items','game_state','reward_cards','companions','secret_codes',
  'user_reward_cards','user_companions','user_secret_codes'
];

const PAGES = {
  dashboard: 'Accueil', todayHub: 'Aujourd’hui', organizationHub: 'Organisation', progressionHub: 'Progression', profileHub: 'Profil',
  profile: 'Mon profil', qg: 'QG', collection: 'Collection', cards: 'Cartes', companions: 'Compagnons', codex: 'Codex', quests: 'Quêtes', gacha: 'Gacha', shop: 'Boutique', notifications: 'Notifications', seasons: 'Saisons', day: 'Ma journée', checklist: 'Checklist', planning: 'Planning', projects: 'Projets', revisions: 'Révisions',
  objectives: 'Objectifs', homework: 'Devoirs', ideas: 'Carnet d’idées', budget: 'Budget étudiant', deadlines: 'Examens',
  courses: 'Suivi des cours', documents: 'Documents', sites: 'Mes sites', journal: 'Journal', purchases: 'Achats', skills: 'Compétences',
  contacts: 'Contacts', creative: 'Projets créatifs', agenda: 'Agenda perso', inventory: 'Inventaire', backups: 'Sauvegardes', roles: 'Rôles', prestige: 'Prestige', settings: 'Paramètres'
};

const HUBS = {
  todayHub: {
    title: 'Aujourd’hui', icon: '☀️', description: 'Tout ce qui t’aide à piloter la journée sans te disperser.',
    items: [
      ['dashboard','Accueil','Vue générale et priorités','🏠'], ['day','Ma journée','Tâches prévues aujourd’hui','🌤️'],
      ['checklist','Checklist','Actions rapides à terminer','✅'], ['planning','Planning','Créneaux et organisation du temps','🗓️'],
      ['agenda','Agenda personnel','Événements personnels','📅'], ['notifications','Notifications','Alertes et récompenses','🔔']
    ]
  },
  organizationHub: {
    title: 'Organisation', icon: '🧭', description: 'Tes projets, tes études, tes idées et toutes tes ressources utiles.',
    items: [
      ['projects','Projets','Suivre les projets en cours','🚀'], ['objectives','Objectifs','Fixer et mesurer tes objectifs','🎯'],
      ['revisions','Révisions','Matières et chapitres','📚'], ['homework','Devoirs','Travail scolaire à rendre','✍️'],
      ['deadlines','Examens','Échéances importantes','⏳'], ['courses','Suivi des cours','Compréhension et rattrapage','🎓'],
      ['ideas','Carnet d’idées','Capturer tes nouvelles idées','💡'], ['creative','Projets créatifs','YouTube, dessin et créations','🎬'],
      ['documents','Documents','Démarches et liens importants','📄'], ['sites','Mes sites','Ton hub de liens web','🌐'],
      ['journal','Journal','Suivre ton évolution','📓'], ['budget','Budget','Entrées et dépenses','💶'],
      ['purchases','Achats','Liste des achats envisagés','🛒'], ['contacts','Contacts','Personnes et coordonnées','👥'],
      ['inventory','Inventaire','Matériel et objets personnels','📦']
    ]
  },
  progressionHub: {
    title: 'Progression', icon: '⚡', description: 'Tes compétences et la partie gamifiée qui récompense ta régularité.',
    items: [
      ['skills','Compétences','Suivre ce que tu apprends','🧠'], ['quests','Quêtes','Missions et objectifs gamifiés','⚔️'],
      ['qg','QG','Ton quartier général','🏰'], ['collection','Collection','Toutes tes récompenses','🏆'],
      ['cards','Cartes','Cartes obtenues et équipées','🃏'], ['companions','Compagnons','Personnages débloqués','🤖'],
      ['codex','Codex','Découvrir les éléments du jeu','📖'], ['gacha','Gacha','Utiliser les tickets gagnés','🎰'],
      ['shop','Boutique','Dépenser les tickets','🛍️'], ['seasons','Saisons','Événements et collections','🍂']
    ]
  },
  profileHub: {
    title: 'Profil', icon: '👤', description: 'Ton identité Optimize, tes statistiques et les réglages de l’application.',
    items: [
      ['profile','Mon profil','Niveau, badges et statistiques','👤'], ['qg','Mon QG','Personnalisation et éléments équipés','🏠'],
      ['backups','Sauvegardes','Importer ou exporter toutes les données','💾'],
      ['roles','Rôles','Statut local et privilèges','🛡️'], ['prestige','Prestige','Cycles après le niveau 100','⭐'],
      ['settings','Paramètres','Préférences et gestion locale','⚙️'], ['dashboard','Retour à l’accueil','Revenir au tableau de bord','↩️']
    ]
  }
};

const BASE_NAV_LABELS = { ...PAGES };

const CATEGORY_COLORS = {
  revisions: '#4faaa2', projet: '#214f71', perso: '#ef8069', sport: '#7da85b', repos: '#9f8f7a', important: '#d96864',
  cours: '#8667a8', administratif: '#ed9b5f', later: '#7a8790', urgent: '#d96864', autre: '#6d7a80',
  youtube: '#d96864', montage: '#8667a8', dessin: '#ed9b5f', site: '#214f71', code: '#4faaa2', ecole: '#8667a8', tech: '#214f71',
  nourriture: '#7da85b', transport: '#4faaa2', sorties: '#ef8069', abonnements: '#8667a8', materiel: '#ed9b5f', vetements: '#ef8069',
  examen: '#d96864', oral: '#ed9b5f', rendu: '#8667a8', concours: '#214f71', famille: '#ef8069', amis: '#4faaa2'
};

const CATEGORY_LABELS = {
  revisions: 'Révisions', projet: 'Projet', perso: 'Perso', sport: 'Sport', repos: 'Repos', important: 'Important', cours: 'Cours',
  administratif: 'Administratif', later: 'À faire plus tard', urgent: 'Urgent', autre: 'Autre', youtube: 'YouTube', montage: 'Montage',
  dessin: 'Dessin', site: 'Site web', code: 'Code', ecole: 'École', tech: 'Tech', nourriture: 'Nourriture', transport: 'Transport',
  sorties: 'Sorties', abonnements: 'Abonnements', materiel: 'Matériel', vetements: 'Vêtements', examen: 'Examen', oral: 'Oral',
  rendu: 'Rendu', concours: 'Concours', famille: 'Famille', amis: 'Amis'
};

const OPTIONS = {
  taskCategory: ['urgent','cours','revisions','projet','perso','administratif','later','autre'],
  planCategory: ['revisions','projet','cours','perso','sport','repos','important','autre'],
  priority: ['basse','moyenne','haute','urgente'],
  objectiveScope: ['jour','semaine','mois','long_terme'],
  objectiveStatus: ['not_started','in_progress','done','abandoned'],
  workStatus: ['todo','in_progress','done'],
  revisionStatus: ['not_started','in_progress','completed'],
  projectStatus: ['active','paused','done'],
  ideaStatus: ['brute','developper','in_progress','done'],
  budgetType: ['expense','income'],
  understanding: ['bon','moyen','a_revoir'],
  documentStatus: ['a_faire','demande','recu','envoye','valide'],
  mood: ['bien','moyen','complique'],
  purchaseStatus: ['a_acheter','achete'],
  level: ['debutant','moyen','bon','avance'],
  creativeStatus: ['idee','preparation','in_progress','done'],
  condition: ['neuf','bon','abime','a_remplacer'],
  inventoryStatus: ['utilise','prete','perdu','a_remplacer']
};

const LABELS = {
  basse: 'Basse', moyenne: 'Moyenne', haute: 'Haute', urgente: 'Urgente', jour: 'Jour', semaine: 'Semaine', mois: 'Mois', long_terme: 'Long terme',
  not_started: 'Pas commencé', in_progress: 'En cours', done: 'Terminé', abandoned: 'Abandonné', todo: 'À faire', completed: 'Terminé',
  active: 'En cours', paused: 'En pause', brute: 'Idée brute', developper: 'À développer', expense: 'Dépense', income: 'Revenu',
  bon: 'Bon', moyen: 'Moyen', a_revoir: 'À revoir', a_faire: 'À faire', demande: 'Demandé', recu: 'Reçu', envoye: 'Envoyé', valide: 'Validé',
  bien: 'Bien', complique: 'Compliqué', a_acheter: 'À acheter', achete: 'Acheté', debutant: 'Débutant', avance: 'Avancé',
  idee: 'Idée', preparation: 'Préparation', neuf: 'Neuf', abime: 'Abîmé', a_remplacer: 'À remplacer', utilise: 'Utilisé', prete: 'Prêté', perdu: 'Perdu'
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const uid = () => crypto?.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
const escapeHtml = (value = '') => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#039;');
const sanitizeDisplayName = (value = '') => String(value || '').trim().replace(/[^a-zA-Z0-9À-ÿ._ -]/g, '').slice(0, 40) || 'joueur';
const todayISO = () => new Date().toISOString().slice(0,10);
const currentDateTimeLocal = () => toDateTimeLocal(new Date());
const labelOf = value => LABELS[value] || CATEGORY_LABELS[value] || value || '—';

function toDateTimeLocal(value) {
  const d = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  const pad = n => String(n).padStart(2,'0');
  return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
function formatDate(value) {
  if (!value) return 'Sans date';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return new Intl.DateTimeFormat('fr-FR', { day:'2-digit', month:'short', year:'numeric' }).format(d);
}
function formatDateTime(value) {
  if (!value) return 'Sans date';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return new Intl.DateTimeFormat('fr-FR', { day:'2-digit', month:'short', hour:'2-digit', minute:'2-digit' }).format(d);
}
function daysUntil(value) {
  if (!value) return null;
  const target = new Date(value);
  if (Number.isNaN(target.getTime())) return null;
  const today = new Date(); today.setHours(0,0,0,0);
  target.setHours(0,0,0,0);
  return Math.ceil((target - today) / 86400000);
}
function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function cloneJson(value) {
  return JSON.parse(JSON.stringify(value));
}
function backupFileStamp(date = new Date()) {
  const pad = value => String(value).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}_${pad(date.getHours())}-${pad(date.getMinutes())}`;
}
function downloadJsonFile(filename, payload) {
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type:'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function cleanImportedRow(row) {
  if (!row || typeof row !== 'object' || Array.isArray(row)) return null;
  const copy = cloneJson(row);
  delete copy.user_id;
  return copy;
}
function normalizeImportedRows(value) {
  if (Array.isArray(value)) return value.map(cleanImportedRow).filter(Boolean);
  if (value && typeof value === 'object') {
    const row = cleanImportedRow(value);
    return row ? [row] : [];
  }
  return [];
}
function stateSummary(state = {}) {
  const userTables = TABLES.filter(table => !['profiles','reward_cards','companions','secret_codes'].includes(table));
  const items = userTables.reduce((total, table) => total + (Array.isArray(state[table]) ? state[table].length : 0), 0);
  return {
    totalItems: items,
    tasks: Array.isArray(state.tasks) ? state.tasks.length : 0,
    projects: Array.isArray(state.projects) ? state.projects.length : 0,
    journalEntries: Array.isArray(state.progress_journal) ? state.progress_journal.length : 0,
    objectives: Array.isArray(state.objectives) ? state.objectives.length : 0
  };
}
function createBackupPayload() {
  const state = cloneJson(app.provider.ensureData());
  const profile = {
    username: sanitizeDisplayName(app.provider.user?.username || state._meta?.username || 'joueur')
  };
  return {
    format: BACKUP_FORMAT,
    schemaVersion: BACKUP_SCHEMA_VERSION,
    appVersion: APP_VERSION,
    exportedAt: new Date().toISOString(),
    profile,
    summary: stateSummary(state),
    state
  };
}
function exportOptimizeBackup() {
  const payload = createBackupPayload();
  app.provider.state._meta.lastExportAt = payload.exportedAt;
  app.provider.saveState();
  downloadJsonFile(`optimize-sauvegarde-${backupFileStamp()}.json`, payload);
  showToast('Sauvegarde exportée.');
}
function extractImportedBackup(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) throw new Error('Le fichier JSON est invalide.');

  let source = null;
  let username = 'joueur';
  let sourceFormat = 'inconnu';

  if (raw.format === BACKUP_FORMAT && raw.state && typeof raw.state === 'object') {
    source = raw.state;
    username = raw.profile?.username || raw.state?._meta?.username || 'joueur';
    sourceFormat = `${BACKUP_FORMAT}-v${raw.schemaVersion || 1}`;
  } else if (raw.tables && typeof raw.tables === 'object') {
    source = raw.tables;
    username = raw.login?.username || 'joueur';
    sourceFormat = raw.format || 'ancien-export-supabase';
  } else if (TABLES.some(table => Array.isArray(raw[table])) || raw._meta) {
    source = raw;
    username = raw._meta?.username || 'joueur';
    sourceFormat = 'ancien-stockage-local';
  } else {
    throw new Error('Format de sauvegarde non reconnu.');
  }

  const state = {};
  TABLES.forEach(table => { state[table] = normalizeImportedRows(source[table]); });
  const importedAt = new Date().toISOString();
  state._meta = {
    username: sanitizeDisplayName(username),
    createdAt: source._meta?.createdAt || importedAt,
    importedAt,
    sourceFormat
  };

  const recognizedTables = TABLES.filter(table => Object.prototype.hasOwnProperty.call(source, table));
  if (!recognizedTables.length) throw new Error('Aucune donnée Optimize reconnue dans ce fichier.');

  return { state, profile:{ username: state._meta.username }, sourceFormat, summary: stateSummary(state) };
}
async function importOptimizeBackupFile(file) {
  if (!file) return;
  if (file.size > MAX_BACKUP_SIZE) throw new Error('La sauvegarde dépasse la taille maximale de 25 Mo.');
  const text = await file.text();
  let raw;
  try { raw = JSON.parse(text); }
  catch { throw new Error('Le fichier sélectionné n’est pas un JSON valide.'); }
  const imported = extractImportedBackup(raw);
  const summary = imported.summary;
  const details = `${summary.totalItems} élément(s), ${summary.tasks} tâche(s), ${summary.projects} projet(s), ${summary.journalEntries} entrée(s) de journal.`;
  const accepted = confirm(`Importer cette sauvegarde ?\n\n${details}\n\nLes données actuellement présentes dans ce navigateur seront remplacées.`);
  if (!accepted) return;
  app.provider.saveRollback();
  app.provider.replaceState(imported.state, imported.profile);
  alert('Sauvegarde importée avec succès. Optimize va maintenant se recharger.');
  window.location.reload();
}
function renderBackupsPage(container) {
  const state = app.provider.ensureData();
  const summary = stateSummary(state);
  const lastExport = state._meta?.lastExportAt ? formatDateTime(state._meta.lastExportAt) : 'Jamais';
  const lastImport = state._meta?.importedAt ? formatDateTime(state._meta.importedAt) : 'Jamais';
  container.innerHTML = `
    <section class="hero soft-card game-panel">
      <p class="eyebrow">Sauvegardes locales</p>
      <h3>Emporte toutes tes données avec toi</h3>
      <p class="muted">Exporte un fichier JSON sur ton ordinateur, puis importe-le sur un autre appareil ou après une réinstallation.</p>
    </section>
    <section class="grid-2 backup-actions-grid">
      <article class="card backup-card">
        <span class="backup-icon" aria-hidden="true">📤</span>
        <h3>Exporter une sauvegarde</h3>
        <p class="muted">Télécharge toutes tes données, ta progression, tes projets, ton journal et tes réglages.</p>
        <button class="primary-btn" id="export-backup-btn" type="button">Exporter maintenant</button>
      </article>
      <article class="card backup-card">
        <span class="backup-icon" aria-hidden="true">📥</span>
        <h3>Importer une sauvegarde</h3>
        <p class="muted">Compatible avec les sauvegardes locales Optimize et les anciens exports Supabase.</p>
        <input id="import-backup-input" class="visually-hidden" type="file" accept=".json,application/json" />
        <button class="ghost-btn" id="import-backup-btn" type="button">Choisir un fichier JSON</button>
      </article>
    </section>
    <section class="card">
      <div class="item-head"><div><h3>État actuel</h3><p class="muted">Données conservées dans ce navigateur.</p></div><span class="badge teal">${summary.totalItems} éléments</span></div>
      <div class="stat-grid"><div class="stat-tile"><strong>${summary.tasks}</strong><span>Tâches</span></div><div class="stat-tile"><strong>${summary.projects}</strong><span>Projets</span></div><div class="stat-tile"><strong>${summary.journalEntries}</strong><span>Journal</span></div><div class="stat-tile"><strong>${summary.objectives}</strong><span>Objectifs</span></div></div>
      <div class="list backup-status-list"><div class="list-item"><strong>Dernier export</strong><span class="muted">${escapeHtml(lastExport)}</span></div><div class="list-item"><strong>Dernier import</strong><span class="muted">${escapeHtml(lastImport)}</span></div><div class="list-item"><strong>Version</strong><span class="muted">Optimize ${APP_VERSION}</span></div></div>
    </section>
    <section class="card warning-card"><h3>À savoir</h3><p class="muted">L’import remplace les données de l’appareil utilisé. Garde plusieurs fichiers datés dans un cloud ou sur une clé USB.</p></section>`;

  $('#export-backup-btn')?.addEventListener('click', exportOptimizeBackup);
  const input = $('#import-backup-input');
  $('#import-backup-btn')?.addEventListener('click', () => input?.click());
  input?.addEventListener('change', async event => {
    const file = event.target.files?.[0];
    event.target.value = '';
    try { await importOptimizeBackupFile(file); }
    catch (error) { alert(error.message || 'Impossible d’importer cette sauvegarde.'); }
  });
}
function progressGradient(percent) {
  if (percent >= 80) return 'linear-gradient(90deg, #7da85b, #4faaa2)';
  if (percent >= 40) return 'linear-gradient(90deg, #ed9b5f, #f1b66e)';
  return 'linear-gradient(90deg, #d96864, #ef8069)';
}
function progressHtml(percent) {
  const safe = Math.max(0, Math.min(100, Math.round(percent || 0)));
  return `<div class="progress-line"><span>Progression</span><span>${safe}%</span></div><div class="progress-shell"><div class="progress-bar" style="width:${safe}%;background:${progressGradient(safe)}"></div></div>`;
}
function badge(value, colorClass = '') { return value ? `<span class="badge ${colorClass}">${escapeHtml(labelOf(value))}</span>` : ''; }

const SECRET_BADGE_DEFS = [
  { id:'konami', icon:'🎮', title:'Konami Organizer', hint:'Indice : un vieux code de gamer.', desc:'Tu as trouvé le code Konami dans Optimize.' },
  { id:'logo_hunter', icon:'🌀', title:'Logo Hunter', hint:'Indice : le logo aime les clics répétés.', desc:'Tu as cliqué plusieurs fois sur le logo Optimize.' },
  { id:'optimize_core', icon:'⚡', title:'Optimize Core', hint:'Indice : écris le nom de l’application.', desc:'Tu as tapé OPTIMIZE et réveillé le noyau.' },
  { id:'ggwp', icon:'🏆', title:'GG WP', hint:'Indice : message de fin de game.', desc:'Tu as tapé GGWP. Bien joué.' },
  { id:'debugger', icon:'🐞', title:'Glitch Hunter', hint:'Indice : le mot préféré des devs quand ça bug.', desc:'Tu as tapé DEBUG. Chasseur de bugs validé.' },
  { id:'midnight', icon:'🌙', title:'Noctambule', hint:'Indice : certaines heures cachent des secrets.', desc:'Tu as utilisé Optimize tard dans la nuit.' }
];
function secretStorageKey() {
  const id = app?.provider?.user?.id || app?.provider?.user?.username || 'local';
  return `optimize_secret_badges_v23_${id}`;
}
function getUnlockedSecretBadges() {
  try { return new Set(JSON.parse(localStorage.getItem(secretStorageKey())) || []); }
  catch { return new Set(); }
}
function unlockSecretBadge(id) {
  const def = SECRET_BADGE_DEFS.find(b => b.id === id);
  if (!def) return;
  const unlocked = getUnlockedSecretBadges();
  if (unlocked.has(id)) return;
  unlocked.add(id);
  localStorage.setItem(secretStorageKey(), JSON.stringify([...unlocked]));
  confetti();
  showToast(`Badge secret débloqué : ${def.title} !`);
  app?.updateHud?.();
  if (app?.currentPage === 'profile') setTimeout(() => app.showPage('profile'), 350);
}
function secretBadgesForStats() {
  const unlocked = getUnlockedSecretBadges();
  return SECRET_BADGE_DEFS.map(def => ({ ...def, secret:true, unlocked: unlocked.has(def.id) }));
}
function setupEasterEggs() {
  if (window.__optimizeEasterEggsReady) return;
  window.__optimizeEasterEggsReady = true;
  let logoClicks = 0;
  document.addEventListener('click', event => {
    if (!event.target.closest('.sidebar-logo, .brand-icon')) return;
    logoClicks += 1;
    if (logoClicks === 7) unlockSecretBadge('logo_hunter');
    clearTimeout(setupEasterEggs.logoTimer);
    setupEasterEggs.logoTimer = setTimeout(() => { logoClicks = 0; }, 2200);
  });
  const konami = ['arrowup','arrowup','arrowdown','arrowdown','arrowleft','arrowright','arrowleft','arrowright','b','a'];
  let keys = [];
  let typed = '';
  document.addEventListener('keydown', event => {
    const key = event.key.toLowerCase();
    keys.push(key); keys = keys.slice(-konami.length);
    if (keys.join('|') === konami.join('|')) unlockSecretBadge('konami');
    if (key.length === 1 && /[a-z0-9]/.test(key)) {
      typed = (typed + key).slice(-24);
      if (typed.endsWith('optimize')) unlockSecretBadge('optimize_core');
      if (typed.endsWith('ggwp')) unlockSecretBadge('ggwp');
      if (typed.endsWith('debug')) unlockSecretBadge('debugger');
    }
  });
  const hour = new Date().getHours();
  if (hour >= 0 && hour < 5) setTimeout(() => unlockSecretBadge('midnight'), 900);
}

function emptyState(text = 'Ajoute un premier élément pour commencer.') { return `<div class="empty-state"><strong>Rien pour l’instant.</strong><p>${escapeHtml(text)}</p></div>`; }
function optionList(options, selected = '') { return options.map(v => `<option value="${escapeHtml(v)}" ${selected === v ? 'selected' : ''}>${escapeHtml(labelOf(v))}</option>`).join(''); }
function categoryOptions(options, selected = 'autre') { return options.map(v => `<option value="${v}" ${selected === v ? 'selected' : ''}>${escapeHtml(labelOf(v))}</option>`).join(''); }
function colorFor(category = 'autre') { return CATEGORY_COLORS[category] || CATEGORY_COLORS.autre; }
function dateLabel() { return new Intl.DateTimeFormat('fr-FR', { weekday:'long', day:'numeric', month:'long' }).format(new Date()); }

function safeCount(rows, predicate = () => true) { return Array.isArray(rows) ? rows.filter(predicate).length : 0; }
async function getRawDataForStats() {
  const tables = ['tasks','events','objectives','projects','homework','skills','creative_projects','site_links','progress_journal','deadlines','purchases','ideas'];
  const data = {};
  await Promise.all(tables.map(async table => {
    try { data[table] = await app.load(table); }
    catch { data[table] = []; }
  }));
  return data;
}
async function getGameStats() {
  const data = await getRawDataForStats();
  const completedTasks = safeCount(data.tasks, t => t.completed);
  const objectivesDone = safeCount(data.objectives, o => o.status === 'done');
  const activeObjectives = safeCount(data.objectives, o => o.status !== 'done' && o.status !== 'abandoned');
  const homeworkDone = safeCount(data.homework, h => h.status === 'done');
  const activeHomework = safeCount(data.homework, h => h.status !== 'done');
  const projectsDone = safeCount(data.projects, pr => pr.status === 'done');
  const activeProjects = safeCount(data.projects, pr => pr.status !== 'done');
  const creativeDone = safeCount(data.creative_projects, cp => cp.status === 'done');
  const boughtItems = safeCount(data.purchases, p => p.status === 'achete');
  const skillProgress = (data.skills || []).reduce((sum, sk) => sum + Number(sk.progress || 0), 0);
  const baseXp = completedTasks * 32 + objectivesDone * 175 + homeworkDone * 88 + projectsDone * 225 + creativeDone * 165 + boughtItems * 24 + (data.progress_journal || []).length * 58 + (data.site_links || []).length * 30 + (data.deadlines || []).length * 38 + (data.ideas || []).length * 16 + Math.round(skillProgress * 3.1);
  let state = defaultGameState();
  try { const rows = await app.load('game_state'); if (rows[0]) state = normalizeGameState(rows[0]); } catch {}
  const cards = await loadRewardCards().catch(() => DEFAULT_REWARD_CARDS);
  const equippedRewards = (state.unlocked_rewards || []).map(rewardById).filter(Boolean).filter(r => {
    if (r.type === 'theme') return state.equipped_theme === r.value;
    if (r.type === 'title') return state.equipped_title === r.value || state.equipped_title_2 === r.value;
    if (r.type === 'animation') return state.equipped_animation === r.value;
    if (r.type === 'companion') return (state.equipped_companions || []).includes(r.id);
    if (r.type === 'title_slot') return (state.unlocked_rewards || []).includes(r.id);
    return false;
  });
  const equippedCards = (state.equipped_cards || []).map(id => cards.find(c => c.id === id)).filter(Boolean);
  const rewardBoost = equippedRewards.reduce((sum, r) => sum + getRewardBoost(r, state), 0);
  const cardBoost = equippedCards.reduce((sum, c) => sum + getCardBoost(c, state), 0);
  const boostPercent = Math.min(MAX_XP_BOOST, Math.max(0, rewardBoost + cardBoost));
  const xp = Math.floor(baseXp * (1 + boostPercent / 100));
  const levelSize = 72;
  const level = Math.max(1, Math.floor(xp / levelSize) + 1);
  const levelBase = (level - 1) * levelSize;
  const nextLevel = level * levelSize;
  const levelPercent = Math.max(0, Math.min(100, ((xp - levelBase) / levelSize) * 100));
  const badges = [
    { icon:'🎯', title:'Première quête', desc:'Valide ton premier objectif.', unlocked: objectivesDone >= 1 },
    { icon:'✅', title:'Pilote de tâches', desc:'Termine 10 tâches.', unlocked: completedTasks >= 10 },
    { icon:'🧠', title:'Skill builder', desc:'Ajoute une compétence.', unlocked: (data.skills || []).length >= 1 },
    { icon:'🌐', title:'Architecte web', desc:'Ajoute 3 sites dans ton portail.', unlocked: (data.site_links || []).length >= 3 },
    { icon:'📘', title:'Étudiant organisé', desc:'Termine 5 devoirs.', unlocked: homeworkDone >= 5 },
    { icon:'🚀', title:'Créatif actif', desc:'Termine un projet créatif.', unlocked: creativeDone >= 1 },
    { icon:'📝', title:'Journal de bord', desc:'Écris 3 entrées de progression.', unlocked: (data.progress_journal || []).length >= 3 },
    { icon:'💰', title:'Gestionnaire', desc:'Coche 5 achats comme achetés.', unlocked: boughtItems >= 5 },
    { icon:'🕹️', title:'Gacha Ready', desc:'Atteins le niveau 2.', unlocked: level >= GACHA_UNLOCK_LEVEL },
    { icon:'🏪', title:'Boutique ouverte', desc:'Atteins le niveau 5.', unlocked: level >= SHOP_UNLOCK_LEVEL },
    { icon:'🧩', title:'Collectionneur', desc:'Débloque au moins 8 badges.', unlocked: false },
    { icon:'🔗', title:'Hub master', desc:'Épingle 5 sites sur l’accueil.', unlocked: safeCount(data.site_links, s => s.pinned) >= 5 },
    { icon:'⚔️', title:'Boss hunter', desc:'Ajoute 3 grosses échéances.', unlocked: (data.deadlines || []).length >= 3 },
    { icon:'🛠️', title:'Build maker', desc:'Crée 3 projets créatifs.', unlocked: (data.creative_projects || []).length >= 3 }
  ];
  const secretBadges = secretBadgesForStats();
  const unlockedNormal = badges.filter(b => b.unlocked).length;
  badges.find(b => b.title === 'Collectionneur').unlocked = unlockedNormal + secretBadges.filter(b => b.unlocked).length >= 8;
  const allBadges = [...badges, ...secretBadges];
  return { xp, baseXp, boostPercent, level, nextLevel, levelPercent, completedTasks, objectivesDone, activeObjectives, activeHomework, activeProjects, projectsDone, homeworkDone, creativeDone, sites:(data.site_links || []).length, deadlines:(data.deadlines || []).length, badges: allBadges, raw:data, equippedRewards, equippedCards };
}
function badgeGrid(stats) {
  return `<div class="badge-grid">${stats.badges.map(b => {
    const hidden = b.secret && !b.unlocked;
    const classes = ['achievement', b.unlocked ? 'unlocked' : 'locked', b.secret ? 'secret' : '', hidden ? 'mystery' : ''].filter(Boolean).join(' ');
    const icon = hidden ? '❔' : b.icon;
    const title = hidden ? 'Badge secret' : b.title;
    const desc = hidden ? b.hint : b.desc;
    return `<div class="${classes}"><span class="achievement-icon">${icon}</span><strong>${escapeHtml(title)}</strong><p class="muted">${escapeHtml(desc)}</p>${b.secret ? '<small class="badge purple">Easter egg</small>' : ''}</div>`;
  }).join('')}</div>`;
}



const RARITY = {
  common:{label:'Commun',weight:38,className:'rarity-common',boost:0},
  uncommon:{label:'Peu commun',weight:24,className:'rarity-uncommon',boost:1},
  rare:{label:'Rare',weight:16,className:'rarity-rare',boost:4},
  epic:{label:'Épique',weight:9,className:'rarity-epic',boost:10},
  legendary:{label:'Légendaire',weight:5,className:'rarity-legendary',boost:17},
  mythical:{label:'Mythique',weight:3,className:'rarity-mythical',boost:24},
  secret:{label:'Secret',weight:2,className:'rarity-secret',boost:31},
  ancestral:{label:'Ancestral',weight:1.25,className:'rarity-ancestral',boost:39},
  transcendent:{label:'Transcendant',weight:.8,className:'rarity-transcendent',boost:46},
  celestial:{label:'Céleste',weight:.45,className:'rarity-celestial',boost:52},
  temporary:{label:'Temporaire',weight:.05,className:'rarity-temporary',boost:58},
  admin:{label:'Administrateur',weight:0,className:'rarity-admin',boost:70}
};
const RARITY_ORDER = ['common','uncommon','rare','epic','legendary','mythical','secret','ancestral','transcendent','celestial','temporary','admin'];
function rarityRank(rarity) { const i = RARITY_ORDER.indexOf(String(rarity || 'common').toLowerCase()); return i === -1 ? 999 : i; }
function sortByRarityThenName(items = []) {
  return [...items].sort((a, b) => {
    const rarityDiff = rarityRank(a.rarity) - rarityRank(b.rarity);
    if (rarityDiff) return rarityDiff;
    const categoryDiff = String(a.category || a.family || '').localeCompare(String(b.category || b.family || ''), 'fr');
    if (categoryDiff) return categoryDiff;
    return String(a.name || '').localeCompare(String(b.name || ''), 'fr');
  });
}
function groupByRarity(items = []) {
  const sorted = sortByRarityThenName(items);
  return RARITY_ORDER.map(rarity => ({ rarity, items: sorted.filter(item => String(item.rarity || 'common').toLowerCase() === rarity) })).filter(group => group.items.length);
}
const GACHA_UNLOCK_LEVEL = 2;
const SHOP_UNLOCK_LEVEL = 5;
const GACHA_COST = 3;
const LEGENDARY_REACTIVATE_COST = 10;
const MAX_XP_BOOST = 70;
const CARD_SLOT_LIMIT = 6;
const COMPANION_SLOT_BASE = 2;

const PRICE_BY_RARITY = Object.freeze({ common:12, uncommon:20, rare:36, epic:82, legendary:160, mythical:260, secret:0, ancestral:0, transcendent:0, celestial:0, temporary:0, admin:0 });
const PHYSICAL_SEASONS = Object.freeze({
  spring:{ label:'Printemps', months:'Mars à mai', icon:'🌸' },
  summer:{ label:'Été', months:'Juin à août', icon:'🌊' },
  autumn:{ label:'Automne', months:'Septembre à novembre', icon:'🍂' },
  winter:{ label:'Hiver', months:'Décembre à février', icon:'❄️' }
});
function physicalSeasonId(date = new Date()) {
  const month = date.getMonth() + 1;
  if ([3,4,5].includes(month)) return 'spring';
  if ([6,7,8].includes(month)) return 'summer';
  if ([9,10,11].includes(month)) return 'autumn';
  return 'winter';
}
function fallbackPriceForRarity(rarity='common') { return PRICE_BY_RARITY[String(rarity).toLowerCase()] ?? PRICE_BY_RARITY.common; }
function isHighRarity(rarity) { return ['secret','ancestral','transcendent','celestial','temporary','admin'].includes(String(rarity || '').toLowerCase()); }
function hasValidPositivePrice(value) { return Number.isFinite(Number(value)) && Number(value) > 0; }
function isSeasonalRewardAvailable(reward, date = new Date()) { return Boolean(reward?.seasonal && reward.season === physicalSeasonId(date)); }
function isShopEligible(reward) {
  return Boolean(reward && !reward.starter && !reward.gachaOnly && !reward.seasonal && ['theme','title','animation','companion'].includes(reward.type) && hasValidPositivePrice(reward.price));
}
function mergeCatalogById(baseItems = [], dynamicItems = []) {
  const map = new Map(baseItems.map(item => [item.id, { ...item }]));
  dynamicItems.forEach(item => {
    if (!item?.id) return;
    const base = map.get(item.id) || {};
    map.set(item.id, { ...base, ...item, boost: item.boost || base.boost });
  });
  return [...map.values()];
}

const DEFAULT_COMPANIONS = [
  { id:'pet_robot', type:'companion', rarity:'common', name:'Robot Optimize', desc:'Compagnon de base neutre et fiable.', value:'robot', icon:'🤖', price:0, phrase:'Je surveille tes missions.', starter:true },
  { id:'pet_terminal', type:'companion', rarity:'common', name:'Terminal vivant', desc:'Petit compagnon informatique discret.', value:'terminal', icon:'💾', price:12, phrase:'Commande prête.' },
  { id:'pet_cube', type:'companion', rarity:'common', name:'Cube IA', desc:'Petit cube assistant, simple et efficace.', value:'cube', icon:'🧊', price:14, phrase:'Calcul en cours.' },
  { id:'pet_drone', type:'companion', rarity:'common', name:'Drone de bureau', desc:'Survole ton QG et repère les tâches.', value:'drone', icon:'🚁', price:16, phrase:'Zone scannée.' },
  { id:'pet_sprout', type:'companion', rarity:'common', name:'Pousse Mémo', desc:'Une petite pousse qui garde tes idées.', value:'sprout', icon:'🌱', price:18, phrase:'Une idée plantée est une idée sauvée.' },
  { id:'pet_pixel', type:'companion', rarity:'rare', name:'Compagnon Pixel', desc:'Un petit allié rétro.', value:'pixel', icon:'👾', price:28, phrase:'Bip bip, pixel prêt.' },
  { id:'pet_holo', type:'companion', rarity:'rare', name:'Hologramme IA', desc:'Assistant visuel futuriste.', value:'holo', icon:'🧬', price:32, phrase:'Analyse en cours.' },
  { id:'pet_arcade_cat', type:'companion', rarity:'rare', name:'Chat Arcade', desc:'Un compagnon joueur et rapide.', value:'arcade_cat', icon:'🐱', price:34, phrase:'Combo productif détecté.' },
  { id:'pet_study_owl', type:'companion', rarity:'rare', name:'Chouette Study', desc:'Elle surveille les sessions sérieuses.', value:'study_owl', icon:'🦉', price:36, phrase:'Concentration activée.', boost:{ type:'study', value:3, scope:'equipped' } },
  { id:'pet_pocket_ai', type:'companion', rarity:'rare', name:'IA de Poche', desc:'Assistant miniature pour décisions rapides.', value:'pocket_ai', icon:'📱', price:38, phrase:'Je garde les infos utiles.', boost:{ type:'global', value:3, scope:'equipped' } },
  { id:'pet_ninja', type:'companion', rarity:'epic', name:'Ninja Tech', desc:'Discret, rapide, efficace.', value:'ninja', icon:'🥷', price:68, phrase:'Mission silencieuse.', boost:{ type:'objective', value:5, scope:'equipped' } },
  { id:'pet_dragon', type:'companion', rarity:'epic', name:'Dragon Digital', desc:'Compagnon puissant pour les gros objectifs.', value:'dragon', icon:'🐉', price:82, phrase:'On brûle les deadlines.', boost:{ type:'objective', value:7, scope:'equipped' } },
  { id:'pet_cyber_fox', type:'companion', rarity:'epic', name:'Renard Cyber', desc:'Rusé, rapide, très tech.', value:'cyber_fox', icon:'🦊', price:74, phrase:'Plan alternatif trouvé.', boost:{ type:'tech', value:6, scope:'equipped' } },
  { id:'pet_samurai_bot', type:'companion', rarity:'epic', name:'Robot Samouraï', desc:'Discipline et précision.', value:'samurai_bot', icon:'🤖', price:80, phrase:'Un coup, une tâche.', boost:{ type:'planning', value:6, scope:'equipped' } },
  { id:'pet_neon_specter', type:'companion', rarity:'epic', name:'Spectre Néon', desc:'Présence mystérieuse dans le QG.', value:'neon_specter', icon:'👻', price:86, phrase:'Je traverse le chaos.', boost:{ type:'global', value:6, scope:'equipped' } },
  { id:'pet_oracle', type:'companion', rarity:'legendary', name:'Oracle IA', desc:'Guide légendaire de progression.', value:'oracle', icon:'🔮', price:145, phrase:'Je vois ton prochain niveau.', boost:{ type:'global', value:12, scope:'season' } },
  { id:'pet_quantum_raven', type:'companion', rarity:'legendary', name:'Corbeau Quantique', desc:'Messager des grandes décisions.', value:'quantum_raven', icon:'🐦‍⬛', price:155, phrase:'Probabilité favorable.', boost:{ type:'tech', value:12, scope:'season' } },
  { id:'pet_guardian_qg', type:'companion', rarity:'legendary', name:'Gardien du QG', desc:'Protège ton cockpit personnel.', value:'guardian_qg', icon:'🛡️', price:165, phrase:'Base sécurisée.', boost:{ type:'global', value:12, scope:'season' } },
  { id:'pet_404', type:'companion', rarity:'secret', name:'Robot 404', desc:'Compagnon secret des chasseurs de bugs.', value:'404', icon:'❔', price:0, phrase:'Erreur trouvée. XP trouvé.', gachaOnly:true, boost:{ type:'tech', value:12, scope:'permanent' } },
  { id:'pet_glitch', type:'companion', rarity:'secret', name:'Glitch Pet', desc:'Créature secrète instable.', value:'glitch', icon:'🕳️', price:0, phrase:'Je suis un bug utile.', gachaOnly:true, boost:{ type:'global', value:10, scope:'permanent' } },
  { id:'pet_celestial', type:'companion', rarity:'celestial', name:'Gardien Céleste', desc:'Compagnon mythique avec troisième slot compagnon.', value:'celestial', icon:'🌌', price:0, phrase:'Le QG est sous protection divine.', gachaOnly:true, boost:{ type:'global', value:20, scope:'permanent' }, unlocks:'third_companion_slot' }
];

const REWARD_CATALOG = [
  { id:'theme_classic', type:'theme', rarity:'common', name:'Classic Optimize', desc:'Le thème doux de base.', value:'classic', icon:'🧭', price:0, starter:true },
  { id:'theme_study', type:'theme', rarity:'common', name:'Study Mode', desc:'Sobre, calme, orienté révisions.', value:'study', icon:'📚', price:12 },
  { id:'theme_minimal', type:'theme', rarity:'common', name:'Minimal Cloud', desc:'Une interface claire, blanche et très légère.', value:'minimal', icon:'☁️', price:14 },
  { id:'theme_sunset', type:'theme', rarity:'common', name:'Sunset Desk', desc:'Des tons chauds de fin de journée.', value:'sunset', icon:'🌇', price:18 },
  { id:'theme_arcade', type:'theme', rarity:'rare', name:'Arcade Soft', desc:'Touches jeu vidéo colorées et lisibles.', value:'arcade', icon:'🎮', price:26 },
  { id:'theme_cyber', type:'theme', rarity:'rare', name:'Cyber Calm', desc:'Ambiance tech sombre mais lisible.', value:'cyber', icon:'💻', price:30 },
  { id:'theme_forest', type:'theme', rarity:'rare', name:'Forest Focus', desc:'Une ambiance verte et naturelle.', value:'forest', icon:'🌲', price:32 },
  { id:'theme_ocean', type:'theme', rarity:'rare', name:'Ocean Flow', desc:'Bleus profonds et sensation de fluidité.', value:'ocean', icon:'🌊', price:34 },
  { id:'theme_pixel', type:'theme', rarity:'epic', name:'Pixel Desk', desc:'Un univers rétro informatique assumé.', value:'pixel', icon:'🕹️', price:58, boost:{ type:'tech', value:3, scope:'equipped' } },
  { id:'theme_neon', type:'theme', rarity:'epic', name:'Neon Hacker', desc:'Un dashboard fluo vert, violet et terminal.', value:'neon', icon:'🟢', price:72, boost:{ type:'tech', value:4, scope:'equipped' } },
  { id:'theme_synthwave', type:'theme', rarity:'epic', name:'Synthwave Grid', desc:'Néons rose et bleu façon jeu rétro futuriste.', value:'synthwave', icon:'🌆', price:78, boost:{ type:'creative', value:4, scope:'equipped' } },
  { id:'theme_aurora', type:'theme', rarity:'epic', name:'Aurora Glass', desc:'Des reflets d’aurore sur une interface vitrée.', value:'aurora', icon:'🌌', price:82, boost:{ type:'global', value:4, scope:'equipped' } },
  { id:'theme_legendary', type:'theme', rarity:'legendary', name:'Legendary Focus', desc:'Thème premium de boss final.', value:'legendary', icon:'🏆', price:125, boost:{ type:'global', value:10, scope:'season' } },
  { id:'theme_royal', type:'theme', rarity:'legendary', name:'Royal Command', desc:'Or, bleu nuit et interface de commandement.', value:'royal', icon:'👑', price:145, boost:{ type:'global', value:10, scope:'season' } },
  { id:'theme_void', type:'theme', rarity:'secret', name:'Void Interface', desc:'Thème secret glitch et interface cachée.', value:'void', icon:'🕳️', price:0, gachaOnly:true, boost:{ type:'global', value:12, scope:'permanent' } },
  { id:'theme_celestial', type:'theme', rarity:'celestial', name:'Celestial Command', desc:'Thème mythique réservé aux grands chanceux.', value:'celestial', icon:'💫', price:0, gachaOnly:true, boost:{ type:'global', value:18, scope:'permanent' } },
  { id:'theme_spring', type:'theme', rarity:'rare', name:'Printemps Bloom', desc:'Pétales, verts frais et lumière douce.', value:'spring', icon:'🌸', price:0, seasonal:true, season:'spring' },
  { id:'theme_summer', type:'theme', rarity:'rare', name:'Été Océan', desc:'Mer, écume et plage de sable qui monte pendant le défilement.', value:'summer', icon:'🏖️', price:0, seasonal:true, season:'summer' },
  { id:'theme_autumn', type:'theme', rarity:'rare', name:'Automne Ember', desc:'Feuilles, cuivre et lumière chaleureuse.', value:'autumn', icon:'🍂', price:0, seasonal:true, season:'autumn' },
  { id:'theme_winter', type:'theme', rarity:'rare', name:'Hiver Boréal', desc:'Neige légère, bleu polaire et aurore.', value:'winter', icon:'❄️', price:0, seasonal:true, season:'winter' },

  { id:'title_apprentice', type:'title', rarity:'common', name:'Apprenti Organisé', desc:'Titre de départ.', value:'Apprenti Organisé', icon:'🧭', price:0, starter:true },
  { id:'title_checklist', type:'title', rarity:'common', name:'Recrue de la Checklist', desc:'Pour les premières tâches bien rangées.', value:'Recrue de la Checklist', icon:'✅', price:10 },
  { id:'title_idea_explorer', type:'title', rarity:'common', name:'Explorateur d’Idées', desc:'Ton carnet commence à prendre vie.', value:'Explorateur d’Idées', icon:'💡', price:12 },
  { id:'title_student', type:'title', rarity:'common', name:'Étudiant Organisé', desc:'Cours, devoirs et révisions sous contrôle.', value:'Étudiant Organisé', icon:'🎓', price:14 },
  { id:'title_planner', type:'title', rarity:'rare', name:'Maître du Planning', desc:'Pour les stratèges du calendrier.', value:'Maître du Planning', icon:'🗓️', price:20 },
  { id:'title_focus_architect', type:'title', rarity:'rare', name:'Architecte du Focus', desc:'Tu construis des sessions plus propres.', value:'Architecte du Focus', icon:'🎯', price:24 },
  { id:'title_project_pilot', type:'title', rarity:'rare', name:'Pilote de Projets', desc:'Tu gardes plusieurs projets sur la bonne trajectoire.', value:'Pilote de Projets', icon:'🚀', price:28 },
  { id:'title_routine_strategist', type:'title', rarity:'rare', name:'Stratège des Routines', desc:'Tu transformes les habitudes en système.', value:'Stratège des Routines', icon:'♟️', price:32 },
  { id:'title_hacker', type:'title', rarity:'epic', name:'Hacker de Productivité', desc:'Pour les optimiseurs tech.', value:'Hacker de Productivité', icon:'⌨️', price:48, boost:{ type:'tech', value:4, scope:'equipped' } },
  { id:'title_deadline', type:'title', rarity:'epic', name:'Seigneur des Deadlines', desc:'Tu domines les échéances.', value:'Seigneur des Deadlines', icon:'⏳', price:52, boost:{ type:'deadline', value:4, scope:'equipped' } },
  { id:'title_digital_builder', type:'title', rarity:'epic', name:'Bâtisseur Numérique', desc:'Tes sites et outils deviennent un écosystème.', value:'Bâtisseur Numérique', icon:'🧱', price:58, boost:{ type:'tech', value:5, scope:'equipped' } },
  { id:'title_creative_captain', type:'title', rarity:'epic', name:'Capitaine Créatif', desc:'Idées, vidéos et projets avancent ensemble.', value:'Capitaine Créatif', icon:'🎬', price:62, boost:{ type:'creative', value:5, scope:'equipped' } },
  { id:'title_worldmaker', type:'title', rarity:'legendary', name:'Créateur de Mondes', desc:'Pour les projets créatifs ambitieux.', value:'Créateur de Mondes', icon:'🌍', price:98, boost:{ type:'creative', value:10, scope:'season' } },
  { id:'title_time_guardian', type:'title', rarity:'legendary', name:'Gardien du Temps', desc:'Chaque heure a une mission.', value:'Gardien du Temps', icon:'⌛', price:108, boost:{ type:'planning', value:10, scope:'season' } },
  { id:'title_commander', type:'title', rarity:'legendary', name:'Commandant Optimize', desc:'Le QG reconnaît ton autorité.', value:'Commandant Optimize', icon:'🫡', price:118, boost:{ type:'global', value:10, scope:'season' } },
  { id:'title_origin', type:'title', rarity:'secret', name:'Utilisateur Originel', desc:'Titre secret des premiers pilotes.', value:'Utilisateur Originel', icon:'⚡', price:0, gachaOnly:true, boost:{ type:'global', value:10, scope:'permanent' } },
  { id:'title_chaos_master', type:'title', rarity:'secret', name:'Maître du Chaos', desc:'Tu trouves une route même quand tout déborde.', value:'Maître du Chaos', icon:'🌀', price:0, gachaOnly:true, boost:{ type:'global', value:12, scope:'permanent' } },
  { id:'title_star_architect', type:'title', rarity:'celestial', name:'Architecte des Étoiles', desc:'Titre céleste de progression absolue.', value:'Architecte des Étoiles', icon:'🌠', price:0, gachaOnly:true, boost:{ type:'global', value:18, scope:'permanent' } },
  { id:'title_celestial_slot', type:'title_slot', rarity:'celestial', name:'Double Titre Divin', desc:'Débloque une deuxième ligne de titre active.', value:'second_title_slot', icon:'👑', price:0, gachaOnly:true, boost:{ type:'global', value:5, scope:'permanent' } },

  { id:'anim_classic', type:'animation', rarity:'common', name:'Confettis classiques', desc:'L’effet de victoire de base.', value:'classic', icon:'🎉', price:0, starter:true },
  { id:'anim_ripple', type:'animation', rarity:'common', name:'Onde douce', desc:'Chaque clic crée une petite onde lumineuse.', value:'ripple', icon:'⭕', price:10 },
  { id:'anim_soft', type:'animation', rarity:'common', name:'Glissement fluide', desc:'Transitions discrètes et naturelles.', value:'soft', icon:'🫧', price:12 },
  { id:'anim_pixel', type:'animation', rarity:'rare', name:'Explosion pixel', desc:'Clics et changements façon arcade.', value:'pixel', icon:'🟪', price:24 },
  { id:'anim_stars', type:'animation', rarity:'rare', name:'Pluie d’étoiles', desc:'Une validation plus brillante.', value:'stars', icon:'🌟', price:27 },
  { id:'anim_wave', type:'animation', rarity:'rare', name:'Vague digitale', desc:'Les pages arrivent comme une vague.', value:'wave', icon:'🌊', price:30 },
  { id:'anim_holo', type:'animation', rarity:'epic', name:'Hologramme', desc:'Effet tech et interface futuriste.', value:'holo', icon:'💠', price:58 },
  { id:'anim_scanline', type:'animation', rarity:'epic', name:'Scan système', desc:'Une ligne de scan révèle chaque page.', value:'scanline', icon:'📡', price:62 },
  { id:'anim_portal', type:'animation', rarity:'epic', name:'Portail', desc:'Les pages apparaissent depuis un anneau lumineux.', value:'portal', icon:'🌀', price:68 },
  { id:'anim_mission', type:'animation', rarity:'legendary', name:'Mission accomplie', desc:'Validation façon fin de niveau.', value:'mission', icon:'🏁', price:112, boost:{ type:'objective', value:8, scope:'season' } },
  { id:'anim_thunder', type:'animation', rarity:'legendary', name:'Impact Foudre', desc:'Un flash maîtrisé accompagne les grandes actions.', value:'thunder', icon:'⚡', price:128, boost:{ type:'global', value:8, scope:'season' } },
  { id:'anim_glitch', type:'animation', rarity:'secret', name:'Glitch Hacker', desc:'Décalage contrôlé sans aucun vrai bug.', value:'glitch', icon:'📺', price:0, gachaOnly:true, boost:{ type:'tech', value:12, scope:'permanent' } },
  { id:'anim_matrix', type:'animation', rarity:'secret', name:'Matrix Rain', desc:'Des lignes numériques traversent les clics.', value:'matrix', icon:'🟩', price:0, gachaOnly:true, boost:{ type:'tech', value:12, scope:'permanent' } },
  { id:'anim_celestial', type:'animation', rarity:'celestial', name:'Naissance Céleste', desc:'Éclats, halos et transition cosmique.', value:'celestial', icon:'✨', price:0, gachaOnly:true, boost:{ type:'global', value:18, scope:'permanent' } },
  { id:'anim_spring', type:'animation', rarity:'rare', name:'Pétales de Printemps', desc:'Des pétales accompagnent tes actions.', value:'petals', icon:'🌸', price:0, seasonal:true, season:'spring' },
  { id:'anim_summer', type:'animation', rarity:'rare', name:'Splash d’Été', desc:'Des gouttes et vagues légères sur les clics.', value:'splash', icon:'💦', price:0, seasonal:true, season:'summer' },
  { id:'anim_autumn', type:'animation', rarity:'rare', name:'Feuilles d’Automne', desc:'Des feuilles cuivrées tombent doucement.', value:'leaves', icon:'🍁', price:0, seasonal:true, season:'autumn' },
  { id:'anim_winter', type:'animation', rarity:'rare', name:'Neige Boréale', desc:'Des flocons accompagnent les transitions.', value:'snow', icon:'❄️', price:0, seasonal:true, season:'winter' },
  ...DEFAULT_COMPANIONS
];
const STARTER_REWARD_IDS = REWARD_CATALOG.filter(r => r.starter).map(r => r.id);

const DEFAULT_REWARD_CARDS = [
  { id:"card_first_steps", name:"Premiers Pas", rarity:"common", category:"progression", description:"Les débuts dans Optimize.", condition_hint:"Crée tes premiers éléments dans l’appli.", boost_type:"global", boost_value:0, season:"permanent", icon:"👣", active:true },
  { id:"card_planning_core", name:"Architecte du Chaos", rarity:"common", category:"organisation", description:"Tu commences à transformer le chaos en planning.", condition_hint:"Ajoute plusieurs créneaux dans le planning.", boost_type:"planning", boost_value:0, season:"permanent", icon:"🗓️", active:true },
  { id:"card_checklist_spark", name:"Étincelle Checklist", rarity:"common", category:"organisation", description:"Les petites tâches deviennent des victoires.", condition_hint:"Termine plusieurs tâches.", boost_type:"global", boost_value:0, season:"permanent", icon:"✅", active:true },
  { id:"card_journal_seed", name:"Graine de Journal", rarity:"common", category:"progression", description:"Premières traces de progression personnelle.", condition_hint:"Ajoute quelques entrées dans le journal.", boost_type:"journal", boost_value:0, season:"permanent", icon:"🌱", active:true },
  { id:"card_hub_starter", name:"Portail Personnel", rarity:"common", category:"tech", description:"Ton hub commence à connecter tes sites.", condition_hint:"Ajoute un site dans Mes sites.", boost_type:"tech", boost_value:0, season:"permanent", icon:"🌐", active:true },
  { id:"card_budget_seed", name:"Premiers Crédits", rarity:"common", category:"budget", description:"Début du suivi budget.", condition_hint:"Ajoute quelques lignes de budget.", boost_type:"budget", boost_value:0, season:"permanent", icon:"💰", active:true },
  { id:"card_doc_keeper", name:"Gardien des Docs", rarity:"common", category:"admin", description:"Tu gardes tes documents sous contrôle.", condition_hint:"Ajoute un document à préparer.", boost_type:"global", boost_value:0, season:"permanent", icon:"📄", active:true },
  { id:"card_class_tracker", name:"Radar de Cours", rarity:"common", category:"cours", description:"Tu suis mieux ce que tu vois en cours.", condition_hint:"Ajoute un suivi de cours.", boost_type:"study", boost_value:0, season:"permanent", icon:"📚", active:true },
  { id:"card_code_words", name:"Créateur de Sites", rarity:"rare", category:"tech", description:"Une carte liée au vocabulaire code / web.", condition_hint:"Utilise des mots comme site, code, html, css, github, supabase.", boost_type:"tech", boost_value:2, season:"permanent", icon:"💻", active:true },
  { id:"card_creative_studio", name:"Atelier Créatif", rarity:"rare", category:"creative", description:"Tes idées YouTube, montage ou dessin prennent forme.", condition_hint:"Ajoute plusieurs idées créatives.", boost_type:"creative", boost_value:2, season:"permanent", icon:"🎬", active:true },
  { id:"card_revision_engine", name:"Moteur de Révision", rarity:"rare", category:"study", description:"Les chapitres commencent à être cartographiés.", condition_hint:"Ajoute des matières et thèmes de révision.", boost_type:"study", boost_value:2, season:"permanent", icon:"🧠", active:true },
  { id:"card_calendar_weaver", name:"Tisseur de Semaine", rarity:"rare", category:"planning", description:"Tu utilises le planning comme une vraie carte.", condition_hint:"Ajoute plusieurs créneaux dans la semaine.", boost_type:"planning", boost_value:2, season:"permanent", icon:"🕸️", active:true },
  { id:"card_social_contact", name:"Réseau Activé", rarity:"rare", category:"contact", description:"Tes contacts utiles commencent à être centralisés.", condition_hint:"Ajoute plusieurs contacts.", boost_type:"global", boost_value:2, season:"permanent", icon:"📇", active:true },
  { id:"card_inventory_scout", name:"Scout du Matériel", rarity:"rare", category:"inventory", description:"Tu connais mieux ton matériel.", condition_hint:"Ajoute plusieurs objets dans l’inventaire matériel.", boost_type:"global", boost_value:2, season:"permanent", icon:"🎒", active:true },
  { id:"card_night_shift", name:"Signal Nocturne", rarity:"rare", category:"easter", description:"Une carte pour ceux qui croisent Optimize tard.", condition_hint:"Utilise l’appli ou écris une note dans une ambiance nocturne.", boost_type:"global", boost_value:2, season:"permanent", icon:"🌙", active:true },
  { id:"card_idea_storm", name:"Tempête d’Idées", rarity:"rare", category:"creative", description:"Ton carnet commence à bouillonner.", condition_hint:"Ajoute plusieurs idées dans le carnet.", boost_type:"creative", boost_value:2, season:"permanent", icon:"🌪️", active:true },
  { id:"card_deadline_runner", name:"Runner des Deadlines", rarity:"epic", category:"deadline", description:"Tu affrontes les grosses dates au lieu de les fuir.", condition_hint:"Crée plusieurs échéances importantes.", boost_type:"deadline", boost_value:5, season:"permanent", icon:"⏱️", active:true },
  { id:"card_aaa_pattern", name:"Triple A Signal", rarity:"epic", category:"easter", description:"Un motif étrange est apparu dans tes textes.", condition_hint:"Certaines répétitions de lettres peuvent déclencher cette carte.", boost_type:"global", boost_value:4, season:"permanent", icon:"🅰️", active:true },
  { id:"card_github_gate", name:"Portail GitHub", rarity:"epic", category:"tech", description:"Tu relies tes sites et ton univers web.", condition_hint:"Ajoute plusieurs sites GitHub Pages dans le Hub.", boost_type:"tech", boost_value:5, season:"permanent", icon:"🧭", active:true },
  { id:"card_quest_master", name:"Maître des Quêtes", rarity:"epic", category:"objective", description:"Tu avances vraiment dans tes objectifs.", condition_hint:"Valide plusieurs objectifs / quêtes.", boost_type:"objective", boost_value:5, season:"permanent", icon:"🎯", active:true },
  { id:"card_skill_builder", name:"Skill Builder", rarity:"epic", category:"skills", description:"Tu fais monter tes compétences.", condition_hint:"Ajoute et fais progresser plusieurs compétences.", boost_type:"global", boost_value:5, season:"permanent", icon:"🛠️", active:true },
  { id:"card_project_architect", name:"Architecte de Projets", rarity:"epic", category:"project", description:"Tes projets prennent une vraie structure.", condition_hint:"Crée plusieurs projets et avance-les.", boost_type:"project", boost_value:5, season:"permanent", icon:"🏗️", active:true },
  { id:"card_winter_focus", name:"Winter Focus", rarity:"legendary", category:"season", description:"Boost saisonnier de discipline et de calme.", condition_hint:"Carte saisonnière hivernale.", boost_type:"global", boost_value:10, season:"winter", icon:"❄️", active:true },
  { id:"card_summer_creator", name:"Creative Summer", rarity:"legendary", category:"season", description:"Boost saisonnier de créativité.", condition_hint:"Carte saisonnière d’été.", boost_type:"creative", boost_value:10, season:"summer", icon:"☀️", active:true },
  { id:"card_new_game_plus", name:"New Game+", rarity:"legendary", category:"season", description:"Nouveau cycle, nouvelles habitudes.", condition_hint:"Carte liée aux périodes de nouveau départ.", boost_type:"global", boost_value:10, season:"new_game", icon:"🎮", active:true },
  { id:"card_deep_work_core", name:"Deep Work Core", rarity:"legendary", category:"season", description:"Pour les périodes de travail profond.", condition_hint:"Carte liée aux phases focus / construction.", boost_type:"objective", boost_value:10, season:"deep_work", icon:"🧘", active:true },
  { id:"card_glitch_origin", name:"Glitch Origin", rarity:"secret", category:"secret", description:"Carte secrète avec boost permanent.", condition_hint:"Indice : bugs, 404, glitchs et mots cachés.", boost_type:"global", boost_value:12, season:"permanent", icon:"🕳️", active:true },
  { id:"card_optimize_origin", name:"Optimize Origin", rarity:"secret", category:"secret", description:"Carte secrète des pionniers.", condition_hint:"Elle aime le nom de l’application, mais pas seulement.", boost_type:"global", boost_value:10, season:"permanent", icon:"⚡", active:true },
  { id:"card_bug_whisperer", name:"Bug Whisperer", rarity:"secret", category:"secret", description:"Tu transformes les erreurs en progression.", condition_hint:"Indice : erreurs, corrections, debug et patience.", boost_type:"tech", boost_value:10, season:"permanent", icon:"🐞", active:true },
  { id:"card_divine_second_title", name:"Second Titre Divin", rarity:"celestial", category:"celestial", description:"Objet mythique : autorise deux titres actifs.", condition_hint:"Extrêmement rare. Peut tomber au gacha avec une chance minuscule.", boost_type:"global", boost_value:8, season:"permanent", icon:"👑", active:true, unlocks:"second_title_slot" }
];


/* V4.6 — catalogue extensible : rareté, origine et disponibilité sont séparées. */
const ADMIN_ROLE_HASH = '806e53ebe3e95ab4bf951a4f1bc772ea3cd8cd595de04b2540133b16161ace4a';
const V46_THEME_EXPANSION = [
  {id:'theme_aurora',type:'theme',rarity:'common',origin:'standard',name:"Aurore Boréale",desc:"Univers visuel complet : Aurore Boréale",value:'aurora',icon:'🌌',price:12,gachaOnly:false,palette:{bg:'#071b33',surface:'#ffffff14',accent:'#8b5cf6',accent2:'#22d3ee'},motif:'stars'},
  {id:'theme_volcano',type:'theme',rarity:'common',origin:'standard',name:"Volcan Rouge",desc:"Univers visuel complet : Volcan Rouge",value:'volcano',icon:'🌋',price:12,gachaOnly:false,palette:{bg:'#240b0b',surface:'#ffffff14',accent:'#ef4444',accent2:'#f59e0b'},motif:'embers'},
  {id:'theme_desert',type:'theme',rarity:'common',origin:'standard',name:"Désert Doré",desc:"Univers visuel complet : Désert Doré",value:'desert',icon:'🏜️',price:12,gachaOnly:false,palette:{bg:'#2b1d0e',surface:'#ffffff14',accent:'#d97706',accent2:'#fbbf24'},motif:'dust'},
  {id:'theme_sakura',type:'theme',rarity:'common',origin:'standard',name:"Temple Sakura",desc:"Univers visuel complet : Temple Sakura",value:'sakura',icon:'🌸',price:12,gachaOnly:false,palette:{bg:'#2b1724',surface:'#ffffff14',accent:'#ec4899',accent2:'#f9a8d4'},motif:'petals'},
  {id:'theme_bamboo',type:'theme',rarity:'common',origin:'standard',name:"Bambou Zen",desc:"Univers visuel complet : Bambou Zen",value:'bamboo',icon:'🎋',price:12,gachaOnly:false,palette:{bg:'#10261b',surface:'#ffffff14',accent:'#22c55e',accent2:'#86efac'},motif:'leaves'},
  {id:'theme_library',type:'theme',rarity:'common',origin:'standard',name:"Bibliothèque Nocturne",desc:"Univers visuel complet : Bibliothèque Nocturne",value:'library',icon:'📚',price:12,gachaOnly:false,palette:{bg:'#1f1720',surface:'#ffffff14',accent:'#a16207',accent2:'#fbbf24'},motif:'dust'},
  {id:'theme_coffee',type:'theme',rarity:'common',origin:'standard',name:"Café Productif",desc:"Univers visuel complet : Café Productif",value:'coffee',icon:'☕',price:12,gachaOnly:false,palette:{bg:'#21150f',surface:'#ffffff14',accent:'#92400e',accent2:'#f59e0b'},motif:'steam'},
  {id:'theme_matrix_pro',type:'theme',rarity:'uncommon',origin:'standard',name:"Matrix Pro",desc:"Univers visuel complet : Matrix Pro",value:'matrix_pro',icon:'🟩',price:20,gachaOnly:false,palette:{bg:'#020b05',surface:'#ffffff14',accent:'#16a34a',accent2:'#86efac'},motif:'code'},
  {id:'theme_neon_city',type:'theme',rarity:'uncommon',origin:'standard',name:"Ville Néon",desc:"Univers visuel complet : Ville Néon",value:'neon_city',icon:'🌃',price:20,gachaOnly:false,palette:{bg:'#08051c',surface:'#ffffff14',accent:'#d946ef',accent2:'#22d3ee'},motif:'neon'},
  {id:'theme_space_station',type:'theme',rarity:'uncommon',origin:'standard',name:"Station Spatiale",desc:"Univers visuel complet : Station Spatiale",value:'space_station',icon:'🛰️',price:20,gachaOnly:false,palette:{bg:'#070b1a',surface:'#ffffff14',accent:'#2563eb',accent2:'#a5b4fc'},motif:'stars'},
  {id:'theme_moon',type:'theme',rarity:'uncommon',origin:'standard',name:"Clair de Lune",desc:"Univers visuel complet : Clair de Lune",value:'moon',icon:'🌙',price:20,gachaOnly:false,palette:{bg:'#0c1328',surface:'#ffffff14',accent:'#64748b',accent2:'#e2e8f0'},motif:'stars'},
  {id:'theme_solar',type:'theme',rarity:'uncommon',origin:'standard',name:"Éruption Solaire",desc:"Univers visuel complet : Éruption Solaire",value:'solar',icon:'☀️',price:20,gachaOnly:false,palette:{bg:'#2b1300',surface:'#ffffff14',accent:'#f97316',accent2:'#fde047'},motif:'embers'},
  {id:'theme_pirate',type:'theme',rarity:'uncommon',origin:'standard',name:"Carte Pirate",desc:"Univers visuel complet : Carte Pirate",value:'pirate',icon:'🏴‍☠️',price:20,gachaOnly:false,palette:{bg:'#13251f',surface:'#ffffff14',accent:'#0f766e',accent2:'#f59e0b'},motif:'waves'},
  {id:'theme_coral',type:'theme',rarity:'uncommon',origin:'standard',name:"Récif Corallien",desc:"Univers visuel complet : Récif Corallien",value:'coral',icon:'🪸',price:20,gachaOnly:false,palette:{bg:'#052b36',surface:'#ffffff14',accent:'#06b6d4',accent2:'#fb7185'},motif:'bubbles'},
  {id:'theme_arctic',type:'theme',rarity:'rare',origin:'standard',name:"Base Arctique",desc:"Univers visuel complet : Base Arctique",value:'arctic',icon:'🧊',price:36,gachaOnly:false,palette:{bg:'#081b2b',surface:'#ffffff14',accent:'#38bdf8',accent2:'#e0f2fe'},motif:'snow'},
  {id:'theme_rain',type:'theme',rarity:'rare',origin:'standard',name:"Pluie Calme",desc:"Univers visuel complet : Pluie Calme",value:'rain',icon:'🌧️',price:36,gachaOnly:false,palette:{bg:'#101827',surface:'#ffffff14',accent:'#3b82f6',accent2:'#93c5fd'},motif:'rain'},
  {id:'theme_storm',type:'theme',rarity:'rare',origin:'standard',name:"Orage Électrique",desc:"Univers visuel complet : Orage Électrique",value:'storm',icon:'⛈️',price:36,gachaOnly:false,palette:{bg:'#111329',surface:'#ffffff14',accent:'#6366f1',accent2:'#fde047'},motif:'lightning'},
  {id:'theme_autumn_gold',type:'theme',rarity:'rare',origin:'standard',name:"Automne Doré",desc:"Univers visuel complet : Automne Doré",value:'autumn_gold',icon:'🍁',price:36,gachaOnly:false,palette:{bg:'#27140c',surface:'#ffffff14',accent:'#b45309',accent2:'#f59e0b'},motif:'leaves'},
  {id:'theme_halloween',type:'theme',rarity:'rare',origin:'standard',name:"Halloween Pixel",desc:"Univers visuel complet : Halloween Pixel",value:'halloween',icon:'🎃',price:36,gachaOnly:false,palette:{bg:'#16091f',surface:'#ffffff14',accent:'#7c3aed',accent2:'#f97316'},motif:'bats'},
  {id:'theme_christmas',type:'theme',rarity:'rare',origin:'standard',name:"Noël Lumineux",desc:"Univers visuel complet : Noël Lumineux",value:'christmas',icon:'🎄',price:36,gachaOnly:false,palette:{bg:'#082018',surface:'#ffffff14',accent:'#dc2626',accent2:'#facc15'},motif:'snow'},
  {id:'theme_newyear',type:'theme',rarity:'rare',origin:'standard',name:"Nouvel An Minuit",desc:"Univers visuel complet : Nouvel An Minuit",value:'newyear',icon:'🎆',price:36,gachaOnly:false,palette:{bg:'#090b22',surface:'#ffffff14',accent:'#7c3aed',accent2:'#fbbf24'},motif:'sparks'},
  {id:'theme_valentine',type:'theme',rarity:'epic',origin:'standard',name:"Cœur Néon",desc:"Univers visuel complet : Cœur Néon",value:'valentine',icon:'💗',price:82,gachaOnly:false,palette:{bg:'#260817',surface:'#ffffff14',accent:'#e11d48',accent2:'#f9a8d4'},motif:'hearts'},
  {id:'theme_muguet',type:'theme',rarity:'epic',origin:'standard',name:"Muguet Clair",desc:"Univers visuel complet : Muguet Clair",value:'muguet',icon:'🌼',price:82,gachaOnly:false,palette:{bg:'#effdf5',surface:'#ffffff14',accent:'#16a34a',accent2:'#ffffff'},motif:'petals'},
  {id:'theme_backschool',type:'theme',rarity:'epic',origin:'standard',name:"Rentrée Studio",desc:"Univers visuel complet : Rentrée Studio",value:'backschool',icon:'🎒',price:82,gachaOnly:false,palette:{bg:'#13203b',surface:'#ffffff14',accent:'#2563eb',accent2:'#f59e0b'},motif:'paper'},
  {id:'theme_exam',type:'theme',rarity:'epic',origin:'standard',name:"Mode Bachelier",desc:"Univers visuel complet : Mode Bachelier",value:'exam',icon:'🎓',price:82,gachaOnly:false,palette:{bg:'#101827',surface:'#ffffff14',accent:'#7c3aed',accent2:'#fbbf24'},motif:'paper'},
  {id:'theme_sports',type:'theme',rarity:'epic',origin:'standard',name:"Arena Sport",desc:"Univers visuel complet : Arena Sport",value:'sports',icon:'🏀',price:82,gachaOnly:false,palette:{bg:'#17202a',surface:'#ffffff14',accent:'#f97316',accent2:'#22c55e'},motif:'sparks'},
  {id:'theme_racing',type:'theme',rarity:'epic',origin:'standard',name:"Course Turbo",desc:"Univers visuel complet : Course Turbo",value:'racing',icon:'🏎️',price:82,gachaOnly:false,palette:{bg:'#111111',surface:'#ffffff14',accent:'#ef4444',accent2:'#facc15'},motif:'speed'},
  {id:'theme_football',type:'theme',rarity:'epic',origin:'standard',name:"Stade Nocturne",desc:"Univers visuel complet : Stade Nocturne",value:'football',icon:'⚽',price:82,gachaOnly:false,palette:{bg:'#071d12',surface:'#ffffff14',accent:'#16a34a',accent2:'#f8fafc'},motif:'lights'},
  {id:'theme_basket',type:'theme',rarity:'legendary',origin:'standard',name:"Playground Sunset",desc:"Univers visuel complet : Playground Sunset",value:'basket',icon:'🏀',price:160,gachaOnly:false,palette:{bg:'#25111b',surface:'#ffffff14',accent:'#f97316',accent2:'#ec4899'},motif:'sparks'},
  {id:'theme_tennis',type:'theme',rarity:'legendary',origin:'standard',name:"Court Central",desc:"Univers visuel complet : Court Central",value:'tennis',icon:'🎾',price:160,gachaOnly:false,palette:{bg:'#102317',surface:'#ffffff14',accent:'#65a30d',accent2:'#fef08a'},motif:'lights'},
  {id:'theme_japan',type:'theme',rarity:'legendary',origin:'standard',name:"Japon Indigo",desc:"Univers visuel complet : Japon Indigo",value:'japan',icon:'⛩️',price:160,gachaOnly:false,palette:{bg:'#151229',surface:'#ffffff14',accent:'#4338ca',accent2:'#f472b6'},motif:'petals'},
  {id:'theme_samurai',type:'theme',rarity:'legendary',origin:'standard',name:"Samouraï Rouge",desc:"Univers visuel complet : Samouraï Rouge",value:'samurai',icon:'⚔️',price:160,gachaOnly:false,palette:{bg:'#1b0909',surface:'#ffffff14',accent:'#b91c1c',accent2:'#e5e7eb'},motif:'embers'},
  {id:'theme_ninja',type:'theme',rarity:'legendary',origin:'standard',name:"Ninja Ombre",desc:"Univers visuel complet : Ninja Ombre",value:'ninja',icon:'🥷',price:160,gachaOnly:false,palette:{bg:'#07090f',surface:'#ffffff14',accent:'#334155',accent2:'#a855f7'},motif:'smoke'},
  {id:'theme_alchemy',type:'theme',rarity:'legendary',origin:'standard',name:"Laboratoire Alchimique",desc:"Univers visuel complet : Laboratoire Alchimique",value:'alchemy',icon:'⚗️',price:160,gachaOnly:false,palette:{bg:'#13251f',surface:'#ffffff14',accent:'#10b981',accent2:'#c084fc'},motif:'bubbles'},
  {id:'theme_wizard',type:'theme',rarity:'legendary',origin:'standard',name:"Tour du Mage",desc:"Univers visuel complet : Tour du Mage",value:'wizard',icon:'🧙',price:160,gachaOnly:false,palette:{bg:'#170d2b',surface:'#ffffff14',accent:'#7c3aed',accent2:'#fbbf24'},motif:'stars'},
  {id:'theme_dragon',type:'theme',rarity:'mythical',origin:'standard',name:"Antre du Dragon",desc:"Univers visuel complet : Antre du Dragon",value:'dragon',icon:'🐉',price:260,gachaOnly:false,palette:{bg:'#240b0b',surface:'#ffffff14',accent:'#dc2626',accent2:'#f59e0b'},motif:'embers'},
  {id:'theme_kingdom',type:'theme',rarity:'mythical',origin:'standard',name:"Royaume Royal",desc:"Univers visuel complet : Royaume Royal",value:'kingdom',icon:'🏰',price:260,gachaOnly:false,palette:{bg:'#10173a',surface:'#ffffff14',accent:'#1d4ed8',accent2:'#fbbf24'},motif:'sparks'},
  {id:'theme_steampunk',type:'theme',rarity:'mythical',origin:'standard',name:"Atelier Steampunk",desc:"Univers visuel complet : Atelier Steampunk",value:'steampunk',icon:'⚙️',price:260,gachaOnly:false,palette:{bg:'#21170f',surface:'#ffffff14',accent:'#b45309',accent2:'#94a3b8'},motif:'steam'},
  {id:'theme_laboratory',type:'theme',rarity:'mythical',origin:'standard',name:"Labo Futur",desc:"Univers visuel complet : Labo Futur",value:'laboratory',icon:'🧪',price:260,gachaOnly:false,palette:{bg:'#06222b',surface:'#ffffff14',accent:'#0891b2',accent2:'#a7f3d0'},motif:'bubbles'},
  {id:'theme_white_future',type:'theme',rarity:'mythical',origin:'standard',name:"Futur Blanc",desc:"Univers visuel complet : Futur Blanc",value:'white_future',icon:'🤍',price:260,gachaOnly:false,palette:{bg:'#f8fafc',surface:'#ffffff14',accent:'#0ea5e9',accent2:'#a78bfa'},motif:'lights'},
  {id:'theme_black_gold',type:'theme',rarity:'mythical',origin:'standard',name:"Noir & Or",desc:"Univers visuel complet : Noir & Or",value:'black_gold',icon:'🖤',price:260,gachaOnly:false,palette:{bg:'#080808',surface:'#ffffff14',accent:'#d4af37',accent2:'#f8e7a1'},motif:'sparks'},
  {id:'theme_rose_gold',type:'theme',rarity:'mythical',origin:'standard',name:"Or Rose",desc:"Univers visuel complet : Or Rose",value:'rose_gold',icon:'🌹',price:260,gachaOnly:false,palette:{bg:'#2a171d',surface:'#ffffff14',accent:'#be7c87',accent2:'#fbcfe8'},motif:'petals'},
  {id:'theme_mint',type:'theme',rarity:'secret',origin:'standard',name:"Menthe Fraîche",desc:"Univers visuel complet : Menthe Fraîche",value:'mint',icon:'🍃',price:0,gachaOnly:true,palette:{bg:'#ecfdf5',surface:'#ffffff14',accent:'#10b981',accent2:'#99f6e4'},motif:'leaves'},
  {id:'theme_lavender',type:'theme',rarity:'secret',origin:'standard',name:"Lavande",desc:"Univers visuel complet : Lavande",value:'lavender',icon:'🪻',price:0,gachaOnly:true,palette:{bg:'#21152e',surface:'#ffffff14',accent:'#8b5cf6',accent2:'#ddd6fe'},motif:'petals'},
  {id:'theme_candy',type:'theme',rarity:'secret',origin:'standard',name:"Bonbon Pop",desc:"Univers visuel complet : Bonbon Pop",value:'candy',icon:'🍬',price:0,gachaOnly:true,palette:{bg:'#2a1025',surface:'#ffffff14',accent:'#ec4899',accent2:'#22d3ee'},motif:'bubbles'},
  {id:'theme_comic',type:'theme',rarity:'secret',origin:'standard',name:"Comic Boom",desc:"Univers visuel complet : Comic Boom",value:'comic',icon:'💥',price:0,gachaOnly:true,palette:{bg:'#1e293b',surface:'#ffffff14',accent:'#ef4444',accent2:'#fde047'},motif:'comic'},
  {id:'theme_paper',type:'theme',rarity:'secret',origin:'standard',name:"Papier & Encre",desc:"Univers visuel complet : Papier & Encre",value:'paper',icon:'📝',price:0,gachaOnly:true,palette:{bg:'#f5f0e6',surface:'#ffffff14',accent:'#334155',accent2:'#a16207'},motif:'paper'},
  {id:'theme_blueprint',type:'theme',rarity:'secret',origin:'standard',name:"Plan Technique",desc:"Univers visuel complet : Plan Technique",value:'blueprint',icon:'📐',price:0,gachaOnly:true,palette:{bg:'#061d33',surface:'#ffffff14',accent:'#0284c7',accent2:'#7dd3fc'},motif:'grid'},
  {id:'theme_terminal',type:'theme',rarity:'secret',origin:'standard',name:"Terminal Vert",desc:"Univers visuel complet : Terminal Vert",value:'terminal',icon:'⌨️',price:0,gachaOnly:true,palette:{bg:'#020a05',surface:'#ffffff14',accent:'#22c55e',accent2:'#86efac'},motif:'code'},
  {id:'theme_retro_pc',type:'theme',rarity:'ancestral',origin:'standard',name:"Ordinateur Rétro",desc:"Univers visuel complet : Ordinateur Rétro",value:'retro_pc',icon:'🖥️',price:0,gachaOnly:true,palette:{bg:'#17140b',surface:'#ffffff14',accent:'#84cc16',accent2:'#facc15'},motif:'scan'},
  {id:'theme_vaporwave',type:'theme',rarity:'ancestral',origin:'standard',name:"Vaporwave 2000",desc:"Univers visuel complet : Vaporwave 2000",value:'vaporwave',icon:'🌴',price:0,gachaOnly:true,palette:{bg:'#180b2e',surface:'#ffffff14',accent:'#d946ef',accent2:'#22d3ee'},motif:'grid'},
  {id:'theme_lofi',type:'theme',rarity:'ancestral',origin:'standard',name:"Lo-fi Night",desc:"Univers visuel complet : Lo-fi Night",value:'lofi',icon:'🎧',price:0,gachaOnly:true,palette:{bg:'#211827',surface:'#ffffff14',accent:'#8b5cf6',accent2:'#fb7185'},motif:'rain'},
  {id:'theme_music',type:'theme',rarity:'ancestral',origin:'standard',name:"Studio Musique",desc:"Univers visuel complet : Studio Musique",value:'music',icon:'🎵',price:0,gachaOnly:true,palette:{bg:'#0f172a',surface:'#ffffff14',accent:'#ec4899',accent2:'#60a5fa'},motif:'notes'},
  {id:'theme_cinema',type:'theme',rarity:'ancestral',origin:'standard',name:"Cinéma Minuit",desc:"Univers visuel complet : Cinéma Minuit",value:'cinema',icon:'🎬',price:0,gachaOnly:true,palette:{bg:'#120b18',surface:'#ffffff14',accent:'#dc2626',accent2:'#fbbf24'},motif:'film'},
  {id:'theme_museum',type:'theme',rarity:'ancestral',origin:'standard',name:"Galerie Moderne",desc:"Univers visuel complet : Galerie Moderne",value:'museum',icon:'🖼️',price:0,gachaOnly:true,palette:{bg:'#f8fafc',surface:'#ffffff14',accent:'#111827',accent2:'#ef4444'},motif:'paper'},
  {id:'theme_city',type:'theme',rarity:'ancestral',origin:'standard',name:"Métropole",desc:"Univers visuel complet : Métropole",value:'city',icon:'🏙️',price:0,gachaOnly:true,palette:{bg:'#0f172a',surface:'#ffffff14',accent:'#3b82f6',accent2:'#f59e0b'},motif:'lights'},
  {id:'theme_mountain',type:'theme',rarity:'transcendent',origin:'standard',name:"Sommet",desc:"Univers visuel complet : Sommet",value:'mountain',icon:'🏔️',price:0,gachaOnly:true,palette:{bg:'#10202c',surface:'#ffffff14',accent:'#0ea5e9',accent2:'#f8fafc'},motif:'snow'},
  {id:'theme_jungle',type:'theme',rarity:'transcendent',origin:'standard',name:"Jungle Dense",desc:"Univers visuel complet : Jungle Dense",value:'jungle',icon:'🌴',price:0,gachaOnly:true,palette:{bg:'#092014',surface:'#ffffff14',accent:'#15803d',accent2:'#facc15'},motif:'leaves'},
  {id:'theme_savanna',type:'theme',rarity:'transcendent',origin:'standard',name:"Savane",desc:"Univers visuel complet : Savane",value:'savanna',icon:'🦁',price:0,gachaOnly:true,palette:{bg:'#2b1d0e',surface:'#ffffff14',accent:'#ca8a04',accent2:'#fef08a'},motif:'dust'},
  {id:'theme_underwater',type:'theme',rarity:'transcendent',origin:'standard',name:"Abysses",desc:"Univers visuel complet : Abysses",value:'underwater',icon:'🐋',price:0,gachaOnly:true,palette:{bg:'#031525',surface:'#ffffff14',accent:'#0369a1',accent2:'#22d3ee'},motif:'bubbles'},
  {id:'theme_cloud',type:'theme',rarity:'transcendent',origin:'standard',name:"Ciel Nuageux",desc:"Univers visuel complet : Ciel Nuageux",value:'cloud',icon:'☁️',price:0,gachaOnly:true,palette:{bg:'#eaf4ff',surface:'#ffffff14',accent:'#60a5fa',accent2:'#ffffff'},motif:'clouds'},
  {id:'theme_admin_core',type:'theme',rarity:'admin',origin:'admin',name:"Admin Core",desc:"Univers visuel complet : Admin Core",value:'admin_core',icon:'🛡️',price:0,gachaOnly:false,palette:{bg:'#020617',surface:'#ffffff14',accent:'#7c3aed',accent2:'#22d3ee'},motif:'admin',adminOnly:true}
];
const V46_HIGH_REWARDS = [
  {id:'title_v46_1',type:'title',rarity:'mythical',origin:'standard',name:"Architecte du Temps",desc:'Récompense V4.6 haut niveau.',value:'v46_title_1',icon:'🕰️',price:0,gachaOnly:true,adminOnly:false,boost:{type:'global',value:24,scope:'equipped'}},
  {id:'title_v46_2',type:'title',rarity:'secret',origin:'standard',name:"Maître du Focus",desc:'Récompense V4.6 haut niveau.',value:'v46_title_2',icon:'🎯',price:0,gachaOnly:true,adminOnly:false,boost:{type:'global',value:31,scope:'equipped'}},
  {id:'title_v46_3',type:'title',rarity:'ancestral',origin:'standard',name:"Gardien des Habitudes",desc:'Récompense V4.6 haut niveau.',value:'v46_title_3',icon:'🛡️',price:0,gachaOnly:true,adminOnly:false,boost:{type:'global',value:39,scope:'equipped'}},
  {id:'title_v46_4',type:'title',rarity:'transcendent',origin:'standard',name:"Légende Optimize",desc:'Récompense V4.6 haut niveau.',value:'v46_title_4',icon:'👑',price:0,gachaOnly:true,adminOnly:false,boost:{type:'global',value:46,scope:'equipped'}},
  {id:'title_v46_5',type:'title',rarity:'celestial',origin:'standard',name:"Voyageur Ancestral",desc:'Récompense V4.6 haut niveau.',value:'v46_title_5',icon:'🗿',price:0,gachaOnly:true,adminOnly:false,boost:{type:'global',value:52,scope:'equipped'}},
  {id:'title_v46_6',type:'title',rarity:'admin',origin:'admin',name:"Transcendant",desc:'Récompense V4.6 haut niveau.',value:'v46_title_6',icon:'✨',price:0,gachaOnly:false,adminOnly:true,boost:{type:'global',value:70,scope:'equipped'}},
  {id:'title_v46_7',type:'title',rarity:'admin',origin:'admin',name:"Élu Céleste",desc:'Récompense V4.6 haut niveau.',value:'v46_title_7',icon:'🌌',price:0,gachaOnly:false,adminOnly:true,boost:{type:'global',value:70,scope:'equipped'}},
  {id:'title_v46_8',type:'title',rarity:'admin',origin:'admin',name:"Fondateur Optimize",desc:'Récompense V4.6 haut niveau.',value:'v46_title_8',icon:'🧿',price:0,gachaOnly:false,adminOnly:true,boost:{type:'global',value:70,scope:'equipped'}},
  {id:'animation_v46_1',type:'animation',rarity:'mythical',origin:'standard',name:"Onde Triple",desc:'Récompense V4.6 haut niveau.',value:'v46_animation_1',icon:'🌊',price:0,gachaOnly:true,adminOnly:false,boost:{type:'global',value:24,scope:'equipped'}},
  {id:'animation_v46_2',type:'animation',rarity:'secret',origin:'standard',name:"Éclats Prismatiques",desc:'Récompense V4.6 haut niveau.',value:'v46_animation_2',icon:'🔷',price:0,gachaOnly:true,adminOnly:false,boost:{type:'global',value:31,scope:'equipped'}},
  {id:'animation_v46_3',type:'animation',rarity:'ancestral',origin:'standard',name:"Glitch Maîtrisé",desc:'Récompense V4.6 haut niveau.',value:'v46_animation_3',icon:'🟪',price:0,gachaOnly:true,adminOnly:false,boost:{type:'global',value:39,scope:'equipped'}},
  {id:'animation_v46_4',type:'animation',rarity:'transcendent',origin:'standard',name:"Portail Ancestral",desc:'Récompense V4.6 haut niveau.',value:'v46_animation_4',icon:'🌀',price:0,gachaOnly:true,adminOnly:false,boost:{type:'global',value:46,scope:'equipped'}},
  {id:'animation_v46_5',type:'animation',rarity:'celestial',origin:'standard',name:"Ascension Céleste",desc:'Récompense V4.6 haut niveau.',value:'v46_animation_5',icon:'🌠',price:0,gachaOnly:true,adminOnly:false,boost:{type:'global',value:52,scope:'equipped'}},
  {id:'animation_v46_6',type:'animation',rarity:'admin',origin:'admin',name:"Pulse Transcendant",desc:'Récompense V4.6 haut niveau.',value:'v46_animation_6',icon:'💫',price:0,gachaOnly:false,adminOnly:true,boost:{type:'global',value:70,scope:'equipped'}},
  {id:'animation_v46_7',type:'animation',rarity:'admin',origin:'admin',name:"Admin Override",desc:'Récompense V4.6 haut niveau.',value:'v46_animation_7',icon:'🛡️',price:0,gachaOnly:false,adminOnly:true,boost:{type:'global',value:70,scope:'equipped'}},
  {id:'companion_v46_1',type:'companion',rarity:'mythical',origin:'standard',name:"Phénix Mythique",desc:'Récompense V4.6 haut niveau.',value:'v46_companion_1',icon:'🔥',price:0,gachaOnly:true,adminOnly:false,boost:{type:'global',value:24,scope:'equipped'}},
  {id:'companion_v46_2',type:'companion',rarity:'secret',origin:'standard',name:"Sphinx Secret",desc:'Récompense V4.6 haut niveau.',value:'v46_companion_2',icon:'🦁',price:0,gachaOnly:true,adminOnly:false,boost:{type:'global',value:31,scope:'equipped'}},
  {id:'companion_v46_3',type:'companion',rarity:'ancestral',origin:'standard',name:"Golem Ancestral",desc:'Récompense V4.6 haut niveau.',value:'v46_companion_3',icon:'🗿',price:0,gachaOnly:true,adminOnly:false,boost:{type:'global',value:39,scope:'equipped'}},
  {id:'companion_v46_4',type:'companion',rarity:'transcendent',origin:'standard',name:"Nova Transcendante",desc:'Récompense V4.6 haut niveau.',value:'v46_companion_4',icon:'💫',price:0,gachaOnly:true,adminOnly:false,boost:{type:'global',value:46,scope:'equipped'}},
  {id:'companion_v46_5',type:'companion',rarity:'celestial',origin:'standard',name:"Séraphin Céleste",desc:'Récompense V4.6 haut niveau.',value:'v46_companion_5',icon:'👼',price:0,gachaOnly:true,adminOnly:false,boost:{type:'global',value:52,scope:'equipped'}},
  {id:'companion_v46_6',type:'companion',rarity:'admin',origin:'admin',name:"Sentinelle Admin",desc:'Récompense V4.6 haut niveau.',value:'v46_companion_6',icon:'🛡️',price:0,gachaOnly:false,adminOnly:true,boost:{type:'global',value:70,scope:'equipped'}},
  {id:'companion_v46_7',type:'companion',rarity:'admin',origin:'admin',name:"Drone Admin",desc:'Récompense V4.6 haut niveau.',value:'v46_companion_7',icon:'🚁',price:0,gachaOnly:false,adminOnly:true,boost:{type:'global',value:70,scope:'equipped'}},
  {id:'admin_theme_1',type:'theme',rarity:'admin',origin:'admin',name:'Admin 1',desc:'Objet réservé au rôle Administrateur.',value:'admin_theme_1',icon:'🛡️',price:0,adminOnly:true,boost:{type:'global',value:60,scope:'equipped'},palette:{bg:'#020617',surface:'#111827',accent:'#7c3aed',accent2:'#22d3ee'},motif:'admin'},
  {id:'admin_theme_2',type:'theme',rarity:'admin',origin:'admin',name:'Admin 2',desc:'Objet réservé au rôle Administrateur.',value:'admin_theme_2',icon:'⚡',price:0,adminOnly:true,boost:{type:'global',value:65,scope:'equipped'},palette:{bg:'#020617',surface:'#111827',accent:'#7c3aed',accent2:'#22d3ee'},motif:'admin'},
  {id:'admin_theme_3',type:'theme',rarity:'admin',origin:'admin',name:'Admin 3',desc:'Objet réservé au rôle Administrateur.',value:'admin_theme_3',icon:'👁️',price:0,adminOnly:true,boost:{type:'global',value:70,scope:'equipped'},palette:{bg:'#020617',surface:'#111827',accent:'#7c3aed',accent2:'#22d3ee'},motif:'admin'},
  {id:'admin_title_1',type:'title',rarity:'admin',origin:'admin',name:'Administrateur 1',desc:'Objet réservé au rôle Administrateur.',value:'admin_title_1',icon:'🛡️',price:0,adminOnly:true,boost:{type:'global',value:60,scope:'equipped'},palette:undefined,motif:'admin'},
  {id:'admin_title_2',type:'title',rarity:'admin',origin:'admin',name:'Administrateur 2',desc:'Objet réservé au rôle Administrateur.',value:'admin_title_2',icon:'👑',price:0,adminOnly:true,boost:{type:'global',value:65,scope:'equipped'},palette:undefined,motif:'admin'},
  {id:'admin_title_3',type:'title',rarity:'admin',origin:'admin',name:'Administrateur 3',desc:'Objet réservé au rôle Administrateur.',value:'admin_title_3',icon:'🔐',price:0,adminOnly:true,boost:{type:'global',value:70,scope:'equipped'},palette:undefined,motif:'admin'},
  {id:'admin_animation_1',type:'animation',rarity:'admin',origin:'admin',name:'Override 1',desc:'Objet réservé au rôle Administrateur.',value:'admin_animation_1',icon:'⚡',price:0,adminOnly:true,boost:{type:'global',value:60,scope:'equipped'},palette:undefined,motif:'admin'},
  {id:'admin_animation_2',type:'animation',rarity:'admin',origin:'admin',name:'Override 2',desc:'Objet réservé au rôle Administrateur.',value:'admin_animation_2',icon:'🧬',price:0,adminOnly:true,boost:{type:'global',value:65,scope:'equipped'},palette:undefined,motif:'admin'},
  {id:'admin_animation_3',type:'animation',rarity:'admin',origin:'admin',name:'Override 3',desc:'Objet réservé au rôle Administrateur.',value:'admin_animation_3',icon:'💠',price:0,adminOnly:true,boost:{type:'global',value:70,scope:'equipped'},palette:undefined,motif:'admin'},
  {id:'admin_companion_1',type:'companion',rarity:'admin',origin:'admin',name:'Gardien 1',desc:'Objet réservé au rôle Administrateur.',value:'admin_companion_1',icon:'🤖',price:0,adminOnly:true,boost:{type:'global',value:60,scope:'equipped'},palette:undefined,motif:'admin'},
  {id:'admin_companion_2',type:'companion',rarity:'admin',origin:'admin',name:'Gardien 2',desc:'Objet réservé au rôle Administrateur.',value:'admin_companion_2',icon:'🐉',price:0,adminOnly:true,boost:{type:'global',value:65,scope:'equipped'},palette:undefined,motif:'admin'},
  {id:'admin_companion_3',type:'companion',rarity:'admin',origin:'admin',name:'Gardien 3',desc:'Objet réservé au rôle Administrateur.',value:'admin_companion_3',icon:'🛰️',price:0,adminOnly:true,boost:{type:'global',value:70,scope:'equipped'},palette:undefined,motif:'admin'}
];
const MONTHLY_EVENT_REWARDS = [
  {id:'theme_monthly_2026_01',type:'theme',rarity:'temporary',origin:'monthly',name:"Janvier 2026 · Glace",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2026_01',icon:'📅',price:0,seasonal:true,eventYear:2026,eventMonth:1,palette:{bg:'#0f2747',surface:'#ffffff14',accent:'#38bdf8',accent2:'#e0f2fe'},motif:'monthly'},
  {id:'theme_monthly_2026_02',type:'theme',rarity:'temporary',origin:'monthly',name:"Février 2026 · Cœur",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2026_02',icon:'📅',price:0,seasonal:true,eventYear:2026,eventMonth:2,palette:{bg:'#2b0b1d',surface:'#ffffff14',accent:'#e11d48',accent2:'#f9a8d4'},motif:'monthly'},
  {id:'theme_monthly_2026_03',type:'theme',rarity:'temporary',origin:'monthly',name:"Mars 2026 · Sakura",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2026_03',icon:'📅',price:0,seasonal:true,eventYear:2026,eventMonth:3,palette:{bg:'#25152f',surface:'#ffffff14',accent:'#ec4899',accent2:'#86efac'},motif:'monthly'},
  {id:'theme_monthly_2026_04',type:'theme',rarity:'temporary',origin:'monthly',name:"Avril 2026 · Pluie",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2026_04',icon:'📅',price:0,seasonal:true,eventYear:2026,eventMonth:4,palette:{bg:'#102235',surface:'#ffffff14',accent:'#3b82f6',accent2:'#facc15'},motif:'monthly'},
  {id:'theme_monthly_2026_05',type:'theme',rarity:'temporary',origin:'monthly',name:"Mai 2026 · Muguet",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2026_05',icon:'📅',price:0,seasonal:true,eventYear:2026,eventMonth:5,palette:{bg:'#effdf5',surface:'#ffffff14',accent:'#16a34a',accent2:'#ffffff'},motif:'monthly'},
  {id:'theme_monthly_2026_06',type:'theme',rarity:'temporary',origin:'monthly',name:"Juin 2026 · Soleil",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2026_06',icon:'📅',price:0,seasonal:true,eventYear:2026,eventMonth:6,palette:{bg:'#2b1605',surface:'#ffffff14',accent:'#f97316',accent2:'#fde047'},motif:'monthly'},
  {id:'theme_monthly_2026_07',type:'theme',rarity:'temporary',origin:'monthly',name:"Juillet 2026 · Plage",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2026_07',icon:'📅',price:0,seasonal:true,eventYear:2026,eventMonth:7,palette:{bg:'#052b46',surface:'#ffffff14',accent:'#0ea5e9',accent2:'#fef3c7'},motif:'monthly'},
  {id:'theme_monthly_2026_08',type:'theme',rarity:'temporary',origin:'monthly',name:"Août 2026 · Lagune",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2026_08',icon:'📅',price:0,seasonal:true,eventYear:2026,eventMonth:8,palette:{bg:'#2b1020',surface:'#ffffff14',accent:'#fb7185',accent2:'#f59e0b'},motif:'monthly'},
  {id:'theme_monthly_2026_09',type:'theme',rarity:'temporary',origin:'monthly',name:"Septembre 2026 · Rentrée",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2026_09',icon:'📅',price:0,seasonal:true,eventYear:2026,eventMonth:9,palette:{bg:'#152238',surface:'#ffffff14',accent:'#2563eb',accent2:'#f59e0b'},motif:'monthly'},
  {id:'theme_monthly_2026_10',type:'theme',rarity:'temporary',origin:'monthly',name:"Octobre 2026 · Halloween",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2026_10',icon:'📅',price:0,seasonal:true,eventYear:2026,eventMonth:10,palette:{bg:'#16091f',surface:'#ffffff14',accent:'#7c3aed',accent2:'#f97316'},motif:'monthly'},
  {id:'theme_monthly_2026_11',type:'theme',rarity:'temporary',origin:'monthly',name:"Novembre 2026 · Automne",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2026_11',icon:'📅',price:0,seasonal:true,eventYear:2026,eventMonth:11,palette:{bg:'#29150b',surface:'#ffffff14',accent:'#b45309',accent2:'#f59e0b'},motif:'monthly'},
  {id:'theme_monthly_2026_12',type:'theme',rarity:'temporary',origin:'monthly',name:"Décembre 2026 · Noël",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2026_12',icon:'📅',price:0,seasonal:true,eventYear:2026,eventMonth:12,palette:{bg:'#082018',surface:'#ffffff14',accent:'#dc2626',accent2:'#facc15'},motif:'monthly'},
  {id:'theme_monthly_2027_01',type:'theme',rarity:'temporary',origin:'monthly',name:"Janvier 2027 · Neige",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2027_01',icon:'📅',price:0,seasonal:true,eventYear:2027,eventMonth:1,palette:{bg:'#0f2747',surface:'#ffffff14',accent:'#38bdf8',accent2:'#e0f2fe'},motif:'monthly'},
  {id:'theme_monthly_2027_02',type:'theme',rarity:'temporary',origin:'monthly',name:"Février 2027 · Rose",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2027_02',icon:'📅',price:0,seasonal:true,eventYear:2027,eventMonth:2,palette:{bg:'#2b0b1d',surface:'#ffffff14',accent:'#e11d48',accent2:'#f9a8d4'},motif:'monthly'},
  {id:'theme_monthly_2027_03',type:'theme',rarity:'temporary',origin:'monthly',name:"Mars 2027 · Printemps",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2027_03',icon:'📅',price:0,seasonal:true,eventYear:2027,eventMonth:3,palette:{bg:'#25152f',surface:'#ffffff14',accent:'#ec4899',accent2:'#86efac'},motif:'monthly'},
  {id:'theme_monthly_2027_04',type:'theme',rarity:'temporary',origin:'monthly',name:"Avril 2027 · Nature",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2027_04',icon:'📅',price:0,seasonal:true,eventYear:2027,eventMonth:4,palette:{bg:'#102235',surface:'#ffffff14',accent:'#3b82f6',accent2:'#facc15'},motif:'monthly'},
  {id:'theme_monthly_2027_05',type:'theme',rarity:'temporary',origin:'monthly',name:"Mai 2027 · Prairie",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2027_05',icon:'📅',price:0,seasonal:true,eventYear:2027,eventMonth:5,palette:{bg:'#effdf5',surface:'#ffffff14',accent:'#16a34a',accent2:'#ffffff'},motif:'monthly'},
  {id:'theme_monthly_2027_06',type:'theme',rarity:'temporary',origin:'monthly',name:"Juin 2027 · Bachelier",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2027_06',icon:'📅',price:0,seasonal:true,eventYear:2027,eventMonth:6,palette:{bg:'#2b1605',surface:'#ffffff14',accent:'#f97316',accent2:'#fde047'},motif:'monthly'},
  {id:'theme_monthly_2027_07',type:'theme',rarity:'temporary',origin:'monthly',name:"Juillet 2027 · Mer",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2027_07',icon:'📅',price:0,seasonal:true,eventYear:2027,eventMonth:7,palette:{bg:'#052b46',surface:'#ffffff14',accent:'#0ea5e9',accent2:'#fef3c7'},motif:'monthly'},
  {id:'theme_monthly_2027_08',type:'theme',rarity:'temporary',origin:'monthly',name:"Août 2027 · Voyage",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2027_08',icon:'📅',price:0,seasonal:true,eventYear:2027,eventMonth:8,palette:{bg:'#2b1020',surface:'#ffffff14',accent:'#fb7185',accent2:'#f59e0b'},motif:'monthly'},
  {id:'theme_monthly_2027_09',type:'theme',rarity:'temporary',origin:'monthly',name:"Septembre 2027 · Papeterie",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2027_09',icon:'📅',price:0,seasonal:true,eventYear:2027,eventMonth:9,palette:{bg:'#152238',surface:'#ffffff14',accent:'#2563eb',accent2:'#f59e0b'},motif:'monthly'},
  {id:'theme_monthly_2027_10',type:'theme',rarity:'temporary',origin:'monthly',name:"Octobre 2027 · Citrouille",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2027_10',icon:'📅',price:0,seasonal:true,eventYear:2027,eventMonth:10,palette:{bg:'#16091f',surface:'#ffffff14',accent:'#7c3aed',accent2:'#f97316'},motif:'monthly'},
  {id:'theme_monthly_2027_11',type:'theme',rarity:'temporary',origin:'monthly',name:"Novembre 2027 · Feuilles",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2027_11',icon:'📅',price:0,seasonal:true,eventYear:2027,eventMonth:11,palette:{bg:'#29150b',surface:'#ffffff14',accent:'#b45309',accent2:'#f59e0b'},motif:'monthly'},
  {id:'theme_monthly_2027_12',type:'theme',rarity:'temporary',origin:'monthly',name:"Décembre 2027 · Neige",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2027_12',icon:'📅',price:0,seasonal:true,eventYear:2027,eventMonth:12,palette:{bg:'#082018',surface:'#ffffff14',accent:'#dc2626',accent2:'#facc15'},motif:'monthly'},
  {id:'theme_monthly_2028_01',type:'theme',rarity:'temporary',origin:'monthly',name:"Janvier 2028 · Nouvel An",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2028_01',icon:'📅',price:0,seasonal:true,eventYear:2028,eventMonth:1,palette:{bg:'#0f2747',surface:'#ffffff14',accent:'#38bdf8',accent2:'#e0f2fe'},motif:'monthly'},
  {id:'theme_monthly_2028_02',type:'theme',rarity:'temporary',origin:'monthly',name:"Février 2028 · Nuit romantique",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2028_02',icon:'📅',price:0,seasonal:true,eventYear:2028,eventMonth:2,palette:{bg:'#2b0b1d',surface:'#ffffff14',accent:'#e11d48',accent2:'#f9a8d4'},motif:'monthly'},
  {id:'theme_monthly_2028_03',type:'theme',rarity:'temporary',origin:'monthly',name:"Mars 2028 · Jardin",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2028_03',icon:'📅',price:0,seasonal:true,eventYear:2028,eventMonth:3,palette:{bg:'#25152f',surface:'#ffffff14',accent:'#ec4899',accent2:'#86efac'},motif:'monthly'},
  {id:'theme_monthly_2028_04',type:'theme',rarity:'temporary',origin:'monthly',name:"Avril 2028 · Arc-en-ciel",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2028_04',icon:'📅',price:0,seasonal:true,eventYear:2028,eventMonth:4,palette:{bg:'#102235',surface:'#ffffff14',accent:'#3b82f6',accent2:'#facc15'},motif:'monthly'},
  {id:'theme_monthly_2028_05',type:'theme',rarity:'temporary',origin:'monthly',name:"Mai 2028 · Fleurs",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2028_05',icon:'📅',price:0,seasonal:true,eventYear:2028,eventMonth:5,palette:{bg:'#effdf5',surface:'#ffffff14',accent:'#16a34a',accent2:'#ffffff'},motif:'monthly'},
  {id:'theme_monthly_2028_06',type:'theme',rarity:'temporary',origin:'monthly',name:"Juin 2028 · Festival",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2028_06',icon:'📅',price:0,seasonal:true,eventYear:2028,eventMonth:6,palette:{bg:'#2b1605',surface:'#ffffff14',accent:'#f97316',accent2:'#fde047'},motif:'monthly'},
  {id:'theme_monthly_2028_07',type:'theme',rarity:'temporary',origin:'monthly',name:"Juillet 2028 · Feu d’artifice",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2028_07',icon:'📅',price:0,seasonal:true,eventYear:2028,eventMonth:7,palette:{bg:'#052b46',surface:'#ffffff14',accent:'#0ea5e9',accent2:'#fef3c7'},motif:'monthly'},
  {id:'theme_monthly_2028_08',type:'theme',rarity:'temporary',origin:'monthly',name:"Août 2028 · Canicule",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2028_08',icon:'📅',price:0,seasonal:true,eventYear:2028,eventMonth:8,palette:{bg:'#2b1020',surface:'#ffffff14',accent:'#fb7185',accent2:'#f59e0b'},motif:'monthly'},
  {id:'theme_monthly_2028_09',type:'theme',rarity:'temporary',origin:'monthly',name:"Septembre 2028 · Bibliothèque",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2028_09',icon:'📅',price:0,seasonal:true,eventYear:2028,eventMonth:9,palette:{bg:'#152238',surface:'#ffffff14',accent:'#2563eb',accent2:'#f59e0b'},motif:'monthly'},
  {id:'theme_monthly_2028_10',type:'theme',rarity:'temporary',origin:'monthly',name:"Octobre 2028 · Manoir",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2028_10',icon:'📅',price:0,seasonal:true,eventYear:2028,eventMonth:10,palette:{bg:'#16091f',surface:'#ffffff14',accent:'#7c3aed',accent2:'#f97316'},motif:'monthly'},
  {id:'theme_monthly_2028_11',type:'theme',rarity:'temporary',origin:'monthly',name:"Novembre 2028 · Pluie froide",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2028_11',icon:'📅',price:0,seasonal:true,eventYear:2028,eventMonth:11,palette:{bg:'#29150b',surface:'#ffffff14',accent:'#b45309',accent2:'#f59e0b'},motif:'monthly'},
  {id:'theme_monthly_2028_12',type:'theme',rarity:'temporary',origin:'monthly',name:"Décembre 2028 · Lumières",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2028_12',icon:'📅',price:0,seasonal:true,eventYear:2028,eventMonth:12,palette:{bg:'#082018',surface:'#ffffff14',accent:'#dc2626',accent2:'#facc15'},motif:'monthly'},
  {id:'theme_monthly_2029_01',type:'theme',rarity:'temporary',origin:'monthly',name:"Janvier 2029 · Cristal",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2029_01',icon:'📅',price:0,seasonal:true,eventYear:2029,eventMonth:1,palette:{bg:'#0f2747',surface:'#ffffff14',accent:'#38bdf8',accent2:'#e0f2fe'},motif:'monthly'},
  {id:'theme_monthly_2029_02',type:'theme',rarity:'temporary',origin:'monthly',name:"Février 2029 · Bonbon",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2029_02',icon:'📅',price:0,seasonal:true,eventYear:2029,eventMonth:2,palette:{bg:'#2b0b1d',surface:'#ffffff14',accent:'#e11d48',accent2:'#f9a8d4'},motif:'monthly'},
  {id:'theme_monthly_2029_03',type:'theme',rarity:'temporary',origin:'monthly',name:"Mars 2029 · Éclosion",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2029_03',icon:'📅',price:0,seasonal:true,eventYear:2029,eventMonth:3,palette:{bg:'#25152f',surface:'#ffffff14',accent:'#ec4899',accent2:'#86efac'},motif:'monthly'},
  {id:'theme_monthly_2029_04',type:'theme',rarity:'temporary',origin:'monthly',name:"Avril 2029 · Grenouille",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2029_04',icon:'📅',price:0,seasonal:true,eventYear:2029,eventMonth:4,palette:{bg:'#102235',surface:'#ffffff14',accent:'#3b82f6',accent2:'#facc15'},motif:'monthly'},
  {id:'theme_monthly_2029_05',type:'theme',rarity:'temporary',origin:'monthly',name:"Mai 2029 · Émeraude",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2029_05',icon:'📅',price:0,seasonal:true,eventYear:2029,eventMonth:5,palette:{bg:'#effdf5',surface:'#ffffff14',accent:'#16a34a',accent2:'#ffffff'},motif:'monthly'},
  {id:'theme_monthly_2029_06',type:'theme',rarity:'temporary',origin:'monthly',name:"Juin 2029 · Début été",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2029_06',icon:'📅',price:0,seasonal:true,eventYear:2029,eventMonth:6,palette:{bg:'#2b1605',surface:'#ffffff14',accent:'#f97316',accent2:'#fde047'},motif:'monthly'},
  {id:'theme_monthly_2029_07',type:'theme',rarity:'temporary',origin:'monthly',name:"Juillet 2029 · Surf",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2029_07',icon:'📅',price:0,seasonal:true,eventYear:2029,eventMonth:7,palette:{bg:'#052b46',surface:'#ffffff14',accent:'#0ea5e9',accent2:'#fef3c7'},motif:'monthly'},
  {id:'theme_monthly_2029_08',type:'theme',rarity:'temporary',origin:'monthly',name:"Août 2029 · Coucher soleil",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2029_08',icon:'📅',price:0,seasonal:true,eventYear:2029,eventMonth:8,palette:{bg:'#2b1020',surface:'#ffffff14',accent:'#fb7185',accent2:'#f59e0b'},motif:'monthly'},
  {id:'theme_monthly_2029_09',type:'theme',rarity:'temporary',origin:'monthly',name:"Septembre 2029 · Nouveau départ",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2029_09',icon:'📅',price:0,seasonal:true,eventYear:2029,eventMonth:9,palette:{bg:'#152238',surface:'#ffffff14',accent:'#2563eb',accent2:'#f59e0b'},motif:'monthly'},
  {id:'theme_monthly_2029_10',type:'theme',rarity:'temporary',origin:'monthly',name:"Octobre 2029 · Sorcière",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2029_10',icon:'📅',price:0,seasonal:true,eventYear:2029,eventMonth:10,palette:{bg:'#16091f',surface:'#ffffff14',accent:'#7c3aed',accent2:'#f97316'},motif:'monthly'},
  {id:'theme_monthly_2029_11',type:'theme',rarity:'temporary',origin:'monthly',name:"Novembre 2029 · Forêt brumeuse",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2029_11',icon:'📅',price:0,seasonal:true,eventYear:2029,eventMonth:11,palette:{bg:'#29150b',surface:'#ffffff14',accent:'#b45309',accent2:'#f59e0b'},motif:'monthly'},
  {id:'theme_monthly_2029_12',type:'theme',rarity:'temporary',origin:'monthly',name:"Décembre 2029 · Calendrier",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2029_12',icon:'📅',price:0,seasonal:true,eventYear:2029,eventMonth:12,palette:{bg:'#082018',surface:'#ffffff14',accent:'#dc2626',accent2:'#facc15'},motif:'monthly'},
  {id:'theme_monthly_2030_01',type:'theme',rarity:'temporary',origin:'monthly',name:"Janvier 2030 · Aurore",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2030_01',icon:'📅',price:0,seasonal:true,eventYear:2030,eventMonth:1,palette:{bg:'#0f2747',surface:'#ffffff14',accent:'#38bdf8',accent2:'#e0f2fe'},motif:'monthly'},
  {id:'theme_monthly_2030_02',type:'theme',rarity:'temporary',origin:'monthly',name:"Février 2030 · Rubis",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2030_02',icon:'📅',price:0,seasonal:true,eventYear:2030,eventMonth:2,palette:{bg:'#2b0b1d',surface:'#ffffff14',accent:'#e11d48',accent2:'#f9a8d4'},motif:'monthly'},
  {id:'theme_monthly_2030_03',type:'theme',rarity:'temporary',origin:'monthly',name:"Mars 2030 · Papillon",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2030_03',icon:'📅',price:0,seasonal:true,eventYear:2030,eventMonth:3,palette:{bg:'#25152f',surface:'#ffffff14',accent:'#ec4899',accent2:'#86efac'},motif:'monthly'},
  {id:'theme_monthly_2030_04',type:'theme',rarity:'temporary',origin:'monthly',name:"Avril 2030 · Orage doux",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2030_04',icon:'📅',price:0,seasonal:true,eventYear:2030,eventMonth:4,palette:{bg:'#102235',surface:'#ffffff14',accent:'#3b82f6',accent2:'#facc15'},motif:'monthly'},
  {id:'theme_monthly_2030_05',type:'theme',rarity:'temporary',origin:'monthly',name:"Mai 2030 · Pique-nique",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2030_05',icon:'📅',price:0,seasonal:true,eventYear:2030,eventMonth:5,palette:{bg:'#effdf5',surface:'#ffffff14',accent:'#16a34a',accent2:'#ffffff'},motif:'monthly'},
  {id:'theme_monthly_2030_06',type:'theme',rarity:'temporary',origin:'monthly',name:"Juin 2030 · Longues journées",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2030_06',icon:'📅',price:0,seasonal:true,eventYear:2030,eventMonth:6,palette:{bg:'#2b1605',surface:'#ffffff14',accent:'#f97316',accent2:'#fde047'},motif:'monthly'},
  {id:'theme_monthly_2030_07',type:'theme',rarity:'temporary',origin:'monthly',name:"Juillet 2030 · Vacances",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2030_07',icon:'📅',price:0,seasonal:true,eventYear:2030,eventMonth:7,palette:{bg:'#052b46',surface:'#ffffff14',accent:'#0ea5e9',accent2:'#fef3c7'},motif:'monthly'},
  {id:'theme_monthly_2030_08',type:'theme',rarity:'temporary',origin:'monthly',name:"Août 2030 · Tropical",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2030_08',icon:'📅',price:0,seasonal:true,eventYear:2030,eventMonth:8,palette:{bg:'#2b1020',surface:'#ffffff14',accent:'#fb7185',accent2:'#f59e0b'},motif:'monthly'},
  {id:'theme_monthly_2030_09',type:'theme',rarity:'temporary',origin:'monthly',name:"Septembre 2030 · Campus",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2030_09',icon:'📅',price:0,seasonal:true,eventYear:2030,eventMonth:9,palette:{bg:'#152238',surface:'#ffffff14',accent:'#2563eb',accent2:'#f59e0b'},motif:'monthly'},
  {id:'theme_monthly_2030_10',type:'theme',rarity:'temporary',origin:'monthly',name:"Octobre 2030 · Lune rouge",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2030_10',icon:'📅',price:0,seasonal:true,eventYear:2030,eventMonth:10,palette:{bg:'#16091f',surface:'#ffffff14',accent:'#7c3aed',accent2:'#f97316'},motif:'monthly'},
  {id:'theme_monthly_2030_11',type:'theme',rarity:'temporary',origin:'monthly',name:"Novembre 2030 · Châtaigne",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2030_11',icon:'📅',price:0,seasonal:true,eventYear:2030,eventMonth:11,palette:{bg:'#29150b',surface:'#ffffff14',accent:'#b45309',accent2:'#f59e0b'},motif:'monthly'},
  {id:'theme_monthly_2030_12',type:'theme',rarity:'temporary',origin:'monthly',name:"Décembre 2030 · Réveillon",desc:"Édition mensuelle limitée. Une fois récupérée, elle reste acquise.",value:'monthly_2030_12',icon:'📅',price:0,seasonal:true,eventYear:2030,eventMonth:12,palette:{bg:'#082018',surface:'#ffffff14',accent:'#dc2626',accent2:'#facc15'},motif:'monthly'}
];
REWARD_CATALOG.push(...V46_THEME_EXPANSION, ...V46_HIGH_REWARDS, ...MONTHLY_EVENT_REWARDS);
for (let i=REWARD_CATALOG.length-1;i>=0;i--) { const r=REWARD_CATALOG[i]; if (r.adminOnly && !String(r.id).startsWith('admin_')) REWARD_CATALOG.splice(i,1); }
DEFAULT_REWARD_CARDS.push(
{id:'admin_card_1',name:'Cœur de Kagutsuchi',rarity:'admin',origin:'admin',category:'admin',description:'Carte Administrateur au design exclusif et au boost maîtrisé.',condition_hint:'Rôle Administrateur requis.',boost_type:'global',boost_value:55,season:'permanent',icon:'🔥',active:true,adminOnly:true},
{id:'admin_card_2',name:'Protocole NØVA',rarity:'admin',origin:'admin',category:'admin',description:'Carte Administrateur au design exclusif et au boost maîtrisé.',condition_hint:'Rôle Administrateur requis.',boost_type:'global',boost_value:63,season:'permanent',icon:'🧬',active:true,adminOnly:true},
{id:'admin_card_3',name:'Sceau du Fondateur',rarity:'admin',origin:'admin',category:'admin',description:'Carte Administrateur au design exclusif et au boost maîtrisé.',condition_hint:'Rôle Administrateur requis.',boost_type:'global',boost_value:69,season:'permanent',icon:'♾️',active:true,adminOnly:true}
);

/* V4.8 — pyramide de contenu et identité Administrateur */
const V47_PYRAMID_REWARDS = [
{id:'v47_title_legendary_1',type:'title',rarity:'legendary',origin:'standard',name:'Stratège 1',desc:'Objet  de collection V4.8.',value:'v47_title_legendary_1',icon:'🧠',price:0,gachaOnly:true,boost:{type:'global',value:19,scope:'equipped'}},
{id:'v47_title_legendary_2',type:'title',rarity:'legendary',origin:'standard',name:'Visionnaire 2',desc:'Objet  de collection V4.8.',value:'v47_title_legendary_2',icon:'🔭',price:0,gachaOnly:true,boost:{type:'global',value:19,scope:'equipped'}},
{id:'v47_title_legendary_3',type:'title',rarity:'legendary',origin:'standard',name:'Maître du Tempo 3',desc:'Objet  de collection V4.8.',value:'v47_title_legendary_3',icon:'⏱️',price:0,gachaOnly:true,boost:{type:'global',value:19,scope:'equipped'}},
{id:'v47_title_legendary_4',type:'title',rarity:'legendary',origin:'standard',name:'Architecte 4',desc:'Objet  de collection V4.8.',value:'v47_title_legendary_4',icon:'🏛️',price:0,gachaOnly:true,boost:{type:'global',value:19,scope:'equipped'}},
{id:'v47_title_legendary_5',type:'title',rarity:'legendary',origin:'standard',name:'Éclaireur 5',desc:'Objet  de collection V4.8.',value:'v47_title_legendary_5',icon:'🧭',price:0,gachaOnly:true,boost:{type:'global',value:19,scope:'equipped'}},
{id:'v47_title_legendary_6',type:'title',rarity:'legendary',origin:'standard',name:'Gardien 6',desc:'Objet  de collection V4.8.',value:'v47_title_legendary_6',icon:'🛡️',price:0,gachaOnly:true,boost:{type:'global',value:19,scope:'equipped'}},
{id:'v47_title_legendary_7',type:'title',rarity:'legendary',origin:'standard',name:'Conquérant 7',desc:'Objet  de collection V4.8.',value:'v47_title_legendary_7',icon:'⚔️',price:0,gachaOnly:true,boost:{type:'global',value:19,scope:'equipped'}},
{id:'v47_title_mythical_1',type:'title',rarity:'mythical',origin:'standard',name:'Stratège 1',desc:'Objet  de collection V4.8.',value:'v47_title_mythical_1',icon:'🧠',price:0,gachaOnly:true,boost:{type:'global',value:27,scope:'equipped'}},
{id:'v47_title_mythical_2',type:'title',rarity:'mythical',origin:'standard',name:'Visionnaire 2',desc:'Objet  de collection V4.8.',value:'v47_title_mythical_2',icon:'🔭',price:0,gachaOnly:true,boost:{type:'global',value:27,scope:'equipped'}},
{id:'v47_title_mythical_3',type:'title',rarity:'mythical',origin:'standard',name:'Maître du Tempo 3',desc:'Objet  de collection V4.8.',value:'v47_title_mythical_3',icon:'⏱️',price:0,gachaOnly:true,boost:{type:'global',value:27,scope:'equipped'}},
{id:'v47_title_mythical_4',type:'title',rarity:'mythical',origin:'standard',name:'Architecte 4',desc:'Objet  de collection V4.8.',value:'v47_title_mythical_4',icon:'🏛️',price:0,gachaOnly:true,boost:{type:'global',value:27,scope:'equipped'}},
{id:'v47_title_mythical_5',type:'title',rarity:'mythical',origin:'standard',name:'Éclaireur 5',desc:'Objet  de collection V4.8.',value:'v47_title_mythical_5',icon:'🧭',price:0,gachaOnly:true,boost:{type:'global',value:27,scope:'equipped'}},
{id:'v47_title_mythical_6',type:'title',rarity:'mythical',origin:'standard',name:'Gardien 6',desc:'Objet  de collection V4.8.',value:'v47_title_mythical_6',icon:'🛡️',price:0,gachaOnly:true,boost:{type:'global',value:27,scope:'equipped'}},
{id:'v47_title_secret_1',type:'title',rarity:'secret',origin:'standard',name:'Stratège 1',desc:'Objet  de collection V4.8.',value:'v47_title_secret_1',icon:'🧠',price:0,gachaOnly:true,boost:{type:'global',value:34,scope:'equipped'}},
{id:'v47_title_secret_2',type:'title',rarity:'secret',origin:'standard',name:'Visionnaire 2',desc:'Objet  de collection V4.8.',value:'v47_title_secret_2',icon:'🔭',price:0,gachaOnly:true,boost:{type:'global',value:34,scope:'equipped'}},
{id:'v47_title_secret_3',type:'title',rarity:'secret',origin:'standard',name:'Maître du Tempo 3',desc:'Objet  de collection V4.8.',value:'v47_title_secret_3',icon:'⏱️',price:0,gachaOnly:true,boost:{type:'global',value:34,scope:'equipped'}},
{id:'v47_title_secret_4',type:'title',rarity:'secret',origin:'standard',name:'Architecte 4',desc:'Objet  de collection V4.8.',value:'v47_title_secret_4',icon:'🏛️',price:0,gachaOnly:true,boost:{type:'global',value:34,scope:'equipped'}},
{id:'v47_title_secret_5',type:'title',rarity:'secret',origin:'standard',name:'Éclaireur 5',desc:'Objet  de collection V4.8.',value:'v47_title_secret_5',icon:'🧭',price:0,gachaOnly:true,boost:{type:'global',value:34,scope:'equipped'}},
{id:'v47_title_ancestral_1',type:'title',rarity:'ancestral',origin:'standard',name:'Stratège 1',desc:'Objet  de collection V4.8.',value:'v47_title_ancestral_1',icon:'🧠',price:0,gachaOnly:true,boost:{type:'global',value:42,scope:'equipped'}},
{id:'v47_title_ancestral_2',type:'title',rarity:'ancestral',origin:'standard',name:'Visionnaire 2',desc:'Objet  de collection V4.8.',value:'v47_title_ancestral_2',icon:'🔭',price:0,gachaOnly:true,boost:{type:'global',value:42,scope:'equipped'}},
{id:'v47_title_ancestral_3',type:'title',rarity:'ancestral',origin:'standard',name:'Maître du Tempo 3',desc:'Objet  de collection V4.8.',value:'v47_title_ancestral_3',icon:'⏱️',price:0,gachaOnly:true,boost:{type:'global',value:42,scope:'equipped'}},
{id:'v47_title_ancestral_4',type:'title',rarity:'ancestral',origin:'standard',name:'Architecte 4',desc:'Objet  de collection V4.8.',value:'v47_title_ancestral_4',icon:'🏛️',price:0,gachaOnly:true,boost:{type:'global',value:42,scope:'equipped'}},
{id:'v47_title_transcendent_1',type:'title',rarity:'transcendent',origin:'standard',name:'Stratège 1',desc:'Objet  de collection V4.8.',value:'v47_title_transcendent_1',icon:'🧠',price:0,gachaOnly:true,boost:{type:'global',value:49,scope:'equipped'}},
{id:'v47_title_transcendent_2',type:'title',rarity:'transcendent',origin:'standard',name:'Visionnaire 2',desc:'Objet  de collection V4.8.',value:'v47_title_transcendent_2',icon:'🔭',price:0,gachaOnly:true,boost:{type:'global',value:49,scope:'equipped'}},
{id:'v47_title_transcendent_3',type:'title',rarity:'transcendent',origin:'standard',name:'Maître du Tempo 3',desc:'Objet  de collection V4.8.',value:'v47_title_transcendent_3',icon:'⏱️',price:0,gachaOnly:true,boost:{type:'global',value:49,scope:'equipped'}},
{id:'v47_title_celestial_1',type:'title',rarity:'celestial',origin:'standard',name:'Stratège 1',desc:'Objet  de collection V4.8.',value:'v47_title_celestial_1',icon:'🧠',price:0,gachaOnly:true,boost:{type:'global',value:55,scope:'equipped'}},
{id:'v47_title_celestial_2',type:'title',rarity:'celestial',origin:'standard',name:'Visionnaire 2',desc:'Objet  de collection V4.8.',value:'v47_title_celestial_2',icon:'🔭',price:0,gachaOnly:true,boost:{type:'global',value:55,scope:'equipped'}},
{id:'v47_title_temporary_1',type:'title',rarity:'temporary',origin:'standard',name:'Stratège 1',desc:'Objet  de collection V4.8.',value:'v47_title_temporary_1',icon:'🧠',price:0,gachaOnly:true,boost:{type:'global',value:60,scope:'equipped'}},
{id:'v47_animation_legendary_1',type:'animation',rarity:'legendary',origin:'standard',name:'Pulse Nova 1',desc:'Objet  de collection V4.8.',value:'v47_animation_legendary_1',icon:'💥',price:0,gachaOnly:true,boost:{type:'global',value:19,scope:'equipped'}},
{id:'v47_animation_legendary_2',type:'animation',rarity:'legendary',origin:'standard',name:'Trace Astrale 2',desc:'Objet  de collection V4.8.',value:'v47_animation_legendary_2',icon:'🌠',price:0,gachaOnly:true,boost:{type:'global',value:19,scope:'equipped'}},
{id:'v47_animation_legendary_3',type:'animation',rarity:'legendary',origin:'standard',name:'Éclat Runique 3',desc:'Objet  de collection V4.8.',value:'v47_animation_legendary_3',icon:'🔷',price:0,gachaOnly:true,boost:{type:'global',value:19,scope:'equipped'}},
{id:'v47_animation_legendary_4',type:'animation',rarity:'legendary',origin:'standard',name:'Onde Chrono 4',desc:'Objet  de collection V4.8.',value:'v47_animation_legendary_4',icon:'🌀',price:0,gachaOnly:true,boost:{type:'global',value:19,scope:'equipped'}},
{id:'v47_animation_legendary_5',type:'animation',rarity:'legendary',origin:'standard',name:'Foudre Fine 5',desc:'Objet  de collection V4.8.',value:'v47_animation_legendary_5',icon:'⚡',price:0,gachaOnly:true,boost:{type:'global',value:19,scope:'equipped'}},
{id:'v47_animation_legendary_6',type:'animation',rarity:'legendary',origin:'standard',name:'Pluie de Pixels 6',desc:'Objet  de collection V4.8.',value:'v47_animation_legendary_6',icon:'✨',price:0,gachaOnly:true,boost:{type:'global',value:19,scope:'equipped'}},
{id:'v47_animation_legendary_7',type:'animation',rarity:'legendary',origin:'standard',name:'Halo Focus 7',desc:'Objet  de collection V4.8.',value:'v47_animation_legendary_7',icon:'🎯',price:0,gachaOnly:true,boost:{type:'global',value:19,scope:'equipped'}},
{id:'v47_animation_mythical_1',type:'animation',rarity:'mythical',origin:'standard',name:'Pulse Nova 1',desc:'Objet  de collection V4.8.',value:'v47_animation_mythical_1',icon:'💥',price:0,gachaOnly:true,boost:{type:'global',value:27,scope:'equipped'}},
{id:'v47_animation_mythical_2',type:'animation',rarity:'mythical',origin:'standard',name:'Trace Astrale 2',desc:'Objet  de collection V4.8.',value:'v47_animation_mythical_2',icon:'🌠',price:0,gachaOnly:true,boost:{type:'global',value:27,scope:'equipped'}},
{id:'v47_animation_mythical_3',type:'animation',rarity:'mythical',origin:'standard',name:'Éclat Runique 3',desc:'Objet  de collection V4.8.',value:'v47_animation_mythical_3',icon:'🔷',price:0,gachaOnly:true,boost:{type:'global',value:27,scope:'equipped'}},
{id:'v47_animation_mythical_4',type:'animation',rarity:'mythical',origin:'standard',name:'Onde Chrono 4',desc:'Objet  de collection V4.8.',value:'v47_animation_mythical_4',icon:'🌀',price:0,gachaOnly:true,boost:{type:'global',value:27,scope:'equipped'}},
{id:'v47_animation_mythical_5',type:'animation',rarity:'mythical',origin:'standard',name:'Foudre Fine 5',desc:'Objet  de collection V4.8.',value:'v47_animation_mythical_5',icon:'⚡',price:0,gachaOnly:true,boost:{type:'global',value:27,scope:'equipped'}},
{id:'v47_animation_mythical_6',type:'animation',rarity:'mythical',origin:'standard',name:'Pluie de Pixels 6',desc:'Objet  de collection V4.8.',value:'v47_animation_mythical_6',icon:'✨',price:0,gachaOnly:true,boost:{type:'global',value:27,scope:'equipped'}},
{id:'v47_animation_secret_1',type:'animation',rarity:'secret',origin:'standard',name:'Pulse Nova 1',desc:'Objet  de collection V4.8.',value:'v47_animation_secret_1',icon:'💥',price:0,gachaOnly:true,boost:{type:'global',value:34,scope:'equipped'}},
{id:'v47_animation_secret_2',type:'animation',rarity:'secret',origin:'standard',name:'Trace Astrale 2',desc:'Objet  de collection V4.8.',value:'v47_animation_secret_2',icon:'🌠',price:0,gachaOnly:true,boost:{type:'global',value:34,scope:'equipped'}},
{id:'v47_animation_secret_3',type:'animation',rarity:'secret',origin:'standard',name:'Éclat Runique 3',desc:'Objet  de collection V4.8.',value:'v47_animation_secret_3',icon:'🔷',price:0,gachaOnly:true,boost:{type:'global',value:34,scope:'equipped'}},
{id:'v47_animation_secret_4',type:'animation',rarity:'secret',origin:'standard',name:'Onde Chrono 4',desc:'Objet  de collection V4.8.',value:'v47_animation_secret_4',icon:'🌀',price:0,gachaOnly:true,boost:{type:'global',value:34,scope:'equipped'}},
{id:'v47_animation_secret_5',type:'animation',rarity:'secret',origin:'standard',name:'Foudre Fine 5',desc:'Objet  de collection V4.8.',value:'v47_animation_secret_5',icon:'⚡',price:0,gachaOnly:true,boost:{type:'global',value:34,scope:'equipped'}},
{id:'v47_animation_ancestral_1',type:'animation',rarity:'ancestral',origin:'standard',name:'Pulse Nova 1',desc:'Objet  de collection V4.8.',value:'v47_animation_ancestral_1',icon:'💥',price:0,gachaOnly:true,boost:{type:'global',value:42,scope:'equipped'}},
{id:'v47_animation_ancestral_2',type:'animation',rarity:'ancestral',origin:'standard',name:'Trace Astrale 2',desc:'Objet  de collection V4.8.',value:'v47_animation_ancestral_2',icon:'🌠',price:0,gachaOnly:true,boost:{type:'global',value:42,scope:'equipped'}},
{id:'v47_animation_ancestral_3',type:'animation',rarity:'ancestral',origin:'standard',name:'Éclat Runique 3',desc:'Objet  de collection V4.8.',value:'v47_animation_ancestral_3',icon:'🔷',price:0,gachaOnly:true,boost:{type:'global',value:42,scope:'equipped'}},
{id:'v47_animation_ancestral_4',type:'animation',rarity:'ancestral',origin:'standard',name:'Onde Chrono 4',desc:'Objet  de collection V4.8.',value:'v47_animation_ancestral_4',icon:'🌀',price:0,gachaOnly:true,boost:{type:'global',value:42,scope:'equipped'}},
{id:'v47_animation_transcendent_1',type:'animation',rarity:'transcendent',origin:'standard',name:'Pulse Nova 1',desc:'Objet  de collection V4.8.',value:'v47_animation_transcendent_1',icon:'💥',price:0,gachaOnly:true,boost:{type:'global',value:49,scope:'equipped'}},
{id:'v47_animation_transcendent_2',type:'animation',rarity:'transcendent',origin:'standard',name:'Trace Astrale 2',desc:'Objet  de collection V4.8.',value:'v47_animation_transcendent_2',icon:'🌠',price:0,gachaOnly:true,boost:{type:'global',value:49,scope:'equipped'}},
{id:'v47_animation_transcendent_3',type:'animation',rarity:'transcendent',origin:'standard',name:'Éclat Runique 3',desc:'Objet  de collection V4.8.',value:'v47_animation_transcendent_3',icon:'🔷',price:0,gachaOnly:true,boost:{type:'global',value:49,scope:'equipped'}},
{id:'v47_animation_celestial_1',type:'animation',rarity:'celestial',origin:'standard',name:'Pulse Nova 1',desc:'Objet  de collection V4.8.',value:'v47_animation_celestial_1',icon:'💥',price:0,gachaOnly:true,boost:{type:'global',value:55,scope:'equipped'}},
{id:'v47_animation_celestial_2',type:'animation',rarity:'celestial',origin:'standard',name:'Trace Astrale 2',desc:'Objet  de collection V4.8.',value:'v47_animation_celestial_2',icon:'🌠',price:0,gachaOnly:true,boost:{type:'global',value:55,scope:'equipped'}},
{id:'v47_animation_temporary_1',type:'animation',rarity:'temporary',origin:'standard',name:'Pulse Nova 1',desc:'Objet  de collection V4.8.',value:'v47_animation_temporary_1',icon:'💥',price:0,gachaOnly:true,boost:{type:'global',value:60,scope:'equipped'}},
{id:'v47_theme_legendary_1',type:'theme',rarity:'legendary',origin:'standard',name:'Citadelle 1',desc:'Objet  de collection V4.8.',value:'v47_theme_legendary_1',icon:'🏰',price:0,gachaOnly:true,boost:{type:'global',value:19,scope:'equipped'},palette:{bg:'#111827',surface:'#1f2937',accent:'#f97316',accent2:'#fde047'},motif:'embers'},
{id:'v47_theme_legendary_2',type:'theme',rarity:'legendary',origin:'standard',name:'Nexus 2',desc:'Objet  de collection V4.8.',value:'v47_theme_legendary_2',icon:'🧬',price:0,gachaOnly:true,boost:{type:'global',value:19,scope:'equipped'},palette:{bg:'#071827',surface:'#102a43',accent:'#22d3ee',accent2:'#a78bfa'},motif:'stars'},
{id:'v47_theme_legendary_3',type:'theme',rarity:'legendary',origin:'standard',name:'Temple Solaire 3',desc:'Objet  de collection V4.8.',value:'v47_theme_legendary_3',icon:'☀️',price:0,gachaOnly:true,boost:{type:'global',value:19,scope:'equipped'},palette:{bg:'#1f1025',surface:'#32184a',accent:'#ec4899',accent2:'#f59e0b'},motif:'petals'},
{id:'v47_theme_legendary_4',type:'theme',rarity:'legendary',origin:'standard',name:'Royaume Brumeux 4',desc:'Objet  de collection V4.8.',value:'v47_theme_legendary_4',icon:'🌫️',price:0,gachaOnly:true,boost:{type:'global',value:19,scope:'equipped'},palette:{bg:'#111827',surface:'#1f2937',accent:'#f97316',accent2:'#fde047'},motif:'embers'},
{id:'v47_theme_legendary_5',type:'theme',rarity:'legendary',origin:'standard',name:'Forge Stellaire 5',desc:'Objet  de collection V4.8.',value:'v47_theme_legendary_5',icon:'🔥',price:0,gachaOnly:true,boost:{type:'global',value:19,scope:'equipped'},palette:{bg:'#071827',surface:'#102a43',accent:'#22d3ee',accent2:'#a78bfa'},motif:'stars'},
{id:'v47_theme_legendary_6',type:'theme',rarity:'legendary',origin:'standard',name:'Océan Cosmique 6',desc:'Objet  de collection V4.8.',value:'v47_theme_legendary_6',icon:'🌌',price:0,gachaOnly:true,boost:{type:'global',value:19,scope:'equipped'},palette:{bg:'#1f1025',surface:'#32184a',accent:'#ec4899',accent2:'#f59e0b'},motif:'petals'},
{id:'v47_theme_legendary_7',type:'theme',rarity:'legendary',origin:'standard',name:'Archive Infinie 7',desc:'Objet  de collection V4.8.',value:'v47_theme_legendary_7',icon:'📚',price:0,gachaOnly:true,boost:{type:'global',value:19,scope:'equipped'},palette:{bg:'#111827',surface:'#1f2937',accent:'#f97316',accent2:'#fde047'},motif:'embers'},
{id:'v47_theme_mythical_1',type:'theme',rarity:'mythical',origin:'standard',name:'Citadelle 1',desc:'Objet  de collection V4.8.',value:'v47_theme_mythical_1',icon:'🏰',price:0,gachaOnly:true,boost:{type:'global',value:27,scope:'equipped'},palette:{bg:'#111827',surface:'#1f2937',accent:'#f97316',accent2:'#fde047'},motif:'embers'},
{id:'v47_theme_mythical_2',type:'theme',rarity:'mythical',origin:'standard',name:'Nexus 2',desc:'Objet  de collection V4.8.',value:'v47_theme_mythical_2',icon:'🧬',price:0,gachaOnly:true,boost:{type:'global',value:27,scope:'equipped'},palette:{bg:'#071827',surface:'#102a43',accent:'#22d3ee',accent2:'#a78bfa'},motif:'stars'},
{id:'v47_theme_mythical_3',type:'theme',rarity:'mythical',origin:'standard',name:'Temple Solaire 3',desc:'Objet  de collection V4.8.',value:'v47_theme_mythical_3',icon:'☀️',price:0,gachaOnly:true,boost:{type:'global',value:27,scope:'equipped'},palette:{bg:'#1f1025',surface:'#32184a',accent:'#ec4899',accent2:'#f59e0b'},motif:'petals'},
{id:'v47_theme_mythical_4',type:'theme',rarity:'mythical',origin:'standard',name:'Royaume Brumeux 4',desc:'Objet  de collection V4.8.',value:'v47_theme_mythical_4',icon:'🌫️',price:0,gachaOnly:true,boost:{type:'global',value:27,scope:'equipped'},palette:{bg:'#111827',surface:'#1f2937',accent:'#f97316',accent2:'#fde047'},motif:'embers'},
{id:'v47_theme_mythical_5',type:'theme',rarity:'mythical',origin:'standard',name:'Forge Stellaire 5',desc:'Objet  de collection V4.8.',value:'v47_theme_mythical_5',icon:'🔥',price:0,gachaOnly:true,boost:{type:'global',value:27,scope:'equipped'},palette:{bg:'#071827',surface:'#102a43',accent:'#22d3ee',accent2:'#a78bfa'},motif:'stars'},
{id:'v47_theme_mythical_6',type:'theme',rarity:'mythical',origin:'standard',name:'Océan Cosmique 6',desc:'Objet  de collection V4.8.',value:'v47_theme_mythical_6',icon:'🌌',price:0,gachaOnly:true,boost:{type:'global',value:27,scope:'equipped'},palette:{bg:'#1f1025',surface:'#32184a',accent:'#ec4899',accent2:'#f59e0b'},motif:'petals'},
{id:'v47_theme_secret_1',type:'theme',rarity:'secret',origin:'standard',name:'Citadelle 1',desc:'Objet  de collection V4.8.',value:'v47_theme_secret_1',icon:'🏰',price:0,gachaOnly:true,boost:{type:'global',value:34,scope:'equipped'},palette:{bg:'#111827',surface:'#1f2937',accent:'#f97316',accent2:'#fde047'},motif:'embers'},
{id:'v47_theme_secret_2',type:'theme',rarity:'secret',origin:'standard',name:'Nexus 2',desc:'Objet  de collection V4.8.',value:'v47_theme_secret_2',icon:'🧬',price:0,gachaOnly:true,boost:{type:'global',value:34,scope:'equipped'},palette:{bg:'#071827',surface:'#102a43',accent:'#22d3ee',accent2:'#a78bfa'},motif:'stars'},
{id:'v47_theme_secret_3',type:'theme',rarity:'secret',origin:'standard',name:'Temple Solaire 3',desc:'Objet  de collection V4.8.',value:'v47_theme_secret_3',icon:'☀️',price:0,gachaOnly:true,boost:{type:'global',value:34,scope:'equipped'},palette:{bg:'#1f1025',surface:'#32184a',accent:'#ec4899',accent2:'#f59e0b'},motif:'petals'},
{id:'v47_theme_secret_4',type:'theme',rarity:'secret',origin:'standard',name:'Royaume Brumeux 4',desc:'Objet  de collection V4.8.',value:'v47_theme_secret_4',icon:'🌫️',price:0,gachaOnly:true,boost:{type:'global',value:34,scope:'equipped'},palette:{bg:'#111827',surface:'#1f2937',accent:'#f97316',accent2:'#fde047'},motif:'embers'},
{id:'v47_theme_secret_5',type:'theme',rarity:'secret',origin:'standard',name:'Forge Stellaire 5',desc:'Objet  de collection V4.8.',value:'v47_theme_secret_5',icon:'🔥',price:0,gachaOnly:true,boost:{type:'global',value:34,scope:'equipped'},palette:{bg:'#071827',surface:'#102a43',accent:'#22d3ee',accent2:'#a78bfa'},motif:'stars'},
{id:'v47_theme_ancestral_1',type:'theme',rarity:'ancestral',origin:'standard',name:'Citadelle 1',desc:'Objet  de collection V4.8.',value:'v47_theme_ancestral_1',icon:'🏰',price:0,gachaOnly:true,boost:{type:'global',value:42,scope:'equipped'},palette:{bg:'#111827',surface:'#1f2937',accent:'#f97316',accent2:'#fde047'},motif:'embers'},
{id:'v47_theme_ancestral_2',type:'theme',rarity:'ancestral',origin:'standard',name:'Nexus 2',desc:'Objet  de collection V4.8.',value:'v47_theme_ancestral_2',icon:'🧬',price:0,gachaOnly:true,boost:{type:'global',value:42,scope:'equipped'},palette:{bg:'#071827',surface:'#102a43',accent:'#22d3ee',accent2:'#a78bfa'},motif:'stars'},
{id:'v47_theme_ancestral_3',type:'theme',rarity:'ancestral',origin:'standard',name:'Temple Solaire 3',desc:'Objet  de collection V4.8.',value:'v47_theme_ancestral_3',icon:'☀️',price:0,gachaOnly:true,boost:{type:'global',value:42,scope:'equipped'},palette:{bg:'#1f1025',surface:'#32184a',accent:'#ec4899',accent2:'#f59e0b'},motif:'petals'},
{id:'v47_theme_ancestral_4',type:'theme',rarity:'ancestral',origin:'standard',name:'Royaume Brumeux 4',desc:'Objet  de collection V4.8.',value:'v47_theme_ancestral_4',icon:'🌫️',price:0,gachaOnly:true,boost:{type:'global',value:42,scope:'equipped'},palette:{bg:'#111827',surface:'#1f2937',accent:'#f97316',accent2:'#fde047'},motif:'embers'},
{id:'v47_theme_transcendent_1',type:'theme',rarity:'transcendent',origin:'standard',name:'Citadelle 1',desc:'Objet  de collection V4.8.',value:'v47_theme_transcendent_1',icon:'🏰',price:0,gachaOnly:true,boost:{type:'global',value:49,scope:'equipped'},palette:{bg:'#111827',surface:'#1f2937',accent:'#f97316',accent2:'#fde047'},motif:'embers'},
{id:'v47_theme_transcendent_2',type:'theme',rarity:'transcendent',origin:'standard',name:'Nexus 2',desc:'Objet  de collection V4.8.',value:'v47_theme_transcendent_2',icon:'🧬',price:0,gachaOnly:true,boost:{type:'global',value:49,scope:'equipped'},palette:{bg:'#071827',surface:'#102a43',accent:'#22d3ee',accent2:'#a78bfa'},motif:'stars'},
{id:'v47_theme_transcendent_3',type:'theme',rarity:'transcendent',origin:'standard',name:'Temple Solaire 3',desc:'Objet  de collection V4.8.',value:'v47_theme_transcendent_3',icon:'☀️',price:0,gachaOnly:true,boost:{type:'global',value:49,scope:'equipped'},palette:{bg:'#1f1025',surface:'#32184a',accent:'#ec4899',accent2:'#f59e0b'},motif:'petals'},
{id:'v47_theme_celestial_1',type:'theme',rarity:'celestial',origin:'standard',name:'Citadelle 1',desc:'Objet  de collection V4.8.',value:'v47_theme_celestial_1',icon:'🏰',price:0,gachaOnly:true,boost:{type:'global',value:55,scope:'equipped'},palette:{bg:'#111827',surface:'#1f2937',accent:'#f97316',accent2:'#fde047'},motif:'embers'},
{id:'v47_theme_celestial_2',type:'theme',rarity:'celestial',origin:'standard',name:'Nexus 2',desc:'Objet  de collection V4.8.',value:'v47_theme_celestial_2',icon:'🧬',price:0,gachaOnly:true,boost:{type:'global',value:55,scope:'equipped'},palette:{bg:'#071827',surface:'#102a43',accent:'#22d3ee',accent2:'#a78bfa'},motif:'stars'},
{id:'v47_theme_temporary_1',type:'theme',rarity:'temporary',origin:'standard',name:'Citadelle 1',desc:'Objet  de collection V4.8.',value:'v47_theme_temporary_1',icon:'🏰',price:0,gachaOnly:true,boost:{type:'global',value:60,scope:'equipped'},palette:{bg:'#111827',surface:'#1f2937',accent:'#f97316',accent2:'#fde047'},motif:'embers'}
];
DEFAULT_COMPANIONS.push(
{id:'v47_companion_legendary_1',type:'companion',rarity:'legendary',origin:'standard',name:'Kitsune Legendary 1',desc:'Compagnon de collection V4.8.',value:'v47_companion_legendary_1',icon:'🦊',price:0,gachaOnly:true,phrase:'On avance ensemble.',boost:{type:'global',value:19,scope:'equipped'}},
{id:'v47_companion_legendary_2',type:'companion',rarity:'legendary',origin:'standard',name:'Dragonnet Legendary 2',desc:'Compagnon de collection V4.8.',value:'v47_companion_legendary_2',icon:'🐉',price:0,gachaOnly:true,phrase:'On avance ensemble.',boost:{type:'global',value:19,scope:'equipped'}},
{id:'v47_companion_legendary_3',type:'companion',rarity:'legendary',origin:'standard',name:'Corbeau Legendary 3',desc:'Compagnon de collection V4.8.',value:'v47_companion_legendary_3',icon:'🐦‍⬛',price:0,gachaOnly:true,phrase:'On avance ensemble.',boost:{type:'global',value:19,scope:'equipped'}},
{id:'v47_companion_legendary_4',type:'companion',rarity:'legendary',origin:'standard',name:'Lynx Legendary 4',desc:'Compagnon de collection V4.8.',value:'v47_companion_legendary_4',icon:'🐈',price:0,gachaOnly:true,phrase:'On avance ensemble.',boost:{type:'global',value:19,scope:'equipped'}},
{id:'v47_companion_legendary_5',type:'companion',rarity:'legendary',origin:'standard',name:'Phénix Legendary 5',desc:'Compagnon de collection V4.8.',value:'v47_companion_legendary_5',icon:'🔥',price:0,gachaOnly:true,phrase:'On avance ensemble.',boost:{type:'global',value:19,scope:'equipped'}},
{id:'v47_companion_legendary_6',type:'companion',rarity:'legendary',origin:'standard',name:'Golem Legendary 6',desc:'Compagnon de collection V4.8.',value:'v47_companion_legendary_6',icon:'🗿',price:0,gachaOnly:true,phrase:'On avance ensemble.',boost:{type:'global',value:19,scope:'equipped'}},
{id:'v47_companion_legendary_7',type:'companion',rarity:'legendary',origin:'standard',name:'Orbe Legendary 7',desc:'Compagnon de collection V4.8.',value:'v47_companion_legendary_7',icon:'🔮',price:0,gachaOnly:true,phrase:'On avance ensemble.',boost:{type:'global',value:19,scope:'equipped'}},
{id:'v47_companion_mythical_1',type:'companion',rarity:'mythical',origin:'standard',name:'Kitsune Mythical 1',desc:'Compagnon de collection V4.8.',value:'v47_companion_mythical_1',icon:'🦊',price:0,gachaOnly:true,phrase:'On avance ensemble.',boost:{type:'global',value:27,scope:'equipped'}},
{id:'v47_companion_mythical_2',type:'companion',rarity:'mythical',origin:'standard',name:'Dragonnet Mythical 2',desc:'Compagnon de collection V4.8.',value:'v47_companion_mythical_2',icon:'🐉',price:0,gachaOnly:true,phrase:'On avance ensemble.',boost:{type:'global',value:27,scope:'equipped'}},
{id:'v47_companion_mythical_3',type:'companion',rarity:'mythical',origin:'standard',name:'Corbeau Mythical 3',desc:'Compagnon de collection V4.8.',value:'v47_companion_mythical_3',icon:'🐦‍⬛',price:0,gachaOnly:true,phrase:'On avance ensemble.',boost:{type:'global',value:27,scope:'equipped'}},
{id:'v47_companion_mythical_4',type:'companion',rarity:'mythical',origin:'standard',name:'Lynx Mythical 4',desc:'Compagnon de collection V4.8.',value:'v47_companion_mythical_4',icon:'🐈',price:0,gachaOnly:true,phrase:'On avance ensemble.',boost:{type:'global',value:27,scope:'equipped'}},
{id:'v47_companion_mythical_5',type:'companion',rarity:'mythical',origin:'standard',name:'Phénix Mythical 5',desc:'Compagnon de collection V4.8.',value:'v47_companion_mythical_5',icon:'🔥',price:0,gachaOnly:true,phrase:'On avance ensemble.',boost:{type:'global',value:27,scope:'equipped'}},
{id:'v47_companion_mythical_6',type:'companion',rarity:'mythical',origin:'standard',name:'Golem Mythical 6',desc:'Compagnon de collection V4.8.',value:'v47_companion_mythical_6',icon:'🗿',price:0,gachaOnly:true,phrase:'On avance ensemble.',boost:{type:'global',value:27,scope:'equipped'}},
{id:'v47_companion_secret_1',type:'companion',rarity:'secret',origin:'standard',name:'Kitsune Secret 1',desc:'Compagnon de collection V4.8.',value:'v47_companion_secret_1',icon:'🦊',price:0,gachaOnly:true,phrase:'On avance ensemble.',boost:{type:'global',value:34,scope:'equipped'}},
{id:'v47_companion_secret_2',type:'companion',rarity:'secret',origin:'standard',name:'Dragonnet Secret 2',desc:'Compagnon de collection V4.8.',value:'v47_companion_secret_2',icon:'🐉',price:0,gachaOnly:true,phrase:'On avance ensemble.',boost:{type:'global',value:34,scope:'equipped'}},
{id:'v47_companion_secret_3',type:'companion',rarity:'secret',origin:'standard',name:'Corbeau Secret 3',desc:'Compagnon de collection V4.8.',value:'v47_companion_secret_3',icon:'🐦‍⬛',price:0,gachaOnly:true,phrase:'On avance ensemble.',boost:{type:'global',value:34,scope:'equipped'}},
{id:'v47_companion_secret_4',type:'companion',rarity:'secret',origin:'standard',name:'Lynx Secret 4',desc:'Compagnon de collection V4.8.',value:'v47_companion_secret_4',icon:'🐈',price:0,gachaOnly:true,phrase:'On avance ensemble.',boost:{type:'global',value:34,scope:'equipped'}},
{id:'v47_companion_secret_5',type:'companion',rarity:'secret',origin:'standard',name:'Phénix Secret 5',desc:'Compagnon de collection V4.8.',value:'v47_companion_secret_5',icon:'🔥',price:0,gachaOnly:true,phrase:'On avance ensemble.',boost:{type:'global',value:34,scope:'equipped'}},
{id:'v47_companion_ancestral_1',type:'companion',rarity:'ancestral',origin:'standard',name:'Kitsune Ancestral 1',desc:'Compagnon de collection V4.8.',value:'v47_companion_ancestral_1',icon:'🦊',price:0,gachaOnly:true,phrase:'On avance ensemble.',boost:{type:'global',value:42,scope:'equipped'}},
{id:'v47_companion_ancestral_2',type:'companion',rarity:'ancestral',origin:'standard',name:'Dragonnet Ancestral 2',desc:'Compagnon de collection V4.8.',value:'v47_companion_ancestral_2',icon:'🐉',price:0,gachaOnly:true,phrase:'On avance ensemble.',boost:{type:'global',value:42,scope:'equipped'}},
{id:'v47_companion_ancestral_3',type:'companion',rarity:'ancestral',origin:'standard',name:'Corbeau Ancestral 3',desc:'Compagnon de collection V4.8.',value:'v47_companion_ancestral_3',icon:'🐦‍⬛',price:0,gachaOnly:true,phrase:'On avance ensemble.',boost:{type:'global',value:42,scope:'equipped'}},
{id:'v47_companion_ancestral_4',type:'companion',rarity:'ancestral',origin:'standard',name:'Lynx Ancestral 4',desc:'Compagnon de collection V4.8.',value:'v47_companion_ancestral_4',icon:'🐈',price:0,gachaOnly:true,phrase:'On avance ensemble.',boost:{type:'global',value:42,scope:'equipped'}},
{id:'v47_companion_transcendent_1',type:'companion',rarity:'transcendent',origin:'standard',name:'Kitsune Transcendent 1',desc:'Compagnon de collection V4.8.',value:'v47_companion_transcendent_1',icon:'🦊',price:0,gachaOnly:true,phrase:'On avance ensemble.',boost:{type:'global',value:49,scope:'equipped'}},
{id:'v47_companion_transcendent_2',type:'companion',rarity:'transcendent',origin:'standard',name:'Dragonnet Transcendent 2',desc:'Compagnon de collection V4.8.',value:'v47_companion_transcendent_2',icon:'🐉',price:0,gachaOnly:true,phrase:'On avance ensemble.',boost:{type:'global',value:49,scope:'equipped'}},
{id:'v47_companion_transcendent_3',type:'companion',rarity:'transcendent',origin:'standard',name:'Corbeau Transcendent 3',desc:'Compagnon de collection V4.8.',value:'v47_companion_transcendent_3',icon:'🐦‍⬛',price:0,gachaOnly:true,phrase:'On avance ensemble.',boost:{type:'global',value:49,scope:'equipped'}},
{id:'v47_companion_celestial_1',type:'companion',rarity:'celestial',origin:'standard',name:'Kitsune Celestial 1',desc:'Compagnon de collection V4.8.',value:'v47_companion_celestial_1',icon:'🦊',price:0,gachaOnly:true,phrase:'On avance ensemble.',boost:{type:'global',value:55,scope:'equipped'}},
{id:'v47_companion_celestial_2',type:'companion',rarity:'celestial',origin:'standard',name:'Dragonnet Celestial 2',desc:'Compagnon de collection V4.8.',value:'v47_companion_celestial_2',icon:'🐉',price:0,gachaOnly:true,phrase:'On avance ensemble.',boost:{type:'global',value:55,scope:'equipped'}},
{id:'v47_companion_temporary_1',type:'companion',rarity:'temporary',origin:'standard',name:'Kitsune Temporary 1',desc:'Compagnon de collection V4.8.',value:'v47_companion_temporary_1',icon:'🦊',price:0,gachaOnly:true,phrase:'On avance ensemble.',boost:{type:'global',value:60,scope:'equipped'}}
);
DEFAULT_REWARD_CARDS.push(
{id:'v47_card_legendary_1',name:'Élan Legendary 1',rarity:'legendary',origin:'standard',category:'collection',description:'Carte de collection V4.8.',condition_hint:'Disponible via progression, prestige ou tirage.',boost_type:'global',boost_value:19,season:'permanent',icon:'🚀',active:true},
{id:'v47_card_legendary_2',name:'Focus Legendary 2',rarity:'legendary',origin:'standard',category:'collection',description:'Carte de collection V4.8.',condition_hint:'Disponible via progression, prestige ou tirage.',boost_type:'global',boost_value:19,season:'permanent',icon:'🎯',active:true},
{id:'v47_card_legendary_3',name:'Discipline Legendary 3',rarity:'legendary',origin:'standard',category:'collection',description:'Carte de collection V4.8.',condition_hint:'Disponible via progression, prestige ou tirage.',boost_type:'global',boost_value:19,season:'permanent',icon:'🧱',active:true},
{id:'v47_card_legendary_4',name:'Vision Legendary 4',rarity:'legendary',origin:'standard',category:'collection',description:'Carte de collection V4.8.',condition_hint:'Disponible via progression, prestige ou tirage.',boost_type:'global',boost_value:19,season:'permanent',icon:'👁️',active:true},
{id:'v47_card_legendary_5',name:'Combo Legendary 5',rarity:'legendary',origin:'standard',category:'collection',description:'Carte de collection V4.8.',condition_hint:'Disponible via progression, prestige ou tirage.',boost_type:'global',boost_value:19,season:'permanent',icon:'⚡',active:true},
{id:'v47_card_legendary_6',name:'Mémoire Legendary 6',rarity:'legendary',origin:'standard',category:'collection',description:'Carte de collection V4.8.',condition_hint:'Disponible via progression, prestige ou tirage.',boost_type:'global',boost_value:19,season:'permanent',icon:'🧠',active:true},
{id:'v47_card_legendary_7',name:'Chronos Legendary 7',rarity:'legendary',origin:'standard',category:'collection',description:'Carte de collection V4.8.',condition_hint:'Disponible via progression, prestige ou tirage.',boost_type:'global',boost_value:19,season:'permanent',icon:'⏳',active:true},
{id:'v47_card_mythical_1',name:'Élan Mythical 1',rarity:'mythical',origin:'standard',category:'collection',description:'Carte de collection V4.8.',condition_hint:'Disponible via progression, prestige ou tirage.',boost_type:'global',boost_value:27,season:'permanent',icon:'🚀',active:true},
{id:'v47_card_mythical_2',name:'Focus Mythical 2',rarity:'mythical',origin:'standard',category:'collection',description:'Carte de collection V4.8.',condition_hint:'Disponible via progression, prestige ou tirage.',boost_type:'global',boost_value:27,season:'permanent',icon:'🎯',active:true},
{id:'v47_card_mythical_3',name:'Discipline Mythical 3',rarity:'mythical',origin:'standard',category:'collection',description:'Carte de collection V4.8.',condition_hint:'Disponible via progression, prestige ou tirage.',boost_type:'global',boost_value:27,season:'permanent',icon:'🧱',active:true},
{id:'v47_card_mythical_4',name:'Vision Mythical 4',rarity:'mythical',origin:'standard',category:'collection',description:'Carte de collection V4.8.',condition_hint:'Disponible via progression, prestige ou tirage.',boost_type:'global',boost_value:27,season:'permanent',icon:'👁️',active:true},
{id:'v47_card_mythical_5',name:'Combo Mythical 5',rarity:'mythical',origin:'standard',category:'collection',description:'Carte de collection V4.8.',condition_hint:'Disponible via progression, prestige ou tirage.',boost_type:'global',boost_value:27,season:'permanent',icon:'⚡',active:true},
{id:'v47_card_mythical_6',name:'Mémoire Mythical 6',rarity:'mythical',origin:'standard',category:'collection',description:'Carte de collection V4.8.',condition_hint:'Disponible via progression, prestige ou tirage.',boost_type:'global',boost_value:27,season:'permanent',icon:'🧠',active:true},
{id:'v47_card_secret_1',name:'Élan Secret 1',rarity:'secret',origin:'standard',category:'collection',description:'Carte de collection V4.8.',condition_hint:'Disponible via progression, prestige ou tirage.',boost_type:'global',boost_value:34,season:'permanent',icon:'🚀',active:true},
{id:'v47_card_secret_2',name:'Focus Secret 2',rarity:'secret',origin:'standard',category:'collection',description:'Carte de collection V4.8.',condition_hint:'Disponible via progression, prestige ou tirage.',boost_type:'global',boost_value:34,season:'permanent',icon:'🎯',active:true},
{id:'v47_card_secret_3',name:'Discipline Secret 3',rarity:'secret',origin:'standard',category:'collection',description:'Carte de collection V4.8.',condition_hint:'Disponible via progression, prestige ou tirage.',boost_type:'global',boost_value:34,season:'permanent',icon:'🧱',active:true},
{id:'v47_card_secret_4',name:'Vision Secret 4',rarity:'secret',origin:'standard',category:'collection',description:'Carte de collection V4.8.',condition_hint:'Disponible via progression, prestige ou tirage.',boost_type:'global',boost_value:34,season:'permanent',icon:'👁️',active:true},
{id:'v47_card_secret_5',name:'Combo Secret 5',rarity:'secret',origin:'standard',category:'collection',description:'Carte de collection V4.8.',condition_hint:'Disponible via progression, prestige ou tirage.',boost_type:'global',boost_value:34,season:'permanent',icon:'⚡',active:true},
{id:'v47_card_ancestral_1',name:'Élan Ancestral 1',rarity:'ancestral',origin:'standard',category:'collection',description:'Carte de collection V4.8.',condition_hint:'Disponible via progression, prestige ou tirage.',boost_type:'global',boost_value:42,season:'permanent',icon:'🚀',active:true},
{id:'v47_card_ancestral_2',name:'Focus Ancestral 2',rarity:'ancestral',origin:'standard',category:'collection',description:'Carte de collection V4.8.',condition_hint:'Disponible via progression, prestige ou tirage.',boost_type:'global',boost_value:42,season:'permanent',icon:'🎯',active:true},
{id:'v47_card_ancestral_3',name:'Discipline Ancestral 3',rarity:'ancestral',origin:'standard',category:'collection',description:'Carte de collection V4.8.',condition_hint:'Disponible via progression, prestige ou tirage.',boost_type:'global',boost_value:42,season:'permanent',icon:'🧱',active:true},
{id:'v47_card_ancestral_4',name:'Vision Ancestral 4',rarity:'ancestral',origin:'standard',category:'collection',description:'Carte de collection V4.8.',condition_hint:'Disponible via progression, prestige ou tirage.',boost_type:'global',boost_value:42,season:'permanent',icon:'👁️',active:true},
{id:'v47_card_transcendent_1',name:'Élan Transcendent 1',rarity:'transcendent',origin:'standard',category:'collection',description:'Carte de collection V4.8.',condition_hint:'Disponible via progression, prestige ou tirage.',boost_type:'global',boost_value:49,season:'permanent',icon:'🚀',active:true},
{id:'v47_card_transcendent_2',name:'Focus Transcendent 2',rarity:'transcendent',origin:'standard',category:'collection',description:'Carte de collection V4.8.',condition_hint:'Disponible via progression, prestige ou tirage.',boost_type:'global',boost_value:49,season:'permanent',icon:'🎯',active:true},
{id:'v47_card_transcendent_3',name:'Discipline Transcendent 3',rarity:'transcendent',origin:'standard',category:'collection',description:'Carte de collection V4.8.',condition_hint:'Disponible via progression, prestige ou tirage.',boost_type:'global',boost_value:49,season:'permanent',icon:'🧱',active:true},
{id:'v47_card_celestial_1',name:'Élan Celestial 1',rarity:'celestial',origin:'standard',category:'collection',description:'Carte de collection V4.8.',condition_hint:'Disponible via progression, prestige ou tirage.',boost_type:'global',boost_value:55,season:'permanent',icon:'🚀',active:true},
{id:'v47_card_celestial_2',name:'Focus Celestial 2',rarity:'celestial',origin:'standard',category:'collection',description:'Carte de collection V4.8.',condition_hint:'Disponible via progression, prestige ou tirage.',boost_type:'global',boost_value:55,season:'permanent',icon:'🎯',active:true},
{id:'v47_card_temporary_1',name:'Élan Temporary 1',rarity:'temporary',origin:'standard',category:'collection',description:'Carte de collection V4.8.',condition_hint:'Disponible via progression, prestige ou tirage.',boost_type:'global',boost_value:60,season:'permanent',icon:'🚀',active:true}
);

const V47_ADMIN_IDENTITIES = {
  admin_theme_1:{name:'Kagutsuchi · Flamme du Créateur',desc:'Thème Administrateur inspiré des animés : braises, feu maîtrisé et énergie rouge-or.',icon:'🔥',value:'admin_anime_fire',boost:{type:'global',value:58,scope:'equipped'},palette:{bg:'#120608',surface:'#2a0d12',accent:'#ef4444',accent2:'#f59e0b'},motif:'embers'},
  admin_theme_2:{name:'Nexus Zéro',desc:'Interface noire et cyan, réservée au noyau de contrôle Optimize.',icon:'🧬',value:'admin_nexus_zero',boost:{type:'global',value:64,scope:'equipped'},palette:{bg:'#010409',surface:'#07131f',accent:'#22d3ee',accent2:'#8b5cf6'},motif:'code'},
  admin_theme_3:{name:'Sceau du Fondateur',desc:'Univers noir, or et violet avec symboles discrets de création.',icon:'👁️',value:'admin_founder_eye',boost:{type:'global',value:70,scope:'equipped'},palette:{bg:'#08060f',surface:'#171126',accent:'#facc15',accent2:'#a855f7'},motif:'admin'},
  admin_title_1:{name:'Gardien du Code Source',desc:'Titre réservé à celui qui protège le cœur d’Optimize.',icon:'🧩',boost:{type:'global',value:52,scope:'equipped'}},
  admin_title_2:{name:'Architecte du Nexus',desc:'Titre du bâtisseur des systèmes et des univers.',icon:'🏗️',boost:{type:'global',value:61,scope:'equipped'}},
  admin_title_3:{name:'Fondateur Originel',desc:'Titre ultime du créateur de la première sauvegarde.',icon:'♾️',boost:{type:'global',value:68,scope:'equipped'}},
  admin_animation_1:{name:'Souffle de Kagutsuchi',desc:'Anneaux de feu contrôlés et étincelles brèves.',icon:'🔥',value:'admin_fire_pulse',boost:{type:'global',value:54,scope:'equipped'}},
  admin_animation_2:{name:'Override Nexus',desc:'Impulsion cyan en grille numérique.',icon:'🧬',value:'admin_nexus_pulse',boost:{type:'global',value:62,scope:'equipped'}},
  admin_animation_3:{name:'Signature du Fondateur',desc:'Halo or-violet exclusif au rôle Administrateur.',icon:'✍️',value:'admin_founder_signature',boost:{type:'global',value:69,scope:'equipped'}},
  admin_companion_1:{name:'Hikari, Renard de Braise',desc:'Compagnon anime de feu, rapide et loyal.',icon:'🦊',phrase:'La flamme reste sous contrôle.',boost:{type:'global',value:50,scope:'equipped'}},
  admin_companion_2:{name:'NØVA, Sentinelle du Nexus',desc:'Drone vivant chargé de surveiller les systèmes.',icon:'🛰️',phrase:'Tous les systèmes sont stables.',boost:{type:'global',value:60,scope:'equipped'}},
  admin_companion_3:{name:'Astra, Dragon du Fondateur',desc:'Dragon cosmique réservé à la sauvegarde Administrateur.',icon:'🐉',phrase:'Le prochain niveau est déjà en vue.',boost:{type:'global',value:68,scope:'equipped'}}
};
for (const reward of REWARD_CATALOG) if (V47_ADMIN_IDENTITIES[reward.id]) Object.assign(reward,V47_ADMIN_IDENTITIES[reward.id]);
for (const companion of DEFAULT_COMPANIONS) if (V47_ADMIN_IDENTITIES[companion.id]) Object.assign(companion,V47_ADMIN_IDENTITIES[companion.id]);
REWARD_CATALOG.push(...V47_PYRAMID_REWARDS.filter(r=>r.type!=='companion'));

for (const reward of REWARD_CATALOG.filter(r=>r.type==='companion' && r.adminOnly)) {
  if (!DEFAULT_COMPANIONS.some(c=>c.id===reward.id)) DEFAULT_COMPANIONS.push({...reward});
}


function rewardOriginLabel(reward) {
  return ({standard:'Standard',monthly:'Événement mensuel',seasonal:'Saisonnier',event:'Événement',prestige:'Prestige',secret:'Secret',admin:'Administrateur'}[reward?.origin] || 'Standard');
}
function monthlyRewardAvailable(reward, date=new Date()) {
  return reward?.origin === 'monthly' && Number(reward.eventYear) === date.getFullYear() && Number(reward.eventMonth) === date.getMonth()+1;
}
function isRewardAvailableNow(reward, date=new Date()) {
  if (reward?.adminOnly) return false;
  if (reward?.origin === 'monthly') return monthlyRewardAvailable(reward,date);
  if (reward?.seasonal) return isSeasonalRewardAvailable(reward,date);
  return true;
}
function currentMonthlyEvent(date=new Date()) {
  const reward=MONTHLY_EVENT_REWARDS.find(r=>monthlyRewardAvailable(r,date));
  return {year:date.getFullYear(),month:date.getMonth()+1,name:new Intl.DateTimeFormat('fr-FR',{month:'long',year:'numeric'}).format(date),reward};
}
async function sha256Text(value) {
  const bytes=new TextEncoder().encode(value);
  const digest=await crypto.subtle.digest('SHA-256',bytes);
  return [...new Uint8Array(digest)].map(b=>b.toString(16).padStart(2,'0')).join('');
}
function rewardCatalog() {
  const dynamicCompanions = Array.isArray(app?.companionCatalog) && app.companionCatalog.length ? app.companionCatalog : DEFAULT_COMPANIONS;
  const nonCompanionRewards = REWARD_CATALOG.filter(r => r.type !== 'companion');
  return [...nonCompanionRewards, ...dynamicCompanions];
}
function rewardById(id) { return rewardCatalog().find(r => r.id === id); }
function rarityBadge(rarity) { const r = RARITY[rarity] || RARITY.common; return `<span class="badge rarity ${r.className}">${r.label}</span>`; }
function typeLabel(type) { return ({ theme:'Thème', title:'Titre', title_slot:'Amélioration de titre', animation:'Animation', companion:'Compagnon', card:'Carte' }[type] || type); }
function rewardIcon(reward) { return reward?.icon || ({theme:'🎨', title:'🏷️', title_slot:'👑', animation:'✨', companion:'🤖'}[reward?.type] || '🎁'); }
function rewardDisplayNameByValue(type, value) { return rewardCatalog().find(r => r.type === type && r.value === value)?.name || value || '—'; }
function activeSeasonId() {
  const month = new Date().getMonth() + 1;
  if ([12,1].includes(month)) return 'winter_rewards';
  if ([2,3].includes(month)) return 'focus_mode';
  if ([4,5].includes(month)) return 'spring_upgrade';
  if ([6,7,8].includes(month)) return 'creative_summer';
  if ([9].includes(month)) return 'new_game_plus';
  if ([10].includes(month)) return 'build_season';
  return 'deep_work';
}
function seasonDefinition(id = activeSeasonId()) {
  const defs = {
    winter_rewards:{ name:'Winter Rewards', desc:'Bilan, calme, récompenses et préparation du prochain cycle.', target:520, months:'Décembre / Janvier' },
    focus_mode:{ name:'Focus Mode', desc:'Discipline, concentration et remise en ordre.', target:520, months:'Février / Mars' },
    spring_upgrade:{ name:'Spring Upgrade', desc:'Progression, créativité et redémarrage propre.', target:560, months:'Avril / Mai' },
    creative_summer:{ name:'Creative Summer', desc:'Liberté, projets perso, création, code et détente productive.', target:600, months:'Juin / Juillet / Août' },
    new_game_plus:{ name:'New Game+', desc:'Nouveau départ, nouvelles habitudes, nouvelle organisation.', target:540, months:'Septembre' },
    build_season:{ name:'Build Season', desc:'Construction solide, projets propres, régularité.', target:540, months:'Octobre' },
    deep_work:{ name:'Deep Work', desc:'Travail profond, progression silencieuse, amélioration.', target:540, months:'Novembre' }
  };
  return { id, ...(defs[id] || defs.focus_mode) };
}
function currentSeason(stats = {}) {
  const def = seasonDefinition();
  const points = (stats.objectivesDone || 0) * 8 + (stats.homeworkDone || 0) * 5 + (stats.completedTasks || 0) * 2 + (stats.sites || 0) * 4 + (stats.creativeDone || 0) * 10;
  return { id:def.id, name:def.name, desc:def.desc, months:def.months, points, target:def.target, level:stats.level || 1, percent:Math.max(0, Math.min(100, points/def.target*100)) };
}
function defaultGameState() {
  return {
    tickets: 0,
    unlocked_rewards: [...STARTER_REWARD_IDS],
    unlocked_cards: [],
    equipped_theme: 'classic',
    equipped_title: 'Apprenti Organisé',
    equipped_title_2: '',
    equipped_animation: 'classic',
    equipped_cards: [],
    equipped_companions: ['pet_robot'],
    active_legendary_boosts: {},
    claimed_level: 1,
    claimed_daily_date: '',
    claimed_daily_ids: [],
    mission_date: '',
    mission_claimed: false,
    used_secret_codes: [],
    notifications: [],
    role: 'user', roleUnlockedAt:'', prestige:0, prestigeHistory:[], monthlyClaims:[], unlockedAt:{},
    avatar:'⚡', featured_badges:[], audio_settings:{enabled:false,effects:true,music:false,effectsVolume:0.55,musicVolume:0.22}
  };
}
function asArray(v) { return Array.isArray(v) ? v : []; }
function normalizeGameState(row = {}) {
  const base = defaultGameState();
  const unlocked = new Set([...(base.unlocked_rewards || []), ...asArray(row.unlocked_rewards || row.inventory)]);
  return {
    ...base,
    ...row,
    unlocked_rewards:[...unlocked],
    unlocked_cards: asArray(row.unlocked_cards),
    equipped_cards: asArray(row.equipped_cards).slice(0, CARD_SLOT_LIMIT),
    equipped_companions: asArray(row.equipped_companions).length ? asArray(row.equipped_companions) : ['pet_robot'],
    active_legendary_boosts: row.active_legendary_boosts && typeof row.active_legendary_boosts === 'object' ? row.active_legendary_boosts : {},
    used_secret_codes: asArray(row.used_secret_codes),
    notifications:Array.isArray(row.notifications) ? row.notifications : [],
    avatar: typeof row.avatar === 'string' ? row.avatar : base.avatar,
    featured_badges: asArray(row.featured_badges).slice(0,4),
    audio_settings:{...base.audio_settings,...(row.audio_settings && typeof row.audio_settings === 'object' ? row.audio_settings : {})}
  };
}
function companionSlotLimit(state) {
  const unlocked = new Set(state.unlocked_rewards || []);
  const thirdSlotReward = rewardCatalog().some(reward => reward.type === 'companion' && reward.unlocks === 'third_companion_slot' && unlocked.has(reward.id));
  return thirdSlotReward ? 3 : COMPANION_SLOT_BASE;
}
async function ensureGameState() {
  let rows = [];
  try { rows = await app.load('game_state'); } catch { rows = []; }
  let state = normalizeGameState(rows[0] || {});
  if (!rows[0]) state = await app.create('game_state', state);
  state = normalizeGameState(state);
  try { await loadCompanions(); } catch {}
  try { if (state.role === 'admin') state = await syncAdminUnlocks(state); } catch {}
  try {
    await autoUnlockCards(state);
    const stats = await getGameStats();
    if ((stats.level || 1) > (state.claimed_level || 1)) {
      const diff = (stats.level || 1) - (state.claimed_level || 1);
      const bonus = diff * 3;
      state.tickets = Number(state.tickets || 0) + bonus;
      state.claimed_level = stats.level;
      state = await saveGameState(state, `Niveau ${stats.level} atteint : +${bonus} ticket(s).`);
    }
  } catch { /* bonus facultatif */ }
  applyTheme(state.equipped_theme || 'classic');
  applyAnimation(state.equipped_animation || 'classic');
  OptimizeAudio.configure(state.audio_settings || defaultGameState().audio_settings, state.equipped_theme || 'classic');
  return state;
}
async function saveGameState(state, notification) {
  const clean = normalizeGameState(state);
  if (notification) clean.notifications = [{ id:uid(), text:notification, date:new Date().toISOString(), read:false }, ...(clean.notifications || [])].slice(0,80);
  const rows = await app.load('game_state').catch(() => []);
  const payload = {
    tickets: Number(clean.tickets || 0),
    unlocked_rewards: clean.unlocked_rewards || [],
    unlocked_cards: clean.unlocked_cards || [],
    equipped_theme: clean.equipped_theme || 'classic',
    equipped_title: clean.equipped_title || 'Apprenti Organisé',
    equipped_title_2: clean.equipped_title_2 || '',
    equipped_animation: clean.equipped_animation || 'classic',
    equipped_cards: (clean.equipped_cards || []).slice(0, CARD_SLOT_LIMIT),
    equipped_companions: (clean.equipped_companions || []).slice(0, companionSlotLimit(clean)),
    active_legendary_boosts: clean.active_legendary_boosts || {},
    claimed_level: Number(clean.claimed_level || 1),
    claimed_daily_date: clean.claimed_daily_date || '',
    claimed_daily_ids: clean.claimed_daily_ids || [],
    mission_date: clean.mission_date || '',
    mission_claimed: Boolean(clean.mission_claimed),
    used_secret_codes: clean.used_secret_codes || [],
    notifications: clean.notifications || [],
    role: clean.role || 'user',
    roleUnlockedAt: clean.roleUnlockedAt || '',
    prestige: Number(clean.prestige || 0),
    prestigeHistory: clean.prestigeHistory || [],
    monthlyClaims: clean.monthlyClaims || [],
    unlockedAt: clean.unlockedAt || {},
    avatar: clean.avatar || '⚡',
    featured_badges: (clean.featured_badges || []).slice(0,4),
    audio_settings: clean.audio_settings || defaultGameState().audio_settings
  };
  if (rows[0]) return normalizeGameState(await app.update('game_state', rows[0].id, payload));
  return normalizeGameState(await app.create('game_state', payload));
}
async function addNotification(text) { const state = await ensureGameState(); await saveGameState(state, text); await app.updateHud(); }
function updateSeasonalScrollDecoration() {
  if (document.body.dataset.theme !== 'summer') return;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const progress = Math.max(0, Math.min(1, window.scrollY / maxScroll));
  document.body.style.setProperty('--sand-height', `${58 + Math.round(progress * 105)}px`);
}
function applyTheme(theme='classic') {
  const reward = rewardCatalog().find(r => r.type === 'theme' && r.value === theme) || rewardCatalog().find(r => r.type === 'theme' && r.value === 'classic');
  document.body.dataset.theme = reward?.value || 'classic';
  document.body.dataset.motif = reward?.motif || 'default';
  const palette = reward?.palette;
  const root = document.documentElement;
  ['--theme-bg','--theme-surface','--theme-accent','--theme-accent-2'].forEach(k=>root.style.removeProperty(k));
  if (palette) {
    root.style.setProperty('--theme-bg', palette.bg);
    root.style.setProperty('--theme-surface', palette.surface || '#ffffff14');
    root.style.setProperty('--theme-accent', palette.accent);
    root.style.setProperty('--theme-accent-2', palette.accent2 || palette.accent);
  }
  updateSeasonalScrollDecoration();
  if (typeof OptimizeAudio !== 'undefined') OptimizeAudio.startMusic(reward?.value || 'classic');
}
function applyAnimation(animation='classic') {
  const known = new Set(rewardCatalog().filter(r => r.type === 'animation').map(r => r.value));
  document.body.dataset.animation = known.has(animation) ? animation : 'classic';
}
function animationDescriptor(animation='classic') {
  const reward = rewardCatalog().find(r => r.type === 'animation' && r.value === animation);
  const rarity = reward?.rarity || 'common';
  const exact = String(animation || 'classic');
  const specials = {
    splash:{shape:'wave',symbol:'≈',palette:['#38bdf8','#67e8f9','#e0f2fe']},
    wave:{shape:'wave',symbol:'≈',palette:['#0ea5e9','#22d3ee','#bae6fd']},
    glitch:{shape:'glitch',symbol:'▥',palette:['#00e5ff','#ff2d95','#fde047']},
    pixel:{shape:'pixel',symbol:'▪',palette:['#a855f7','#22d3ee','#f472b6']},
    stars:{shape:'stars',symbol:'✦',palette:['#fbbf24','#fde68a','#fff']},
    celestial:{shape:'cosmic',symbol:'✧',palette:['#c4b5fd','#67e8f9','#fef3c7']},
    snow:{shape:'snow',symbol:'❄',palette:['#e0f2fe','#fff','#93c5fd']},
    petals:{shape:'petals',symbol:'✿',palette:['#f9a8d4','#fbcfe8','#fff']},
    leaves:{shape:'leaves',symbol:'◆',palette:['#f59e0b','#b45309','#fcd34d']},
    portal:{shape:'portal',symbol:'○',palette:['#8b5cf6','#22d3ee','#f472b6']},
    matrix:{shape:'matrix',symbol:'01',palette:['#22c55e','#86efac','#052e16']},
    scanline:{shape:'holo',symbol:'◉',palette:['#22d3ee','#a5f3fc','#818cf8']},
    holo:{shape:'holo',symbol:'◉',palette:['#22d3ee','#c4b5fd','#fff']},
    thunder:{shape:'thunder',symbol:'⚡',palette:['#fde047','#fff','#60a5fa']},
    mission:{shape:'mission',symbol:'✓',palette:['#22c55e','#bbf7d0','#fff']},
    admin_fire_pulse:{shape:'admin-fire',symbol:'火',palette:['#ef4444','#f59e0b','#fde68a']},
    admin_nexus_pulse:{shape:'admin-nexus',symbol:'◇',palette:['#22d3ee','#8b5cf6','#fff']},
    admin_founder_signature:{shape:'admin-founder',symbol:'∞',palette:['#facc15','#a855f7','#fff']},
    v46_animation_1:{shape:'triple-wave',symbol:'≈',palette:['#38bdf8','#a5f3fc','#fff']},
    v46_animation_2:{shape:'prism',symbol:'◇',palette:['#f472b6','#22d3ee','#fde047']},
    v46_animation_3:{shape:'ancestral-glitch',symbol:'ᚱ',palette:['#a855f7','#22d3ee','#fb7185']},
    v46_animation_4:{shape:'ancestral-portal',symbol:'◌',palette:['#7c3aed','#f59e0b','#22d3ee']},
    v46_animation_5:{shape:'ascension',symbol:'✧',palette:['#fff','#fef3c7','#c4b5fd']},
    v46_animation_6:{shape:'transcendent',symbol:'✦',palette:['#67e8f9','#c4b5fd','#fff']},
    v46_animation_7:{shape:'admin-nexus',symbol:'⌬',palette:['#22d3ee','#f472b6','#fff']}
  };
  const base = specials[exact] || {shape:['common','uncommon'].includes(rarity)?'soft':rarity, symbol:'✦', palette:['var(--theme-accent)','#fff','var(--theme-accent-2)']};
  return {...base, rarity, exact, intensity:Math.max(1,RARITY_ORDER.indexOf(rarity)+1)};
}
function animationGroup(animation='classic') { return animationDescriptor(animation).shape; }
function animatePageTransition(container, animation='classic') {
  if (!container || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  const d=animationDescriptor(animation);
  container.className = container.className.replace(/\bpage-transition-[\w-]+\b/g,'').trim();
  void container.offsetWidth;
  container.classList.add('page-transition-v48');
  container.style.setProperty('--transition-accent',d.palette[0]);
  container.style.setProperty('--transition-accent-2',d.palette[1]);
  container.style.setProperty('--transition-power',String(Math.min(1.8,.75+d.intensity*.08)));
  setTimeout(()=>container.classList.remove('page-transition-v48'), Math.min(820,420+d.intensity*32));
}

/* V6 Jour 1 — Audio V2 : moteur musical local, harmonique et fluide */
const OptimizeAudio = (() => {
  let ctx=null, master=null, musicGain=null, fxGain=null;
  let musicTimer=null, musicTheme='', musicFamily='focus', step=0, generation=0;
  let activeVoices=[];
  let settings={enabled:false,effects:true,music:false,effectsVolume:.55,musicVolume:.22};

  const clamp=(v,min=0,max=1)=>Math.max(min,Math.min(max,Number(v)||0));
  const ensure=async()=>{
    if(!ctx){
      const C=window.AudioContext||window.webkitAudioContext;
      if(!C)return null;
      ctx=new C();
      master=ctx.createGain(); fxGain=ctx.createGain(); musicGain=ctx.createGain();
      const compressor=ctx.createDynamicsCompressor();
      compressor.threshold.value=-24; compressor.knee.value=24; compressor.ratio.value=3;
      compressor.attack.value=.012; compressor.release.value=.35;
      fxGain.connect(master); musicGain.connect(master); master.connect(compressor); compressor.connect(ctx.destination);
    }
    if(ctx.state==='suspended'){try{await ctx.resume();}catch{}}
    return ctx;
  };

  const registerVoice=(node,gain)=>{activeVoices.push({node,gain});node.addEventListener?.('ended',()=>{activeVoices=activeVoices.filter(v=>v.node!==node);});};
  const tone=async(freq,duration=.12,type='sine',volume=.08,delay=0,destination=null,attack=.012,release=.18,detune=0,filter=0)=>{
    const c=await ensure(); if(!c)return;
    const dest=destination||fxGain, o=c.createOscillator(), g=c.createGain(), now=c.currentTime+delay;
    let last=o;
    o.type=type; o.frequency.setValueAtTime(freq,now); o.detune.value=detune;
    if(filter){const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=filter;o.connect(f);last=f;}
    g.gain.setValueAtTime(.0001,now);
    g.gain.exponentialRampToValueAtTime(Math.max(.0002,volume),now+attack);
    g.gain.setValueAtTime(Math.max(.0002,volume*.82),Math.max(now+attack,now+duration-release));
    g.gain.exponentialRampToValueAtTime(.0001,now+duration);
    last.connect(g); g.connect(dest); o.start(now); o.stop(now+duration+.05); registerVoice(o,g); return {o,g};
  };
  const noise=async(duration=.1,volume=.035,delay=0,filter=900,destination=null)=>{
    const c=await ensure(); if(!c)return;
    const len=Math.max(1,Math.floor(c.sampleRate*duration)), b=c.createBuffer(1,len,c.sampleRate), d=b.getChannelData(0);
    for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len);
    const src=c.createBufferSource(), f=c.createBiquadFilter(), g=c.createGain(), now=c.currentTime+delay;
    src.buffer=b; f.type='lowpass'; f.frequency.value=filter; g.gain.setValueAtTime(.0001,now);g.gain.linearRampToValueAtTime(volume,now+.04);g.gain.exponentialRampToValueAtTime(.0001,now+duration);
    src.connect(f); f.connect(g); g.connect(destination||fxGain); src.start(now);src.stop(now+duration+.04);registerVoice(src,g);
  };

  const rarityPower=r=>Math.max(1,RARITY_ORDER.indexOf(r)+1);
  const playClick=async(animation)=>{
    if(!settings.enabled||!settings.effects)return;
    await ensure(); fxGain.gain.value=clamp(settings.effectsVolume);
    const d=animationDescriptor(animation),p=rarityPower(d.rarity),base=180+p*32;
    if(d.exact==='admin_fire_pulse'){noise(.22,.09,0,1200);tone(110,.3,'sawtooth',.10);tone(330,.19,'triangle',.08,.05);tone(660,.11,'sine',.06,.1);return;}
    if(d.exact==='admin_nexus_pulse'){[220,440,880,660].forEach((f,i)=>tone(f,.09,'square',.055,i*.035));noise(.08,.04,.02,3800);return;}
    if(d.exact==='admin_founder_signature'){[196,293.66,440,659.25].forEach((f,i)=>tone(f,.42-i*.045,'sine',.07,i*.045));tone(98,.5,'triangle',.06);return;}
    const shape=d.shape;
    if(['wave','triple-wave'].includes(shape)){tone(base,.18,'sine',.055);tone(base*1.5,.22,'sine',.035,.045);noise(.12,.025,0,1500);}
    else if(['glitch','ancestral-glitch','matrix','pixel'].includes(shape)){[base*2,base*.75,base*2.7].forEach((f,i)=>tone(f,.055,'square',.04+p*.002,i*.025));}
    else if(['stars','celestial','cosmic','ascension','transcendent'].includes(shape)){[base,base*1.25,base*1.5].forEach((f,i)=>tone(f,.25,'sine',.035+p*.002,i*.035));}
    else if(shape==='thunder'){noise(.13,.07,0,2200);tone(85,.24,'sawtooth',.065);}
    else if(['petals','leaves','snow'].includes(shape)){tone(base*1.6,.14,'sine',.035);tone(base*2.1,.12,'triangle',.025,.04);}
    else if(['portal','ancestral-portal','prism','holo'].includes(shape)){tone(base,.3,'sine',.045);tone(base*2,.22,'triangle',.035,.03);}
    else {tone(base,.07+p*.007,p>5?'triangle':'sine',.025+p*.003);if(p>4)tone(base*1.5,.1,'sine',.025,.025);}
  };

  const themeFamily=(theme)=>{
    const r=rewardCatalog().find(x=>x.type==='theme'&&x.value===theme)||{};
    const text=`${r.name||''} ${r.motif||''} ${r.value||''}`.toLowerCase();
    if(/fire|flamme|volcan|ember|kagutsu/.test(text))return'fire';
    if(/ocean|mer|aqua|wave|coral|summer/.test(text))return'ocean';
    if(/space|cosm|star|lune|celest|astr/.test(text))return'space';
    if(/cyber|matrix|nexus|neon|code|futur/.test(text))return'cyber';
    if(/snow|winter|glace|arctic|noël/.test(text))return'winter';
    if(/forest|nature|bamboo|sakura|leaf|jardin/.test(text))return'nature';
    if(/anime|samurai|japon|ninja/.test(text))return'anime';
    if(/magic|mage|dragon|myst|portal/.test(text))return'magic';
    if(/dark|noir|night|abyss|halloween/.test(text))return'dark';
    return'focus';
  };

  // Une famille = harmonie + rythme + timbre. Les accords évitent l'effet « une note, une note » de la V1.
  const families={
    focus:{root:130.81,bpm:72,wave:'sine',prog:[[0,3,7],[5,8,12],[3,7,10],[7,10,14]],mel:[7,10,12,10,7,5,3,7],pad:.018,bass:.024,pulse:.012},
    ocean:{root:110,bpm:62,wave:'sine',prog:[[0,5,9],[5,9,12],[2,7,10],[7,12,14]],mel:[12,9,7,5,9,12,14,9],pad:.022,bass:.022,pulse:.008},
    fire:{root:82.41,bpm:82,wave:'triangle',prog:[[0,3,7],[7,10,14],[5,8,12],[3,7,10]],mel:[7,10,12,15,12,10,7,3],pad:.015,bass:.03,pulse:.018},
    space:{root:98,bpm:56,wave:'sine',prog:[[0,7,11],[5,9,14],[3,7,12],[7,11,16]],mel:[14,19,16,12,14,11,7,12],pad:.024,bass:.018,pulse:.006},
    cyber:{root:110,bpm:92,wave:'triangle',prog:[[0,3,10],[5,8,12],[3,7,10],[7,10,15]],mel:[12,10,15,7,10,3,12,15],pad:.012,bass:.026,pulse:.02},
    winter:{root:130.81,bpm:60,wave:'sine',prog:[[0,7,12],[5,9,14],[3,7,12],[7,12,16]],mel:[19,16,14,12,14,9,7,12],pad:.021,bass:.018,pulse:.006},
    nature:{root:110,bpm:68,wave:'triangle',prog:[[0,4,7],[5,9,12],[2,7,11],[7,11,14]],mel:[7,9,11,14,11,9,7,4],pad:.018,bass:.022,pulse:.009},
    anime:{root:146.83,bpm:88,wave:'triangle',prog:[[0,4,7],[5,9,12],[9,12,16],[7,11,14]],mel:[12,11,7,9,16,14,11,7],pad:.014,bass:.026,pulse:.018},
    magic:{root:123.47,bpm:70,wave:'sine',prog:[[0,3,7],[5,8,12],[8,12,15],[7,10,14]],mel:[12,15,19,15,12,10,7,15],pad:.022,bass:.019,pulse:.008},
    dark:{root:73.42,bpm:58,wave:'sine',prog:[[0,3,7],[1,5,8],[5,8,12],[3,6,10]],mel:[7,6,3,1,6,8,7,3],pad:.019,bass:.027,pulse:.006}
  };
  const hz=(root,semitones)=>root*Math.pow(2,semitones/12);
  const beatMs=cfg=>60000/cfg.bpm;

  const fadeVoices=(fade=.5)=>{
    if(!ctx)return;
    const now=ctx.currentTime;
    activeVoices.forEach(v=>{try{v.gain?.gain?.cancelScheduledValues(now);v.gain?.gain?.setTargetAtTime(.0001,now,Math.max(.03,fade/4));v.node?.stop?.(now+fade+.12);}catch{}});
    activeVoices=[];
  };
  const effectiveMusicVolume=(v)=>clamp(Number(v||0)*2.5,0,1);
  const clearMusic=(fade=.5)=>{generation++;if(musicTimer){clearTimeout(musicTimer);musicTimer=null;}fadeVoices(fade);step=0;};
  const stopMusic=(fade=.65)=>{musicTheme='';if(musicGain&&ctx){const now=ctx.currentTime;musicGain.gain.cancelScheduledValues(now);musicGain.gain.setTargetAtTime(.0001,now,Math.max(.04,fade/4));}clearMusic(fade);};

  const scheduleChord=(cfg,chord,when,dur,vol)=>{
    chord.forEach((semi,i)=>{
      tone(hz(cfg.root,semi),dur,cfg.wave,vol*(i===0?1:.72),when,musicGain,.32,.7, i===1?-4:(i===2?4:0),1800);
    });
  };
  const scheduleBar=async(token)=>{
    if(token!==generation||!settings.enabled||!settings.music||document.hidden)return;
    const c=await ensure(); if(!c||c.state!=='running')return;
    const cfg=families[musicFamily]||families.focus;
    const beat=60/cfg.bpm, bar=beat*4, chord=cfg.prog[Math.floor(step/4)%cfg.prog.length];
    const baseVol=.72 + clamp(settings.musicVolume,0,1)*.28;
    scheduleChord(cfg,chord,0,bar*.96,cfg.pad*baseVol);
    tone(hz(cfg.root,chord[0]-12),bar*.88,'sine',cfg.bass*baseVol,0,musicGain,.12,.55,0,650);
    for(let b=0;b<4;b++){
      const semi=cfg.mel[(step+b)%cfg.mel.length];
      const accent=b===0?1:.72;
      tone(hz(cfg.root,semi),beat*.62,cfg.wave,cfg.pulse*baseVol*accent,b*beat,musicGain,.045,.2, b%2?3:-3,2600);
    }
    // Textures discrètes, jamais dominantes.
    if(musicFamily==='ocean')noise(bar*.7,.0035*baseVol,beat*.35,520,musicGain);
    if(musicFamily==='fire')noise(.12,.006*baseVol,beat*2.6,1500,musicGain);
    if(musicFamily==='cyber')tone(hz(cfg.root,24),.055,'square',.0045*baseVol,beat*3.45,musicGain,.006,.04,0,3400);
    if(['space','magic','winter'].includes(musicFamily))tone(hz(cfg.root,chord[2]+12),bar*.55,'sine',.005*baseVol,beat*.8,musicGain,.25,.8,6,3000);
    if(musicFamily==='nature')tone(hz(cfg.root,19),.18,'sine',.004*baseVol,beat*2.25,musicGain,.03,.12,8,3200);
    step+=4;
    musicTimer=setTimeout(()=>scheduleBar(token),Math.max(600,bar*1000-35));
  };

  const startMusic=async(theme,force=false)=>{
    if(!settings.enabled||!settings.music){stopMusic(.25);return;}
    const c=await ensure(); if(!c||c.state!=='running')return;
    const nextTheme=theme||'classic', nextFamily=themeFamily(nextTheme);
    if(!force&&musicTheme===nextTheme&&musicTimer)return;
    const oldGain=musicGain.gain.value;
    clearMusic(.55); musicTheme=nextTheme; musicFamily=nextFamily;
    const token=generation;
    const target=effectiveMusicVolume(settings.musicVolume);
    musicGain.gain.cancelScheduledValues(c.currentTime);
    musicGain.gain.setValueAtTime(Math.min(.02,Math.max(.0001,oldGain*.15)),c.currentTime);
    musicGain.gain.linearRampToValueAtTime(target,c.currentTime+1.15);
    await scheduleBar(token);
  };

  const unlockAndResume=async()=>{
    if(!settings.enabled)return;
    const c=await ensure();
    if(c?.state==='running'&&settings.music&&!musicTimer)startMusic(musicTheme||document.body.dataset.theme||'classic',true);
  };
  ['pointerdown','keydown','touchstart'].forEach(type=>document.addEventListener(type,unlockAndResume,{passive:true}));
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){if(musicGain&&ctx)musicGain.gain.setTargetAtTime(.0001,ctx.currentTime,.12);if(musicTimer){clearTimeout(musicTimer);musicTimer=null;}}
    else if(settings.enabled&&settings.music)startMusic(musicTheme||document.body.dataset.theme||'classic',true);
  });

  const configure=async(next,theme)=>{
    settings={...settings,...next};
    const c=await ensure();
    if(master)master.gain.value=settings.enabled?1:0;
    if(fxGain)fxGain.gain.value=clamp(settings.effectsVolume);
    if(musicGain&&c&&!settings.music)musicGain.gain.setTargetAtTime(.0001,c.currentTime,.08);
    if(settings.enabled&&settings.music)startMusic(theme||document.body.dataset.theme||'classic',true); else stopMusic(.35);
  };
  const testMusic=async(theme)=>{await ensure();settings.enabled=true;settings.music=true;await startMusic(theme||document.body.dataset.theme||'classic',true);};
  return {configure,playClick,startMusic,stopMusic,testMusic,getSettings:()=>({...settings})};
})();

function spawnClickEffect(event) {
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  const target = event.target.closest('button, a, .module-bubble, .reward-card');
  if (!target || target.disabled) return;
  document.querySelectorAll('.click-v48-root').forEach(node=>node.remove());
  const d=animationDescriptor(document.body.dataset.animation || 'classic');
  OptimizeAudio.playClick(document.body.dataset.animation || 'classic');
  const root=document.createElement('span'); root.className=`click-v48-root effect-${d.shape} rarity-${d.rarity}`;
  root.style.left=`${event.clientX}px`; root.style.top=`${event.clientY}px`;
  d.palette.forEach((c,i)=>root.style.setProperty(`--fx${i+1}`,c));
  root.style.setProperty('--fx-intensity',String(d.intensity));
  const rings=Math.min(5,1+Math.floor(d.intensity/3));
  for(let i=0;i<rings;i++){const ring=document.createElement('i');ring.className='fx-ring';ring.style.setProperty('--i',i);root.appendChild(ring);}
  const particles=Math.min(18,3+d.intensity);
  for(let i=0;i<particles;i++){const p=document.createElement('b');p.className='fx-particle';p.textContent=d.symbol;p.style.setProperty('--i',i);p.style.setProperty('--a',`${(360/particles)*i}deg`);p.style.setProperty('--dist',`${24+d.intensity*4+(i%3)*10}px`);root.appendChild(p);}
  if(d.shape.startsWith('admin-')||['ascension','transcendent','celestial','cosmic'].includes(d.shape)){const core=document.createElement('em');core.className='fx-core';core.textContent=d.symbol;root.appendChild(core);}
  document.body.appendChild(root);
  setTimeout(()=>root.remove(),Math.min(920,430+d.intensity*38));
}
let visualEffectsBound = false;
function setupVisualEffects() {
  if (visualEffectsBound) return;
  visualEffectsBound = true;
  document.addEventListener('pointerdown', spawnClickEffect, { passive:true });
  window.addEventListener('scroll', updateSeasonalScrollDecoration, { passive:true });
  window.addEventListener('resize', updateSeasonalScrollDecoration, { passive:true });
}

function getRewardBoost(reward, state) {
  if (!reward?.boost) return 0;
  if (reward.rarity === 'legendary' && reward.boost.scope === 'season') {
    return state.active_legendary_boosts?.[reward.id] === activeSeasonId() ? Number(reward.boost.value || 0) : 0;
  }
  return Number(reward.boost.value || 0);
}
function getCardBoost(card, state) {
  if (!card) return 0;
  if (card.rarity === 'legendary') return state.active_legendary_boosts?.[`card:${card.id}`] === activeSeasonId() ? Number(card.boost_value || 0) : 0;
  return Number(card.boost_value || 0);
}

function normalizeCompanionRow(row) {
  const rarity = String(row.rarity || 'common').toLowerCase();
  const starter = Boolean(row.starter);
  const highRarity = isHighRarity(rarity);
  const explicitGachaOnly = row.gacha_only ?? row.gachaOnly;
  const gachaOnly = explicitGachaOnly == null ? highRarity : Boolean(explicitGachaOnly) || highRarity;
  const rawPrice = row.price;
  const price = starter ? 0 : (gachaOnly ? 0 : (hasValidPositivePrice(rawPrice) ? Number(rawPrice) : fallbackPriceForRarity(rarity)));
  const boostValue = Number(row.boost_value ?? row.boost?.value ?? 0);
  const boost = boostValue ? { type: row.boost_type || row.boost?.type || 'global', value: boostValue, scope: row.boost_scope || row.boost?.scope || (rarity === 'legendary' ? 'season' : 'equipped') } : row.boost;
  return {
    id: row.id,
    type: 'companion',
    rarity,
    name: row.name || 'Compagnon sans nom',
    desc: row.description || row.desc || '',
    value: row.value || row.id,
    icon: row.icon || '🤖',
    price,
    starter,
    gachaOnly,
    phrase: row.phrase || '',
    boost,
    unlocks: row.unlocks || undefined,
    origin: row.origin || (row.adminOnly ? 'admin' : 'standard'),
    adminOnly: Boolean(row.adminOnly),
    eventYear: row.eventYear,
    eventMonth: row.eventMonth,
    seasonal: Boolean(row.seasonal),
    season: row.season
  };
}
async function loadCompanions() {
  let dynamic = [];
  try {
    if (APP_MODE === 'local-personal') {
      const rows = await app.provider.list('companions');
      dynamic = (rows || []).filter(c => c.active !== false);
    }
  } catch {}
  app.companionCatalog = sortByRarityThenName(mergeCatalogById(DEFAULT_COMPANIONS, dynamic).map(normalizeCompanionRow));
  return app.companionCatalog;
}

async function loadRewardCards() {
  let dynamic = [];
  try {
    if (APP_MODE === 'local-personal') {
      const rows = await app.provider.list('reward_cards');
      dynamic = (rows || []).filter(c => c.active !== false);
    }
  } catch {}
  return sortByRarityThenName(mergeCatalogById(DEFAULT_REWARD_CARDS, dynamic));
}
async function autoUnlockCards(state) {
  const cards = await loadRewardCards();
  const unlocked = new Set(state.unlocked_cards || []);
  const raw = await getRawDataForStats();
  const textPool = [
    ...(raw.ideas || []).flatMap(x => [x.title, x.content]),
    ...(raw.projects || []).flatMap(x => [x.title, x.description, x.notes]),
    ...(raw.creative_projects || []).flatMap(x => [x.title, x.idea, x.steps, x.notes]),
    ...(raw.site_links || []).flatMap(x => [x.title, x.description, x.url])
  ].join(' ').toLowerCase();
  const containsAny = words => words.some(w => textPool.includes(w));
  const rules = {
    card_first_steps: () => (raw.tasks||[]).length + (raw.objectives||[]).length >= 3,
    card_planning_core: () => (raw.events||[]).length >= 2,
    card_checklist_spark: () => safeCount(raw.tasks, t => t.completed) >= 5,
    card_journal_seed: () => (raw.progress_journal||[]).length >= 2,
    card_hub_starter: () => (raw.site_links||[]).length >= 1,
    card_budget_seed: () => (raw.budget_entries||[]).length >= 2,
    card_doc_keeper: () => (raw.documents||[]).length >= 1,
    card_class_tracker: () => (raw.course_followups||[]).length >= 1,
    card_code_words: () => containsAny(['code','site','html','css','javascript','js','github','supabase','app','bug']),
    card_creative_studio: () => containsAny(['youtube','montage','vidéo','video','dessin','script','miniature']),
    card_revision_engine: () => (raw.subjects||[]).length >= 2 || (raw.topics||[]).length >= 5,
    card_calendar_weaver: () => (raw.events||[]).length >= 5,
    card_social_contact: () => (raw.contacts||[]).length >= 2,
    card_inventory_scout: () => (raw.inventory_items||[]).length >= 3,
    card_night_shift: () => new Date().getHours() >= 22 || containsAny(['nuit','nocturne','minuit','soir']),
    card_idea_storm: () => (raw.ideas||[]).length >= 5,
    card_deadline_runner: () => (raw.deadlines||[]).length >= 3,
    card_aaa_pattern: () => /a.*a.*a.*a.*a/.test(textPool),
    card_github_gate: () => (raw.site_links||[]).filter(s => String(s.url||'').includes('github.io')).length >= 2,
    card_quest_master: () => safeCount(raw.objectives, o => o.status === 'done') >= 5,
    card_skill_builder: () => (raw.skills||[]).length >= 3 || (raw.skills||[]).reduce((s,x)=>s+Number(x.progress||0),0) >= 150,
    card_project_architect: () => (raw.projects||[]).length >= 3 || safeCount(raw.projects, p => p.status === 'done') >= 1,
    card_optimize_origin: () => containsAny(['optimize','organisation','niveau','xp','gacha']),
    card_glitch_origin: () => containsAny(['404','glitch','debug','bug corrigé','bug','erreur']),
    card_bug_whisperer: () => containsAny(['corriger','correction','bug','erreur','debug']) && (raw.projects||[]).length >= 1
  };
  let changed = false;
  for (const card of cards) {
    if (unlocked.has(card.id)) continue;
    const rule = rules[card.id];
    if (rule && rule()) { unlocked.add(card.id); changed = true; }
  }
  if (changed) { state.unlocked_cards = [...unlocked]; await saveGameState(state, 'Nouvelle carte débloquée dans le Codex.'); }
}
function rewardCard(reward, state, mode='collection') {
  const owned = (state.unlocked_rewards || []).includes(reward.id);
  const equipped = (reward.type === 'theme' && state.equipped_theme === reward.value)
    || (reward.type === 'title' && (state.equipped_title === reward.value || state.equipped_title_2 === reward.value))
    || (reward.type === 'animation' && state.equipped_animation === reward.value)
    || (reward.type === 'companion' && (state.equipped_companions || []).includes(reward.id));
  const boost = getRewardBoost(reward, state);
  const seasonalAvailable = isRewardAvailableNow(reward);
  const seasonInfo = reward.seasonal ? PHYSICAL_SEASONS[reward.season] : null;
  const unlockDate = state.unlockedAt?.[reward.id] || '';
  const originLabel = rewardOriginLabel(reward);
  const shopEligible = isShopEligible(reward);
  const equipLabel = reward.type === 'companion' && equipped ? 'Retirer' : equipped ? 'Déjà équipé' : 'Équiper';
  const passive = reward.type === 'title_slot';
  return `<article class="reward-card ${owned ? 'owned' : 'locked'} ${RARITY[reward.rarity]?.className || ''}" data-reward-type="${escapeHtml(reward.type)}" data-reward-owned="${owned ? 'owned' : 'locked'}">
    <div class="reward-visual" aria-hidden="true"><span>${escapeHtml(rewardIcon(reward))}</span></div>
    <div class="item-head"><div><p class="eyebrow">${typeLabel(reward.type)}</p><h3>${escapeHtml(reward.name)}</h3></div>${rarityBadge(reward.rarity)}</div>
    <p class="muted">${escapeHtml(reward.desc)}</p>
    ${reward.origin === 'monthly' ? `<div class="season-chip ${seasonalAvailable ? 'available' : ''}">📅 ${reward.eventMonth}/${reward.eventYear}${seasonalAvailable ? ' · disponible maintenant' : ' · événement terminé ou à venir'}</div>` : (seasonInfo ? `<div class="season-chip ${seasonalAvailable ? 'available' : ''}">${seasonInfo.icon} Disponible ${escapeHtml(seasonInfo.months)}${seasonalAvailable ? ' · saison active' : ''}</div>` : '')}
    <div class="origin-line"><span>Origine</span><strong>${escapeHtml(originLabel)}</strong>${unlockDate ? `<small>Débloqué le ${escapeHtml(new Date(unlockDate).toLocaleDateString('fr-FR'))}</small>` : ''}</div>
    ${reward.boost ? `<div class="boost-line">Boost ${reward.boost.scope === 'season' ? 'saison' : reward.boost.scope === 'permanent' ? 'permanent' : 'actif'} : +${reward.boost.value}% XP${boost ? ` · actif +${boost}%` : ''}</div>` : ''}
    <div class="meta-row">${owned ? badge(equipped ? 'Équipé' : passive ? 'Passif débloqué' : 'Débloqué', equipped ? 'green' : '') : badge((reward.seasonal || reward.origin === 'monthly') && !seasonalAvailable ? 'Indisponible actuellement' : 'Verrouillé')}</div>
    ${mode === 'shop' ? `<button class="${owned ? 'ghost-btn' : 'primary-btn'}" data-buy-reward="${reward.id}" ${owned || !shopEligible ? 'disabled' : ''}>${owned ? 'Déjà obtenu' : shopEligible ? `Acheter · ${Number(reward.price)} tickets` : 'Non disponible en boutique'}</button>` : ''}
    ${mode === 'collection' && owned && !passive ? `<button class="mini-btn" data-equip-reward="${reward.id}" ${equipped && reward.type !== 'companion' ? 'disabled' : ''}>${equipLabel}</button>${reward.rarity === 'legendary' && reward.boost ? `<button class="mini-btn" data-reactivate-boost="${reward.id}">Activer boost saison · ${LEGENDARY_REACTIVATE_COST} tickets</button>` : ''}` : ''}
    ${mode === 'collection' && !owned && (reward.seasonal || reward.origin === 'monthly') && seasonalAvailable ? `<button class="primary-btn" data-claim-seasonal="${reward.id}">Récupérer gratuitement</button>` : ''}
  </article>`;
}
function weightedRandomReward(ownedIds = []) {
  const pool = rewardCatalog().filter(r => !r.starter && !r.seasonal && r.origin !== 'monthly' && !r.adminOnly && r.rarity !== 'admin' && !ownedIds.includes(r.id));
  if (!pool.length) return null;
  const total = pool.reduce((s,r) => s + (RARITY[r.rarity]?.weight || 1), 0);
  let roll = Math.random() * total;
  for (const item of pool) { roll -= (RARITY[item.rarity]?.weight || 1); if (roll <= 0) return item; }
  return pool[pool.length - 1];
}
async function weightedRandomPrize(state) {
  const cards = await loadRewardCards();
  await loadCompanions();
  const rewardPool = rewardCatalog().filter(r => !r.starter && !r.seasonal && r.origin !== 'monthly' && !r.adminOnly && r.rarity !== 'admin' && !(state.unlocked_rewards || []).includes(r.id)).map(r => ({ kind:'reward', rarity:r.rarity, item:r }));
  const cardPool = cards.filter(c => !c.adminOnly && c.rarity !== 'admin' && !(state.unlocked_cards || []).includes(c.id)).map(c => ({ kind:'card', rarity:c.rarity, item:c }));
  const pool = [...rewardPool, ...cardPool];
  if (!pool.length) return null;
  const total = pool.reduce((s,p) => s + (RARITY[p.rarity]?.weight || 1), 0);
  let roll = Math.random() * total;
  for (const prize of pool) { roll -= (RARITY[prize.rarity]?.weight || 1); if (roll <= 0) return prize; }
  return pool[pool.length - 1];
}
async function unlockReward(reward, reason='Récompense débloquée.') {
  if (!reward) return null;
  let state = await ensureGameState();
  const unlocked = new Set(state.unlocked_rewards || []);
  if (!unlocked.has(reward.id)) unlocked.add(reward.id);
  state.unlocked_rewards = [...unlocked];
  state.unlockedAt = { ...(state.unlockedAt || {}), [reward.id]: state.unlockedAt?.[reward.id] || new Date().toISOString() };
  if (reward.type === 'title_slot') state.equipped_title_2 = state.equipped_title_2 || 'Créateur Originel';
  state = await saveGameState(state, `${reason} ${reward.name} (${RARITY[reward.rarity]?.label || reward.rarity}).`);
  confetti(reward.type === 'animation' ? reward.value : state.equipped_animation);
  return state;
}
async function unlockCard(card, reason='Carte débloquée.') {
  let state = await ensureGameState();
  const unlocked = new Set(state.unlocked_cards || []);
  if (!unlocked.has(card.id)) unlocked.add(card.id);
  state.unlocked_cards = [...unlocked];
  state.unlockedAt = { ...(state.unlockedAt || {}), [card.id]: state.unlockedAt?.[card.id] || new Date().toISOString() };
  state = await saveGameState(state, `${reason} ${card.name} (${RARITY[card.rarity]?.label || card.rarity}).`);
  confetti(card.rarity === 'celestial' ? 'holo' : 'stars');
  return state;
}
async function claimSeasonalReward(id) {
  const reward = rewardById(id);
  if (!reward || !(reward.seasonal || reward.origin === 'monthly')) return showToast('Récompense événementielle introuvable.');
  const now = new Date();
  if (!isRewardAvailableNow(reward, now)) {
    if (reward.origin === 'monthly') return showToast(`Cette récompense était disponible en ${String(reward.eventMonth).padStart(2,'0')}/${reward.eventYear}.`);
    return showToast('Cette récompense reviendra pendant sa saison.');
  }
  let state = await ensureGameState();
  if ((state.unlocked_rewards || []).includes(id)) return showToast('Récompense déjà obtenue.');
  state.monthlyClaims = reward.origin === 'monthly' ? [...new Set([...(state.monthlyClaims || []), `${reward.eventYear}-${String(reward.eventMonth).padStart(2,'0')}`])] : (state.monthlyClaims || []);
  await saveGameState(state);
  await unlockReward(reward, reward.origin === 'monthly' ? 'Récompense mensuelle :' : `Récompense ${PHYSICAL_SEASONS[reward.season]?.label || 'saisonnière'} :`);
  showToast(`${reward.name} ajouté à ta collection.`);
  await app.showPage(app.currentPage);
}

async function equipReward(id) {
  let state = await ensureGameState();
  const reward = rewardById(id);
  if (!reward || !(state.unlocked_rewards || []).includes(id)) return showToast('Récompense verrouillée.');
  if (reward.type === 'title_slot') return showToast('Cette amélioration est active automatiquement.');
  if (reward.type === 'theme') state.equipped_theme = reward.value;
  if (reward.type === 'title') {
    if (state.equipped_title === reward.value || state.equipped_title_2 === reward.value) return showToast('Titre déjà équipé.');
    if ((state.unlocked_rewards || []).includes('title_celestial_slot') || (state.unlocked_cards || []).includes('card_divine_second_title')) {
      if (!state.equipped_title || state.equipped_title === 'Apprenti Organisé') state.equipped_title = reward.value;
      else if (!state.equipped_title_2) state.equipped_title_2 = reward.value;
      else state.equipped_title = reward.value;
    } else state.equipped_title = reward.value;
  }
  if (reward.type === 'animation') state.equipped_animation = reward.value;
  if (reward.type === 'companion') {
    const current = [...(state.equipped_companions || [])];
    const existingIndex = current.indexOf(id);
    if (existingIndex >= 0) current.splice(existingIndex, 1);
    else {
      const limit = companionSlotLimit(state);
      while (current.length >= limit) current.shift();
      current.push(id);
    }
    state.equipped_companions = current;
  }
  await saveGameState(state, `${reward.name} ${reward.type === 'companion' && !(state.equipped_companions || []).includes(id) ? 'retiré' : 'équipé'}.`);
  applyTheme(state.equipped_theme);
  applyAnimation(state.equipped_animation);
  showToast(`${reward.name} ${reward.type === 'companion' && !(state.equipped_companions || []).includes(id) ? 'retiré' : 'équipé'}.`);
  await app.showPage(app.currentPage);
}
async function equipCard(id) {
  let state = await ensureGameState();
  const cards = await loadRewardCards();
  const card = cards.find(c => c.id === id);
  if (!card || !(state.unlocked_cards || []).includes(id)) return showToast('Carte verrouillée.');
  const set = new Set(state.equipped_cards || []);
  if (set.has(id)) set.delete(id); else set.add(id);
  state.equipped_cards = [...set].slice(0, CARD_SLOT_LIMIT);
  await saveGameState(state, `${card.name} ${set.has(id) ? 'équipée' : 'retirée'}.`);
  await app.showPage(app.currentPage);
}
async function reactivateLegendary(id, isCard=false) {
  let state = await ensureGameState();
  if (Number(state.tickets || 0) < LEGENDARY_REACTIVATE_COST) return showToast('Pas assez de tickets.');
  state.tickets = Number(state.tickets || 0) - LEGENDARY_REACTIVATE_COST;
  state.active_legendary_boosts = { ...(state.active_legendary_boosts || {}), [isCard ? `card:${id}` : id]: activeSeasonId() };
  await saveGameState(state, 'Boost légendaire activé pour la saison actuelle.');
  showToast('Boost légendaire activé.');
  await app.showPage(app.currentPage);
}
async function readRemoteSecretCode() { return null; }

async function redeemSecretCode(codeRaw) {
  const code = String(codeRaw || '').trim().toUpperCase();
  if (!code) return;
  let state = await ensureGameState();
  if ((state.used_secret_codes || []).includes(code)) return showToast('Code déjà utilisé.');
  const fallbackCodes = {
    START: { tickets:1, card:'card_first_steps', msg:'Démarrage validé : carte commune +1 ticket.' },
    KARATE: { tickets:1, reward:null, msg:'Esprit combatif : +1 ticket.' },
    NOCTURNE: { tickets:1, reward:'anim_stars', msg:'Mode nocturne : animation rare débloquée.' },
    PIXEL: { tickets:1, reward:'pet_pixel', msg:'Signal pixel : compagnon rare débloqué.' },
    OPTIMIZE: { tickets:1, reward:'title_planner', msg:'Utilisateur curieux : titre rare débloqué.' },
    DEBUG: { tickets:1, reward:'pet_terminal', msg:'Débugueur prudent : petit bonus commun.' },
    404: { tickets:1, card:'card_code_words', msg:'Erreur repérée : carte rare débloquée.' }
  };
  const remote = await readRemoteSecretCode(code);
  const entry = remote || fallbackCodes[code];
  if (!entry) return showToast('Code inconnu.');
  if (entry.expired) return showToast(entry.msg || 'Code expiré.');
  const stats = await getGameStats();
  if (Number(entry.min_level || 1) > stats.level) return showToast(`Code réservé au niveau ${entry.min_level}+.`);

  state = await ensureGameState();
  state.used_secret_codes = [...(state.used_secret_codes || []), code];
  state.tickets = Number(state.tickets || 0) + Number(entry.tickets || 0);
  await saveGameState(state, entry.msg);

  if (entry.reward) {
    await loadCompanions().catch(() => []);
    const reward = rewardById(entry.reward);
    if (reward) await unlockReward(reward, 'Code secret :');
  }
  if (entry.card) {
    const cards = await loadRewardCards();
    const card = cards.find(c => c.id === entry.card);
    if (card) await unlockCard(card, 'Code secret :');
  }
  // L’historique des codes utilisés est conservé directement dans game_state local.
  confetti('pixel'); showToast(entry.msg || 'Code validé.');
  await app.showPage(app.currentPage);
}
function todayRows(rows, dateField='created_at') {
  return (rows || []).filter(r => String(r[dateField] || '').slice(0,10) === todayISO());
}
function dailyQuestDefinitions(stats) {
  const raw = stats.raw || {};
  const todayTasks = todayRows(raw.tasks, 'completed_at').filter(t=>t.completed).length;
  const todayObjectivesCreated = todayRows(raw.objectives).length;
  const todayObjectivesDone = todayRows(raw.objectives, 'updated_at').filter(o=>o.status==='done').length;
  const todayJournal = todayRows(raw.progress_journal, 'date').length || todayRows(raw.progress_journal).length;
  const todayIdeas = todayRows(raw.ideas).length;
  const todayEvents = todayRows(raw.events).length;
  const todayHomeworkDone = todayRows(raw.homework, 'updated_at').filter(h=>h.status==='done').length;
  const todaySites = todayRows(raw.site_links).length;
  const pool = [
    { id:'daily_task', title:'Valider une tâche', desc:'Termine au moins une tâche aujourd’hui.', xp:35, tickets:1, done: todayTasks >= 1 },
    { id:'daily_tasks_plus', title:'Combo checklist', desc:'Termine au moins 3 tâches aujourd’hui.', xp:70, tickets:2, done: todayTasks >= 3 },
    { id:'daily_objective', title:'Avancer une quête', desc:'Crée ou termine un objectif.', xp:65, tickets:2, done: todayObjectivesCreated >= 1 || todayObjectivesDone >= 1 },
    { id:'daily_homework', title:'Devoir maîtrisé', desc:'Termine au moins un devoir.', xp:75, tickets:2, done: todayHomeworkDone >= 1 },
    { id:'daily_journal', title:'Écrire dans le journal', desc:'Ajoute une entrée de progression.', xp:45, tickets:1, done: todayJournal >= 1 },
    { id:'daily_idea', title:'Capturer une idée', desc:'Ajoute une idée dans le carnet.', xp:35, tickets:1, done: todayIdeas >= 1 },
    { id:'daily_planning', title:'Piloter le temps', desc:'Ajoute ou consulte un créneau du planning.', xp:35, tickets:1, done: todayEvents >= 1 || (raw.events||[]).length >= 1 },
    { id:'daily_hub', title:'Faire vivre le Hub', desc:'Ajoute un site ou garde ton portail actif.', xp:40, tickets:1, done: todaySites >= 1 || (raw.site_links||[]).length >= 3 },
    { id:'daily_cockpit', title:'Consulter le cockpit', desc:'Ouvre Optimize et garde le cap.', xp:20, tickets:1, done: true }
  ];
  return pool;
}
async function claimDailyQuest(id) {
  const stats = await getGameStats();
  const quest = dailyQuestDefinitions(stats).find(q => q.id === id);
  if (!quest || !quest.done) return showToast('Quête pas encore validée.');
  let state = await ensureGameState();
  if (state.claimed_daily_date !== todayISO()) { state.claimed_daily_date = todayISO(); state.claimed_daily_ids = []; }
  if ((state.claimed_daily_ids || []).includes(id)) return showToast('Déjà récupéré aujourd’hui.');
  state.claimed_daily_ids = [...(state.claimed_daily_ids || []), id];
  state.tickets = Number(state.tickets || 0) + Number(quest.tickets || 0);
  await saveGameState(state, `Quête quotidienne réussie : ${quest.title} · +${quest.tickets} ticket(s).`);
  confetti('mission'); showToast(`Récompense récupérée : +${quest.tickets} ticket(s).`);
  await app.showPage(app.currentPage);
}
function pickMission(objectives=[], homework=[], deadlines=[]) {
  const objective = objectives.find(o => o.status !== 'done' && o.status !== 'abandoned');
  if (objective) return { type:'objective', id:objective.id, title:objective.title, reward:3, desc:'Valide cette quête prioritaire.' };
  const hw = homework.find(h => h.status !== 'done');
  if (hw) return { type:'homework', id:hw.id, title:hw.title, reward:2, desc:'Termine ce devoir.' };
  const dl = deadlines.sort((a,b)=>new Date(a.datetime||'2999')-new Date(b.datetime||'2999'))[0];
  if (dl) return { type:'deadline', id:dl.id, title:dl.title, reward:2, desc:'Prépare cette échéance.' };
  return { type:'daily', id:'open', title:'Ouvre ton cockpit et choisis une action', reward:2, desc:'Crée une tâche, une quête ou une note.' };
}
async function claimMission() {
  let state = await ensureGameState();
  if (state.mission_date === todayISO() && state.mission_claimed) return showToast('Mission du jour déjà validée.');
  const [objectives, homework, deadlines] = await Promise.all([
    app.load('objectives').catch(() => []),
    app.load('homework').catch(() => []),
    app.load('deadlines').catch(() => [])
  ]);
  const mission = pickMission(objectives, homework, deadlines);
  const reward = Number(mission.reward || 2);
  state.mission_date = todayISO();
  state.mission_claimed = true;
  state.tickets = Number(state.tickets || 0) + reward;
  await saveGameState(state, `Mission du jour validée : +${reward} ticket(s).`);
  confetti('mission'); showToast(`Mission du jour validée · +${reward} ticket(s).`);
  await app.showPage('dashboard');
}

class PersonalLocalProvider {
  constructor() {
    this.storageKey = 'optimize_personal_v4_5';
    this.rollbackStorageKey = 'optimize_personal_v4_5_before_import';
    this.legacyStorageKeys = ['optimize_personal_v4_4', 'optimize_personal_v4_3', 'optimize_local_v2'];
    this.state = this.loadState();
    this.user = this.userFromState();
  }
  emptyState() {
    const state = {};
    TABLES.forEach(table => { state[table] = []; });
    state._meta = { username:'joueur', createdAt:new Date().toISOString() };
    return state;
  }
  userFromState() {
    return { id:'local', username:sanitizeDisplayName(this.state?._meta?.username || 'joueur') };
  }
  loadState() {
    const candidates = [this.storageKey, ...this.legacyStorageKeys];
    for (const key of candidates) {
      try {
        const saved = JSON.parse(localStorage.getItem(key));
        if (saved && typeof saved === 'object' && !Array.isArray(saved)) {
          const merged = { ...this.emptyState(), ...saved };
          if (!merged._meta || typeof merged._meta !== 'object') merged._meta = { username:'joueur', createdAt:new Date().toISOString() };
          if (key !== this.storageKey) localStorage.setItem(this.storageKey, JSON.stringify(merged));
          return merged;
        }
      } catch {}
    }
    return this.emptyState();
  }
  saveState() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.state));
  }
  saveRollback() {
    try { localStorage.setItem(this.rollbackStorageKey, JSON.stringify(this.ensureData())); } catch {}
  }
  replaceState(nextState, profile = {}) {
    const base = this.emptyState();
    this.state = { ...base, ...cloneJson(nextState) };
    TABLES.forEach(table => { if (!Array.isArray(this.state[table])) this.state[table] = []; });
    this.state._meta = {
      ...base._meta,
      ...(nextState?._meta || {}),
      username:sanitizeDisplayName(profile.username || nextState?._meta?.username || 'joueur')
    };
    this.user = this.userFromState();
    this.saveState();
    return this.state;
  }
  ensureData() {
    TABLES.forEach(table => { if (!Array.isArray(this.state[table])) this.state[table] = []; });
    if (!this.state._meta || typeof this.state._meta !== 'object') this.state._meta = { username:'joueur', createdAt:new Date().toISOString() };
    this.state._meta.username = sanitizeDisplayName(this.state._meta.username || 'joueur');
    this.user = this.userFromState();
    this.saveState();
    return this.state;
  }
  async init() { this.ensureData(); return this.user; }
  async list(table, filter = {}) {
    const rows = [...(this.ensureData()[table] || [])];
    return rows.filter(row => Object.entries(filter).every(([key,val]) => row[key] === val));
  }
  async create(table, payload) {
    const data = this.ensureData();
    if (!Array.isArray(data[table])) data[table] = [];
    const row = { id: uid(), ...payload, created_at: new Date().toISOString(), updated_at: new Date().toISOString() };
    data[table].push(row); this.saveState(); return row;
  }
  async update(table, id, patch) {
    const data = this.ensureData();
    const idx = data[table].findIndex(row => String(row.id) === String(id));
    if (idx === -1) throw new Error('Élément introuvable.');
    data[table][idx] = { ...data[table][idx], ...patch, updated_at: new Date().toISOString() };
    this.saveState(); return data[table][idx];
  }
  async remove(table, id) {
    const data = this.ensureData();
    const target = String(id);
    data[table] = data[table].filter(row => String(row.id) !== target);
    if (table === 'subjects') data.topics = data.topics.filter(row => String(row.subject_id) !== target);
    this.saveState();
  }
}

const app = {
  provider: new PersonalLocalProvider(),
  currentPage: document.body.dataset.startPage || 'dashboard',
  pageHistory: [],
  calendar: null,
  editing: {},
  cache: {},
  companionCatalog: DEFAULT_COMPANIONS,
  async init() {
    $('#today-label').textContent = dateLabel();
    this.bindNav();
    try {
      await this.provider.init();
      await this.enterApp();
    } catch (err) { showToast(err.message || 'Erreur de démarrage.'); }
    if ('serviceWorker' in navigator) navigator.serviceWorker.register('./service-worker.js').catch(() => {});
  },
  bindNav() {
    $$('.nav-link').forEach(link => {
      const href = link.getAttribute('href');
      if (href && href !== '#') return;
      link.addEventListener('click', event => { event.preventDefault(); this.showPage(link.dataset.page); });
    });
    const toggleMenu = () => $('#sidebar')?.classList.toggle('open');
    $('#menu-toggle')?.addEventListener('click', toggleMenu);
    $('#floating-menu-toggle')?.addEventListener('click', toggleMenu);
    $('#floating-home')?.addEventListener('click', () => { window.location.href = './index.html'; });
    $('#floating-back')?.addEventListener('click', () => this.goBack());
    document.addEventListener('keydown', e => { if (e.key === 'Escape') $('#sidebar')?.classList.remove('open'); });
  },
  async enterApp() {
    $('#app-shell').classList.remove('hidden');
    $('#sidebar-user').textContent = 'Espace personnel local';
    setupEasterEggs();
    setupVisualEffects();
    await ensureGameState();
    await this.showPage(this.currentPage || 'dashboard');
    await this.updateHud();
  },
  async showPage(page, options = {}) {
    const target = page || 'dashboard';
    if (!options.skipHistory && this.currentPage && this.currentPage !== target) {
      this.pageHistory.push(this.currentPage);
      if (this.pageHistory.length > 30) this.pageHistory.shift();
    }
    this.currentPage = target; this.calendar = null;
    $$('.nav-link').forEach(btn => btn.classList.toggle('active', btn.dataset.page === target));
    $('#sidebar').classList.remove('open'); $('#page-title').textContent = PAGES[target] || 'Optimize';
    const floatingBack = $('#floating-back'); if (floatingBack) floatingBack.disabled = this.pageHistory.length === 0;
    const container = $('#page-container'); container.innerHTML = '<div class="empty-state">Chargement...</div>';
    try {
      const renderer = pageRenderers[target] || pageRenderers.dashboard;
      await renderer(container);
      const visualRows = await this.load('game_state').catch(() => []);
      const visualState = normalizeGameState(visualRows[0] || {});
      applyTheme(visualState.equipped_theme);
      applyAnimation(visualState.equipped_animation);
      animatePageTransition(container, visualState.equipped_animation);
      await CompanionLife.sync(target, visualState);
      await this.updateHud();
    } catch (err) {
      container.innerHTML = `<div class="empty-state"><strong>Erreur.</strong><p>${escapeHtml(err.message || String(err))}</p></div>`;
    }
  },
  async goBack() {
    const previous = this.pageHistory.pop();
    if (!previous) return this.showPage('dashboard', { skipHistory: true });
    await this.showPage(previous, { skipHistory: true });
  },
  async updateHud() {
    try {
      const stats = await getGameStats();
      const xpText = `Niveau ${stats.level} · ${stats.xp} XP`;
      const sidebarXp = $('#sidebar-xp'); if (sidebarXp) sidebarXp.textContent = xpText;
      let topXp = $('#top-xp');
      const topActions = $('.top-actions');
      if (!topXp && topActions) { topXp = document.createElement('span'); topXp.id = 'top-xp'; topXp.className = 'pill xp-pill'; topActions.prepend(topXp); }
      if (topXp) topXp.textContent = xpText;
      const game = await ensureGameState();
      const unread = (game.notifications || []).filter(n => !n.read).length;
      const counts = { sites: stats.sites, objectives: stats.activeObjectives, homework: stats.activeHomework, deadlines: stats.deadlines, projects: stats.activeProjects, notifications: unread, gacha: game.tickets, collection: (game.unlocked_rewards || []).length, cards: (game.unlocked_cards || []).length, companions: (game.equipped_companions || []).length, qg: stats.level, codex: (game.unlocked_cards || []).length + (game.unlocked_rewards || []).length };
      $$('.nav-link').forEach(btn => {
        const page = btn.dataset.page;
        const label = BASE_NAV_LABELS[page] || btn.textContent.trim();
        const count = counts[page];
        btn.innerHTML = `<span>${escapeHtml(label)}</span>${count ? `<span class="nav-count">${count}</span>` : ''}`;
      });
    } catch { /* HUD facultatif : ne bloque jamais l'app */ }
  },
  async load(table, filter = {}) { return this.provider.list(table, filter); },
  async create(table, payload) { return this.provider.create(table, payload); },
  async update(table, id, patch) { return this.provider.update(table, id, patch); },
  async remove(table, id) { return this.provider.remove(table, id); }
};

function formField(field, value = '') {
  const val = value ?? field.default ?? '';
  const label = escapeHtml(field.label);
  const name = escapeHtml(field.name);
  if (field.type === 'textarea') return `<label>${label}<textarea name="${name}" placeholder="${escapeHtml(field.placeholder || '')}">${escapeHtml(val)}</textarea></label>`;
  if (field.type === 'select') return `<label>${label}<select name="${name}">${optionList(field.options || [], val)}</select></label>`;
  if (field.type === 'category') return `<label>${label}<select name="${name}">${categoryOptions(field.options || ['autre'], val || 'autre')}</select></label>`;
  if (field.type === 'checkbox') return `<label class="check-line"><input type="checkbox" name="${name}" ${val ? 'checked' : ''}/> ${label}</label>`;
  return `<label>${label}<input name="${name}" type="${escapeHtml(field.type || 'text')}" value="${escapeHtml(val)}" placeholder="${escapeHtml(field.placeholder || '')}" ${field.min !== undefined ? `min="${field.min}"` : ''} ${field.max !== undefined ? `max="${field.max}"` : ''}/></label>`;
}
function readForm(form, fields) {
  const out = {};
  fields.forEach(field => {
    const input = form.elements[field.name];
    if (!input) return;
    let value = field.type === 'checkbox' ? input.checked : input.value;
    if (field.type === 'number') value = value === '' ? 0 : Number(value);
    out[field.name] = value;
  });
  return out;
}
function fillForm(form, fields, item = {}) {
  fields.forEach(field => {
    const input = form.elements[field.name]; if (!input) return;
    const value = item[field.name] ?? field.default ?? '';
    if (field.type === 'checkbox') input.checked = Boolean(value); else input.value = value;
  });
}

function genericCard(item, fields, titleField = 'title') {
  const metas = fields.filter(f => f.name !== titleField && f.name !== 'description' && f.name !== 'notes' && f.name !== 'content' && item[f.name]).slice(0, 5)
    .map(f => badge(f.type === 'category' ? labelOf(item[f.name]) : `${f.label}: ${labelOf(item[f.name])}`)).join('');
  const details = ['description','notes','content','idea','steps','actions','objective'].filter(k => item[k]).map(k => `<p class="muted">${escapeHtml(item[k])}</p>`).join('');
  const link = item.url || item.link;
  return `<div class="item-head"><strong>${escapeHtml(item[titleField] || item.name || 'Sans titre')}</strong><div class="item-actions"><button class="mini-btn" data-edit="${item.id}">Modifier</button><button class="mini-btn" data-delete="${item.id}">Supprimer</button></div></div><div class="meta-row">${metas}</div>${details}${link ? `<a class="mini-btn" href="${escapeHtml(link)}" target="_blank" rel="noopener">Ouvrir le lien</a>` : ''}`;
}
async function renderGenericPage(container, config) {
  const rows = (await app.load(config.table)).sort(config.sort || ((a,b) => String(b.created_at || '').localeCompare(String(a.created_at || ''))));
  const editingId = app.editing[config.table];
  const editingItem = rows.find(r => String(r.id) === String(editingId)) || null;
  container.innerHTML = `
    <div class="split">
      <section class="card form-card">
        <div><p class="eyebrow">${escapeHtml(config.eyebrow || 'Ajouter')}</p><h3>${escapeHtml(editingItem ? 'Modifier' : config.formTitle || 'Nouvel élément')}</h3><p class="muted">${escapeHtml(config.subtitle || '')}</p></div>
        <form id="generic-form" class="form-grid">${config.fields.map(f => formField(f, editingItem ? editingItem[f.name] : f.default)).join('')}
          <div class="form-actions"><button class="primary-btn" type="submit">${editingItem ? 'Enregistrer' : 'Ajouter'}</button>${editingItem ? '<button class="ghost-btn" type="button" id="cancel-edit">Annuler</button>' : ''}</div>
        </form>
      </section>
      <section class="card"><h3>${escapeHtml(config.listTitle || 'Liste')}</h3><div class="list" id="generic-list">${rows.length ? rows.map(item => `<article class="list-item ${config.table === 'objectives' ? 'quest-card' : ''}">${(config.card || genericCard)(item, config.fields)}</article>`).join('') : emptyState(config.empty || 'Ajoute un premier élément.')}</div></section>
    </div>`;
  const form = $('#generic-form');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const payload = readForm(form, config.fields);
    try {
      if (editingItem) { await app.update(config.table, editingItem.id, payload); app.editing[config.table] = null; showToast('Modification enregistrée.'); }
      else { await app.create(config.table, payload); showToast('Élément ajouté.'); }
      if (config.onSaved) config.onSaved(payload);
      await app.showPage(app.currentPage);
    } catch (err) { showToast(err.message || 'Erreur.'); }
  });
  $('#cancel-edit')?.addEventListener('click', async () => { app.editing[config.table] = null; await app.showPage(app.currentPage); });
  $$('[data-edit]', container).forEach(btn => btn.addEventListener('click', async () => { app.editing[config.table] = btn.dataset.edit; await app.showPage(app.currentPage); }));
  $$('[data-delete]', container).forEach(btn => btn.addEventListener('click', async () => {
    if (!confirm('Supprimer cet élément ?')) return;
    await app.remove(config.table, btn.dataset.delete); showToast('Élément supprimé.'); await app.showPage(app.currentPage);
  }));
  $$('[data-complete-objective]', container).forEach(btn => btn.addEventListener('click', async () => {
    await app.update('objectives', btn.dataset.completeObjective, { status:'done', progress:100 });
    let state = await ensureGameState();
    state.tickets = Number(state.tickets || 0) + 1;
    await saveGameState(state, 'Objectif validé : +1 ticket.');
    confetti(state.equipped_animation); showToast('Mission accomplie · +1 ticket !'); await app.showPage('objectives');
  }));
}

function renderHubPage(container, hubKey) {
  const hub = HUBS[hubKey];
  if (!hub) return;
  container.innerHTML = `
    <section class="hub-hero soft-card">
      <div class="hub-hero-icon">${hub.icon}</div>
      <div><p class="eyebrow">Espace Optimize</p><h3>${escapeHtml(hub.title)}</h3><p class="muted">${escapeHtml(hub.description)}</p></div>
    </section>
    <section class="module-bubbles" aria-label="Fonctionnalités ${escapeHtml(hub.title)}">
      ${hub.items.map(([page,title,description,icon]) => `
        <button class="module-bubble" type="button" data-open-module="${page}">
          <span class="module-bubble-icon">${icon}</span>
          <span class="module-bubble-copy"><strong>${escapeHtml(title)}</strong><small>${escapeHtml(description)}</small></span>
          <span class="module-bubble-arrow">→</span>
        </button>`).join('')}
    </section>`;
  $$('[data-open-module]', container).forEach(button => button.addEventListener('click', () => app.showPage(button.dataset.openModule)));
}

const pageRenderers = {
  async todayHub(container) { renderHubPage(container, 'todayHub'); },
  async organizationHub(container) { renderHubPage(container, 'organizationHub'); },
  async progressionHub(container) { renderHubPage(container, 'progressionHub'); },
  async profileHub(container) { renderHubPage(container, 'profileHub'); },
  async dashboard(container) {
    const [tasks, objectives, projects, deadlines, sites, journal, homework, events] = await Promise.all([
      app.load('tasks'), app.load('objectives'), app.load('projects'), app.load('deadlines'), app.load('site_links'), app.load('progress_journal'), app.load('homework'), app.load('personal_events')
    ]);
    const stats = await getGameStats();
    const game = await ensureGameState();
    const mission = pickMission(objectives, homework, deadlines);
    const season = currentSeason(stats);
    const dayTasks = tasks.filter(t => t.is_day_task && !t.completed);
    const doneDay = tasks.filter(t => t.is_day_task && t.completed && (t.completed_at || '').slice(0,10) === todayISO()).length;
    const totalDay = dayTasks.length + doneDay;
    const percent = totalDay ? doneDay / totalDay * 100 : 0;
    const nextDeadlines = deadlines.sort((a,b) => new Date(a.datetime || a.date || '2999') - new Date(b.datetime || b.date || '2999')).slice(0,3);
    const pinnedSites = sites.filter(s => s.pinned).slice(0,4);
    const latestSites = [...sites].sort((a,b) => String(b.created_at || '').localeCompare(String(a.created_at || ''))).slice(0,4);
    const dashboardSites = pinnedSites.length ? pinnedSites : latestSites;
    const activeQuests = objectives.filter(o => o.status !== 'done' && o.status !== 'abandoned').slice(0,4);
    container.innerHTML = `
      <section class="hero soft-card game-panel"><p class="eyebrow">Mission Control</p><h3>${app.provider.user.username === 'joueur' ? 'Salut.' : 'Salut @' + escapeHtml(app.provider.user.username) + '.'}</h3><p class="muted">Ton cockpit perso : quêtes, projets, cours, budget, sites et progression au même endroit.</p><div class="hero-actions"><button class="primary-btn" data-go="day">Lancer ma journée</button><button class="ghost-btn" data-go="objectives">Voir mes quêtes</button><button class="ghost-btn" data-go="profile">Profil / XP</button><button class="ghost-btn" data-go="sites">Portail sites</button></div></section>
      <section class="grid-2"><article class="card game-panel mission-card"><p class="eyebrow">Mission du jour</p><h3>${escapeHtml(mission.title)}</h3><p class="muted">${escapeHtml(mission.desc)} · Récompense : +${mission.reward} ticket(s)</p><button class="primary-btn" id="claim-mission-btn" ${game.mission_date === todayISO() && game.mission_claimed ? 'disabled' : ''}>${game.mission_date === todayISO() && game.mission_claimed ? 'Mission validée' : 'Valider la mission'}</button></article><article class="card game-panel"><p class="eyebrow">${escapeHtml(season.name)}</p><h3>${season.points}/${season.target} points de saison</h3>${progressHtml(season.percent)}<p class="muted">${escapeHtml(season.desc)}</p></article></section>
      <section class="card game-panel"><div class="item-head"><div><p class="eyebrow">Progression joueur</p><h3>Niveau ${stats.level} · ${stats.xp} XP</h3></div><span class="badge teal">Next level : ${stats.nextLevel} XP</span></div>${progressHtml(stats.levelPercent)}<div class="stat-grid"><div class="stat-tile"><strong>${stats.objectivesDone}</strong><span>Quêtes réussies</span></div><div class="stat-tile"><strong>${stats.completedTasks}</strong><span>Tâches validées</span></div><div class="stat-tile"><strong>${stats.sites}</strong><span>Sites liés</span></div><div class="stat-tile"><strong>${stats.badges.filter(b=>b.unlocked).length}/${stats.badges.length}</strong><span>Badges</span></div></div></section>
      <section class="dashboard-grid">
        <article class="card"><h3>Ma journée</h3>${progressHtml(percent)}<p class="muted">${doneDay} élément(s) terminé(s), ${dayTasks.length} restant(s).</p>${dayTasks.slice(0,5).map(t => `<div class="list-item"><strong>${escapeHtml(t.title)}</strong><span class="badge">${escapeHtml(labelOf(t.category))}</span></div>`).join('') || emptyState('Aucune tâche du jour active.')}</article>
        <article class="card"><h3>Quêtes du moment</h3>${activeQuests.map(o => `<div class="list-item quest-card"><div class="item-head"><strong>${escapeHtml(o.title)}</strong><span class="badge orange">${escapeHtml(labelOf(o.scope))}</span></div>${progressHtml(o.progress || 0)}</div>`).join('') || emptyState('Aucune quête active.')}</article>
      </section>
      <section class="grid-3">
        <article class="feature-card"><span class="badge red">Boss à venir</span><strong>${deadlines.length}</strong><p class="muted">${nextDeadlines.map(d => `${escapeHtml(d.title)} : J${daysUntil(d.datetime) >= 0 ? '-' + daysUntil(d.datetime) : '+' + Math.abs(daysUntil(d.datetime))}`).join('<br>') || 'Aucune échéance.'}</p></article>
        <article class="feature-card"><span class="badge teal">Devoirs actifs</span><strong>${homework.filter(h => h.status !== 'done').length}</strong><p class="muted">Travail scolaire à suivre.</p></article>
        <article class="feature-card"><span class="badge green">Hub sites</span><strong>${sites.length}</strong><p>${dashboardSites.map(s => `<a href="${escapeHtml(s.url)}" target="_blank" rel="noopener">${escapeHtml(s.title)}${s.pinned ? ' ⭐' : ''}</a>`).join('<br>') || '<span class="muted">Aucun site ajouté.</span>'}</p><small class="muted">${pinnedSites.length ? 'Sites épinglés affichés.' : (sites.length ? 'Derniers sites affichés. Coche Épingler pour les fixer ici.' : 'Ajoute un site dans le portail.')}</small></article>
      </section>
      <section class="grid-2">
        <article class="card"><h3>Prochains événements</h3>${events.sort((a,b) => new Date(`${a.date}T${a.time || '00:00'}`) - new Date(`${b.date}T${b.time || '00:00'}`)).slice(0,4).map(e => `<div class="list-item"><strong>${escapeHtml(e.title)}</strong><span class="muted">${formatDate(e.date)} ${escapeHtml(e.time || '')}</span></div>`).join('') || emptyState('Aucun événement perso.')}</article>
        <article class="card"><h3>Journal de bord</h3>${journal.slice(-3).reverse().map(j => `<div class="list-item"><strong>${formatDate(j.date)}</strong><p class="muted">${escapeHtml(j.content || '')}</p></div>`).join('') || emptyState('Pas encore d’entrée de journal.')}</article>
      </section>`;
    $('#claim-mission-btn')?.addEventListener('click', claimMission);
    $$('[data-go]', container).forEach(btn => btn.addEventListener('click', () => app.showPage(btn.dataset.go)));
  },


  async profile(container) {
    const stats = await getGameStats();
    const game = await ensureGameState();
    const cards = await loadRewardCards();
    const title1 = rewardCatalog().find(r=>r.type==='title'&&r.value===game.equipped_title);
    const title2 = rewardCatalog().find(r=>r.type==='title'&&r.value===game.equipped_title_2);
    const theme = rewardCatalog().find(r=>r.type==='theme'&&r.value===game.equipped_theme);
    const animation = rewardCatalog().find(r=>r.type==='animation'&&r.value===game.equipped_animation);
    const companions = activeCompanionCards(game);
    const equippedCards = (game.equipped_cards||[]).map(id=>cards.find(c=>c.id===id)).filter(Boolean);
    const unlockedBadges=stats.badges.filter(b=>b.unlocked);
    const featured=(game.featured_badges||[]).map(t=>unlockedBadges.find(b=>b.title===t)).filter(Boolean);
    const displayBadges=featured.length?featured:unlockedBadges.slice(0,4);
    const resolvedTitles=[title1,title2].filter(Boolean);
    const titleBlock=resolvedTitles.map(t=>`<div class="profile-equip-line"><span>${t.icon||'🏷️'}</span><div><strong>${escapeHtml(t.name)}</strong><small>${escapeHtml(rewardOriginLabel(t))} · ${RARITY[t.rarity]?.label||'Commun'}</small></div></div>`).join('') || `<div class="profile-equip-line"><span>🏷️</span><div><strong>${escapeHtml(game.equipped_title||'Apprenti Organisé')}</strong><small>Titre équipé</small></div></div>`;
    const avatar=escapeHtml(game.avatar||'⚡');
    container.innerHTML = `
      <section class="profile-v49-hero soft-card game-panel"><div class="profile-avatar">${avatar}</div><div class="profile-main"><p class="eyebrow">Profil joueur</p><h2>${app.provider.user.username === 'joueur' ? 'Profil local' : '@' + escapeHtml(app.provider.user.username)}</h2><div class="profile-title-list">${titleBlock}</div></div><div class="profile-level"><strong>Niveau ${stats.level}</strong><span>Prestige ${game.prestige||0}</span><span>${stats.xp} XP</span></div></section>
      <section class="card game-panel"><div class="item-head"><div><p class="eyebrow">Progression globale</p><h3>${stats.xp} XP · boost +${stats.boostPercent||0}%</h3></div><span class="badge teal">Prochain niveau : ${stats.nextLevel} XP</span></div>${progressHtml(stats.levelPercent)}</section>
      <section class="profile-loadout-grid">
        <article class="card profile-loadout"><h3>Identité équipée</h3><div class="profile-equip-line"><span>${theme?.icon||'🎨'}</span><div><strong>${escapeHtml(theme?.name||game.equipped_theme)}</strong><small>Thème · ${escapeHtml(rewardOriginLabel(theme))} · ${RARITY[theme?.rarity]?.label||'Commun'}</small></div></div><div class="profile-equip-line"><span>${animation?.icon||'✨'}</span><div><strong>${escapeHtml(animation?.name||game.equipped_animation)}</strong><small>Animation · ${escapeHtml(rewardOriginLabel(animation))} · ${RARITY[animation?.rarity]?.label||'Commun'}</small></div></div></article>
        <article class="card profile-loadout"><div class="item-head"><h3>Compagnons</h3><span class="badge">${companions.length}/${companionSlotLimit(game)}</span></div><div class="profile-companions">${companions.map(c=>`<div class="profile-companion"><span>${c.icon||companionIcon(c.value)}</span><strong>${escapeHtml(c.name)}</strong><small>${RARITY[c.rarity]?.label||'Commun'}</small></div>`).join('')||'<p class="muted">Aucun compagnon actif.</p>'}</div></article>
      </section>
      <section class="card"><div class="item-head"><div><h3>Cartes équipées</h3><p class="muted">Format compact · jusqu’à 6 cartes.</p></div><span class="badge purple">${equippedCards.length}/6</span></div><div class="profile-card-strip">${equippedCards.map(c=>`<div class="profile-mini-card rarity-${c.rarity}" title="${escapeHtml(c.name)}"><span>${c.icon||'🃏'}</span><small>${escapeHtml(c.name)}</small></div>`).join('')||'<p class="muted">Aucune carte équipée.</p>'}</div></section>
      <section class="card"><div class="item-head"><div><h3>Succès mis en avant</h3><p class="muted">Choisis jusqu’à 4 succès débloqués pour ton futur profil public.</p></div><span class="badge purple">${displayBadges.length}/4</span></div><div class="featured-badges">${displayBadges.map(b=>`<div class="featured-badge"><span>${b.icon}</span><strong>${escapeHtml(b.title)}</strong></div>`).join('')||'<p class="muted">Aucun succès débloqué.</p>'}</div><details class="profile-achievement-picker"><summary>Configurer les succès affichés</summary><div class="badge-picker">${unlockedBadges.map(b=>`<label><input type="checkbox" data-feature-badge="${escapeHtml(b.title)}" ${(game.featured_badges||[]).includes(b.title)?'checked':''}> <span>${b.icon} ${escapeHtml(b.title)}</span></label>`).join('')}</div></details></section>
      <section class="stat-grid"><div class="stat-tile"><strong>${stats.completedTasks}</strong><span>Tâches terminées</span></div><div class="stat-tile"><strong>${stats.objectivesDone}</strong><span>Objectifs réussis</span></div><div class="stat-tile"><strong>${stats.projectsDone}</strong><span>Projets terminés</span></div><div class="stat-tile"><strong>${game.tickets||0}</strong><span>Tickets</span></div><div class="stat-tile"><strong>${(game.unlocked_rewards||[]).length}</strong><span>Récompenses</span></div><div class="stat-tile"><strong>${stats.badges.filter(b=>b.unlocked).length}</strong><span>Succès</span></div></section>
      <section class="card audio-settings-card"><div class="item-head"><div><h3>Identité sonore</h3><p class="muted">Audio V2 local : harmonies, nappes, basse douce et pulsation légère, sans fichier musical externe.</p></div><span class="badge green">Audio V2</span></div><div class="audio-settings-grid"><label class="toggle-row"><input id="audio-enabled" type="checkbox" ${game.audio_settings?.enabled?'checked':''}><span>Activer le son</span></label><label class="toggle-row"><input id="audio-effects" type="checkbox" ${game.audio_settings?.effects?'checked':''}><span>Effets de clic</span></label><label class="toggle-row"><input id="audio-music" type="checkbox" ${game.audio_settings?.music?'checked':''}><span>Ambiance musicale</span></label><label>Volume des effets<input id="audio-effects-volume" type="range" min="0" max="1" step="0.05" value="${game.audio_settings?.effectsVolume??.55}"></label><label>Volume musical<input id="audio-music-volume" type="range" min="0" max="1" step="0.025" value="${game.audio_settings?.musicVolume??.22}"></label><button class="ghost-btn" id="audio-test">Tester le son équipé</button><button class="ghost-btn" id="audio-music-test">Tester l’ambiance musicale</button><p class="muted audio-help">Après activation, clique une fois dans la page pour autoriser la musique si ton navigateur la bloque.</p></div></section>
      <section class="card"><div class="item-head"><div><h3>Avatar</h3><p class="muted">Une icône personnelle distincte de tes compagnons. Elle servira plus tard sur un profil partageable.</p></div></div><div class="avatar-picker">${['⚡','🔥','🌌','🎮','🧠','🦊','🐉','👤'].map(a=>`<button class="avatar-choice ${game.avatar===a?'active':''}" data-avatar="${a}">${a}</button>`).join('')}</div></section>
      <section class="grid-3"><button class="feature-card profile-shortcut" data-go="collection"><span class="badge purple">Collection</span><strong>Inventaire</strong><p class="muted">Équipements et récompenses.</p></button><button class="feature-card profile-shortcut" data-go="qg"><span class="badge teal">QG</span><strong>Configuration</strong><p class="muted">Compagnons et cartes.</p></button><button class="feature-card profile-shortcut" data-go="roles"><span class="badge orange">${escapeHtml(game.role||'user')}</span><strong>Rôles</strong><p class="muted">Accès et privilèges.</p></button></section>`;
    $$('[data-go]', container).forEach(btn => btn.addEventListener('click', () => app.showPage(btn.dataset.go)));
    $$('[data-avatar]',container).forEach(btn=>btn.addEventListener('click',async()=>{let st=await ensureGameState();st.avatar=btn.dataset.avatar;await saveGameState(st);await app.showPage('profile');}));
    $$('[data-feature-badge]',container).forEach(input=>input.addEventListener('change',async()=>{let st=await ensureGameState();const selected=$$('[data-feature-badge]:checked',container).map(x=>x.dataset.featureBadge).slice(0,4);if($$('[data-feature-badge]:checked',container).length>4){input.checked=false;return showToast('Maximum 4 succès.');}st.featured_badges=selected;await saveGameState(st);await app.showPage('profile');}));
    const saveAudio=async()=>{let st=await ensureGameState();st.audio_settings={enabled:$('#audio-enabled')?.checked||false,effects:$('#audio-effects')?.checked||false,music:$('#audio-music')?.checked||false,effectsVolume:Number($('#audio-effects-volume')?.value||.55),musicVolume:Number($('#audio-music-volume')?.value||.22)};await saveGameState(st);OptimizeAudio.configure(st.audio_settings,st.equipped_theme);};
    ['audio-enabled','audio-effects','audio-music','audio-effects-volume','audio-music-volume'].forEach(id=>$('#'+id)?.addEventListener('change',saveAudio));
    $('#audio-test')?.addEventListener('click',()=>OptimizeAudio.playClick(game.equipped_animation||'classic'));
    $('#audio-music-test')?.addEventListener('click',async()=>{await OptimizeAudio.testMusic(game.equipped_theme||'classic');showToast('Ambiance musicale lancée.');});
  },
  async day(container) {
    const tasks = await app.load('tasks');
    const todayDone = tasks.filter(t => t.is_day_task && t.completed && (t.completed_at || '').slice(0,10) === todayISO());
    const active = tasks.filter(t => t.is_day_task && !t.completed);
    const total = active.length + todayDone.length;
    const percent = total ? todayDone.length / total * 100 : 0;
    container.innerHTML = `<section class="card"><h3>Progression du jour</h3>${progressHtml(percent)}</section><section class="split"><article class="card form-card"><h3>Ajouter une tâche du jour</h3><form id="day-form" class="form-grid"><label>Tâche<input name="title" required placeholder="ex : relire mon plan de Grand Oral"></label><label>Catégorie<select name="category">${categoryOptions(OPTIONS.taskCategory)}</select></label><button class="primary-btn">Ajouter</button></form></article><article class="card"><h3>Tâches du jour</h3><div class="list">${active.length ? active.map(t => `<div class="list-item"><div class="item-head"><strong>${escapeHtml(t.title)}</strong><div class="item-actions"><button class="mini-btn" data-done="${t.id}">Valider</button><button class="mini-btn" data-delete="${t.id}">Supprimer</button></div></div>${badge(t.category)}</div>`).join('') : emptyState('Ta journée est vide.')}</div></article></section>`;
    $('#day-form').addEventListener('submit', async e => { e.preventDefault(); await app.create('tasks', { title:e.target.title.value, category:e.target.category.value, is_day_task:true, completed:false, due_date: todayISO() }); showToast('Tâche ajoutée.'); await app.showPage('day'); });
    $$('[data-done]', container).forEach(btn => btn.addEventListener('click', async () => { await app.update('tasks', btn.dataset.done, { completed:true, completed_at:new Date().toISOString() }); confetti(); showToast('Objectif du jour validé.'); await app.showPage('day'); }));
    $$('[data-delete]', container).forEach(btn => btn.addEventListener('click', async () => { await app.remove('tasks', btn.dataset.delete); await app.showPage('day'); }));
  },

  async checklist(container) {
    const tasks = await app.load('tasks');
    const active = tasks.filter(t => !t.completed && !t.is_day_task);
    const done = tasks.filter(t => t.completed && !t.is_day_task).sort((a,b) => String(b.completed_at || '').localeCompare(String(a.completed_at || '')));
    const grouped = OPTIONS.taskCategory.map(cat => ({ cat, rows: active.filter(t => t.category === cat) })).filter(g => g.rows.length);
    container.innerHTML = `<section class="split"><article class="card form-card"><h3>Nouvelle tâche</h3><form id="task-form" class="form-grid"><label>Tâche<input name="title" required></label><label>Catégorie<select name="category">${categoryOptions(OPTIONS.taskCategory)}</select></label><button class="primary-btn">Ajouter</button></form></article><article class="card"><h3>Tâches actives</h3>${grouped.length ? grouped.map(g => `<div class="category-section"><div class="category-title"><span>${escapeHtml(labelOf(g.cat))}</span><span>${g.rows.length}</span></div>${g.rows.map(t => `<div class="list-item"><div class="item-head"><strong>${escapeHtml(t.title)}</strong><div class="item-actions"><button class="mini-btn" data-check="${t.id}">Cocher</button><button class="mini-btn" data-delete="${t.id}">Supprimer</button></div></div></div>`).join('')}</div>`).join('') : emptyState('Aucune tâche active.')}</article></section><section class="card"><h3>Historique des tâches terminées</h3><div class="list">${done.slice(0,30).map(t => `<div class="list-item"><strong>${escapeHtml(t.title)}</strong><div class="meta-row">${badge(t.category,'green')}<span>${formatDateTime(t.completed_at)}</span></div></div>`).join('') || emptyState('Aucune tâche terminée.')}</div></section>`;
    $('#task-form').addEventListener('submit', async e => { e.preventDefault(); await app.create('tasks', { title:e.target.title.value, category:e.target.category.value, is_day_task:false, completed:false }); e.target.reset(); await app.showPage('checklist'); });
    $$('[data-check]', container).forEach(btn => btn.addEventListener('click', async () => { await app.update('tasks', btn.dataset.check, { completed:true, completed_at:new Date().toISOString() }); confetti(); await app.showPage('checklist'); }));
    $$('[data-delete]', container).forEach(btn => btn.addEventListener('click', async () => { await app.remove('tasks', btn.dataset.delete); await app.showPage('checklist'); }));
  },

  async planning(container) {
    const events = await app.load('events');
    const editingId = app.editing.events;
    const editing = events.find(e => String(e.id) === String(editingId));
    container.innerHTML = `<section class="split"><article class="card form-card"><h3>${editing ? 'Modifier le créneau' : 'Ajouter un créneau'}</h3><form id="event-form" class="form-grid"><label>Titre<input name="title" required value="${escapeHtml(editing?.title || '')}"></label><label>Catégorie<select name="category">${categoryOptions(OPTIONS.planCategory, editing?.category || 'autre')}</select></label><label>Début<input name="start" type="datetime-local" required value="${escapeHtml(toDateTimeLocal(editing?.start || currentDateTimeLocal()))}"></label><label>Fin<input name="end" type="datetime-local" required value="${escapeHtml(toDateTimeLocal(editing?.end || currentDateTimeLocal()))}"></label><label>Notes<textarea name="notes">${escapeHtml(editing?.notes || '')}</textarea></label><div class="form-actions"><button class="primary-btn">${editing ? 'Enregistrer' : 'Ajouter'}</button>${editing ? '<button class="ghost-btn" type="button" id="cancel-event">Annuler</button>' : ''}</div></form></article><article class="card"><h3>Mes créneaux</h3><div class="list">${events.length ? events.sort((a,b) => new Date(a.start)-new Date(b.start)).map(e => `<div class="list-item"><div class="item-head"><strong>${escapeHtml(e.title)}</strong><div class="item-actions"><button class="mini-btn" data-edit-event="${e.id}">Modifier</button><button class="mini-btn" data-delete-event="${e.id}">Supprimer</button></div></div><div class="meta-row">${badge(e.category)}<span>${formatDateTime(e.start)} → ${formatDateTime(e.end)}</span></div>${e.notes ? `<p class="muted">${escapeHtml(e.notes)}</p>` : ''}</div>`).join('') : emptyState('Aucun créneau.')}</div></article></section><section class="card calendar-wrap"><div id="calendar"></div></section>`;
    $('#event-form').addEventListener('submit', async e => { e.preventDefault(); const payload = { title:e.target.title.value, category:e.target.category.value, color: colorFor(e.target.category.value), start:new Date(e.target.start.value).toISOString(), end:new Date(e.target.end.value).toISOString(), notes:e.target.notes.value }; if (editing) { await app.update('events', editing.id, payload); app.editing.events = null; } else await app.create('events', payload); showToast('Planning enregistré.'); await app.showPage('planning'); });
    $('#cancel-event')?.addEventListener('click', async () => { app.editing.events = null; await app.showPage('planning'); });
    $$('[data-edit-event]', container).forEach(btn => btn.addEventListener('click', async () => { app.editing.events = btn.dataset.editEvent; await app.showPage('planning'); }));
    $$('[data-delete-event]', container).forEach(btn => btn.addEventListener('click', async () => { if (!confirm('Supprimer ce créneau ?')) return; await app.remove('events', btn.dataset.deleteEvent); showToast('Créneau supprimé.'); await app.showPage('planning'); }));
    setTimeout(() => initCalendar(events), 0);
  },

  async projects(container) { return renderGenericPage(container, configs.projects); },
  async objectives(container) { return renderGenericPage(container, configs.objectives); },
  async homework(container) { return renderGenericPage(container, configs.homework); },
  async ideas(container) { return renderGenericPage(container, configs.ideas); },
  async budget(container) { await renderBudget(container); },
  async deadlines(container) { return renderGenericPage(container, configs.deadlines); },
  async courses(container) { return renderGenericPage(container, configs.courses); },
  async documents(container) { return renderGenericPage(container, configs.documents); },
  async sites(container) { return renderGenericPage(container, configs.sites); },
  async journal(container) { return renderGenericPage(container, configs.journal); },
  async purchases(container) { return renderGenericPage(container, configs.purchases); },
  async skills(container) { return renderGenericPage(container, configs.skills); },
  async contacts(container) { return renderGenericPage(container, configs.contacts); },
  async creative(container) { return renderGenericPage(container, configs.creative); },
  async agenda(container) { return renderGenericPage(container, configs.agenda); },
  async inventory(container) { return renderGenericPage(container, configs.inventory); },

  async revisions(container) {
    const [subjects, topics] = await Promise.all([app.load('subjects'), app.load('topics')]);
    container.innerHTML = `<section class="split"><article class="card form-card"><h3>Ajouter une matière</h3><form id="subject-form" class="form-grid"><label>Matière<input name="title" required placeholder="Maths, physique, philo..."></label><label>Description<textarea name="description"></textarea></label><button class="primary-btn">Ajouter</button></form><hr><h3>Ajouter un thème</h3><form id="topic-form" class="form-grid"><label>Matière<select name="subject_id">${subjects.map(s => `<option value="${s.id}">${escapeHtml(s.title)}</option>`).join('')}</select></label><label>Thème<input name="title" required></label><label>Statut<select name="status">${optionList(OPTIONS.revisionStatus)}</select></label><button class="primary-btn" ${subjects.length ? '' : 'disabled'}>Ajouter le thème</button></form></article><article class="card"><h3>Mes révisions</h3>${subjects.length ? subjects.map(s => revisionSubjectCard(s, topics.filter(t => t.subject_id === s.id))).join('') : emptyState('Ajoute une matière pour commencer.')}</article></section>`;
    $('#subject-form').addEventListener('submit', async e => { e.preventDefault(); await app.create('subjects', { title:e.target.title.value, description:e.target.description.value }); await app.showPage('revisions'); });
    $('#topic-form').addEventListener('submit', async e => { e.preventDefault(); await app.create('topics', { subject_id:e.target.subject_id.value, title:e.target.title.value, status:e.target.status.value }); await app.showPage('revisions'); });
    $$('[data-topic-status]', container).forEach(sel => sel.addEventListener('change', async () => { await app.update('topics', sel.dataset.topicStatus, { status: sel.value }); await app.showPage('revisions'); }));
    $$('[data-delete-topic]', container).forEach(btn => btn.addEventListener('click', async () => { await app.remove('topics', btn.dataset.deleteTopic); await app.showPage('revisions'); }));
    $$('[data-delete-subject]', container).forEach(btn => btn.addEventListener('click', async () => { if (!confirm('Supprimer cette matière et ses thèmes ?')) return; await app.remove('subjects', btn.dataset.deleteSubject); await app.showPage('revisions'); }));
  },


  async collection(container) {
    const state = await ensureGameState();
    const stats = await getGameStats();
    const grouped = ['theme','title','animation'].map(type => ({ type, items: rewardCatalog().filter(r => r.type === type) }));
    container.innerHTML = `<section class="hero soft-card game-panel"><p class="eyebrow">Inventaire de récompenses</p><h3>${state.tickets || 0} tickets · ${rewardCatalog().filter(item => (state.unlocked_rewards || []).includes(item.id)).length}/${rewardCatalog().length} récompenses</h3><p class="muted">Équipe tes skins, titres et animations. Les badges restent affichés dans le profil.</p></section>
    ${grouped.map(group => `<section class="card"><div class="item-head"><h3>${typeLabel(group.type)}s</h3><span class="badge">${group.items.filter(i => (state.unlocked_rewards || []).includes(i.id)).length}/${group.items.length}</span></div><div class="reward-grid">${group.items.map(item => rewardCard(item, state, 'collection')).join('')}</div></section>`).join('')}
    <section class="card"><h3>Badges</h3>${badgeGrid(stats)}</section>`;
    $$('[data-equip-reward]', container).forEach(btn => btn.addEventListener('click', () => equipReward(btn.dataset.equipReward)));
  },

  async quests(container) {
    const stats = await getGameStats();
    const state = await ensureGameState();
    const quests = dailyQuestDefinitions(stats);
    const claimed = state.claimed_daily_date === todayISO() ? (state.claimed_daily_ids || []) : [];
    container.innerHTML = `<section class="hero soft-card game-panel"><p class="eyebrow">Quêtes quotidiennes</p><h3>Missions du jour</h3><p class="muted">Termine des actions concrètes dans Optimize pour gagner des tickets. Reset chaque jour.</p></section><section class="reward-grid">${quests.map(q => `<article class="reward-card ${q.done ? 'owned' : ''}"><div class="item-head"><div><p class="eyebrow">Quête quotidienne</p><h3>${escapeHtml(q.title)}</h3></div>${q.done ? badge('Validée','green') : badge('À faire')}</div><p class="muted">${escapeHtml(q.desc)}</p><p><strong>Récompense :</strong> +${q.tickets} ticket(s)</p><button class="primary-btn" data-claim-daily="${q.id}" ${!q.done || claimed.includes(q.id) ? 'disabled' : ''}>${claimed.includes(q.id) ? 'Récupérée' : 'Récupérer'}</button></article>`).join('')}</section>`;
    $$('[data-claim-daily]', container).forEach(btn => btn.addEventListener('click', () => claimDailyQuest(btn.dataset.claimDaily)));
  },

  async gacha(container) {
    const state = await ensureGameState();
    const canPull = Number(state.tickets || 0) >= 3;
    container.innerHTML = `<section class="hero soft-card game-panel gacha-hero"><p class="eyebrow">Gacha gratuit</p><h3>${state.tickets || 0} tickets disponibles</h3><p class="muted">Un tirage coûte 3 tickets. Aucun argent réel : tu gagnes les tickets en montant de niveau et en validant des quêtes.</p><button class="primary-btn big-action" id="gacha-pull" ${canPull ? '' : 'disabled'}>Tirage · 3 tickets</button></section><section class="grid-2"><article class="card"><h3>Taux de rareté</h3><div class="list">${Object.entries(RARITY).map(([k,v]) => `<div class="list-item"><span>${rarityBadge(k)}</span><strong>${v.weight}%</strong></div>`).join('')}</div></article><article class="card"><h3>Objets possibles</h3><p class="muted">Thèmes, titres de profil et animations de réussite.</p></article></section>`;
    $('#gacha-pull')?.addEventListener('click', async () => {
      let s = await ensureGameState();
      if (Number(s.tickets || 0) < 3) return showToast('Pas assez de tickets.');
      const reward = weightedRandomReward(s.unlocked_rewards || []);
      s.tickets = Number(s.tickets || 0) - 3;
      if (!reward) { await saveGameState(s, 'Tous les objets du gacha sont déjà débloqués.'); showToast('Collection déjà complète.'); return app.showPage('gacha'); }
      await saveGameState(s);
      await unlockReward(reward, 'Tirage gacha :');
      showToast(`Tu as obtenu : ${reward.name} !`);
      await app.showPage('gacha');
    });
  },

  async shop(container) {
    const state = await ensureGameState();
    const shopItems = rewardCatalog().filter(r => !r.starter).sort((a,b) => a.price - b.price);
    container.innerHTML = `<section class="hero soft-card game-panel"><p class="eyebrow">Boutique gratuite</p><h3>${state.tickets || 0} tickets</h3><p class="muted">Achète directement certains skins, titres ou animations. Aucun paiement réel.</p></section><section class="reward-grid">${shopItems.map(item => rewardCard(item, state, 'shop')).join('')}</section>`;
    $$('[data-buy-reward]', container).forEach(btn => btn.addEventListener('click', async () => {
      const reward = rewardById(btn.dataset.buyReward); let s = await ensureGameState();
      if (!reward) return;
      if ((s.unlocked_rewards || []).includes(reward.id)) return showToast('Déjà obtenu.');
      if (Number(s.tickets || 0) < Number(reward.price || 0)) return showToast('Pas assez de tickets.');
      s.tickets = Number(s.tickets || 0) - Number(reward.price || 0);
      await saveGameState(s);
      await unlockReward(reward, 'Achat boutique :');
      await app.showPage('shop');
    }));
  },

  async notifications(container) {
    let state = await ensureGameState();
    const notes = state.notifications || [];
    container.innerHTML = `<section class="hero soft-card game-panel"><p class="eyebrow">Centre de notifications</p><h3>${notes.filter(n=>!n.read).length} non lue(s)</h3><p class="muted">Récompenses, quêtes, tickets, niveaux et événements importants.</p><button class="ghost-btn" id="mark-all-read">Tout marquer comme lu</button></section><section class="card"><h3>Notifications</h3><div class="list">${notes.length ? notes.map(n => `<div class="list-item ${n.read ? '' : 'notification-unread'}"><div class="item-head"><strong>${escapeHtml(n.text)}</strong>${n.read ? badge('Lu') : badge('Nouveau','green')}</div><p class="muted">${formatDateTime(n.date)}</p></div>`).join('') : emptyState('Aucune notification pour l’instant.')}</div></section>`;
    $('#mark-all-read')?.addEventListener('click', async () => { state.notifications = notes.map(n => ({ ...n, read:true })); await saveGameState(state); await app.showPage('notifications'); });
  },

  async seasons(container) {
    const stats = await getGameStats();
    const season = currentSeason(stats);
    container.innerHTML = `<section class="hero soft-card game-panel"><p class="eyebrow">Saison active</p><h3>${escapeHtml(season.name)}</h3><p class="muted">${escapeHtml(season.desc)}</p></section><section class="card"><div class="item-head"><div><h3>Progression de saison</h3><p class="muted">Objectif : rester régulier et avancer sur les vrais sujets.</p></div><span class="badge orange">${season.points}/${season.target}</span></div>${progressHtml(season.percent)}</section><section class="grid-3"><article class="feature-card"><span class="badge teal">Récompense 25%</span><strong>+2 tickets</strong><p class="muted">À débloquer plus tard.</p></article><article class="feature-card"><span class="badge purple">Récompense 60%</span><strong>Titre spécial</strong><p class="muted">Saison Bac Mode.</p></article><article class="feature-card"><span class="badge orange">Récompense 100%</span><strong>Skin saison</strong><p class="muted">Récompense finale.</p></article></section>`;
  },

  async backups(container) {
    renderBackupsPage(container);
  },

  async settings(container) {
    container.innerHTML = `<section class="card"><h3>Paramètres</h3><div class="list"><div class="list-item"><strong>Mode personnel</strong><p class="muted">Optimize fonctionne sans compte et sans connexion.</p></div><div class="list-item"><strong>Stockage</strong><p class="muted">Les données sont enregistrées uniquement dans le navigateur utilisé.</p></div><div class="list-item"><strong>Clé locale</strong><p class="muted">optimize_personal_v4_4</p></div><div class="list-item"><strong>Sauvegardes</strong><p class="muted">Utilise Profil → Sauvegardes pour exporter ou importer un fichier JSON.</p></div><div class="list-item"><strong>Univers de progression</strong><p class="muted">Collection, gacha, boutique, quêtes quotidiennes, titres, cartes, compagnons, thèmes saisonniers et animations visuelles sont conservés.</p></div></div></section>`;
  }
};

function revisionSubjectCard(subject, rows) {
  const done = rows.filter(t => t.status === 'completed').length;
  const inProgress = rows.filter(t => t.status === 'in_progress').length;
  const percent = rows.length ? (done + inProgress * 0.5) / rows.length * 100 : 0;
  return `<div class="list-item"><div class="item-head"><strong>${escapeHtml(subject.title)}</strong><button class="mini-btn" data-delete-subject="${subject.id}">Supprimer</button></div>${subject.description ? `<p class="muted">${escapeHtml(subject.description)}</p>` : ''}${progressHtml(percent)}<div class="list">${rows.map(t => `<div class="list-item"><div class="item-head"><strong>${escapeHtml(t.title)}</strong><button class="mini-btn" data-delete-topic="${t.id}">Supprimer</button></div><select data-topic-status="${t.id}">${optionList(OPTIONS.revisionStatus, t.status)}</select></div>`).join('') || '<p class="muted">Aucun thème.</p>'}</div></div>`;
}

function initCalendar(rows) {
  const el = $('#calendar'); if (!el || !window.FullCalendar) return;
  const calendar = new FullCalendar.Calendar(el, {
    initialView: 'timeGridWeek', locale: 'fr', firstDay: 1, height: 'auto', allDaySlot: false,
    slotMinTime: '00:00:00', slotMaxTime: '24:00:00', nowIndicator: true, editable: true, selectable: true,
    headerToolbar: { left: 'prev,next today', center: 'title', right: 'timeGridWeek,timeGridDay' },
    events: rows.map(e => ({ id:e.id, title:e.title, start:e.start, end:e.end, backgroundColor:e.color || colorFor(e.category), borderColor:e.color || colorFor(e.category), extendedProps:{ category:e.category, notes:e.notes } })),
    select(info) { app.editing.events = null; const form = $('#event-form'); if (form) { form.start.value = toDateTimeLocal(info.start); form.end.value = toDateTimeLocal(info.end); form.title.focus(); } },
    eventClick(info) { app.editing.events = info.event.id; app.showPage('planning'); },
    async eventDrop(info) { await app.update('events', info.event.id, { start: info.event.start.toISOString(), end: info.event.end?.toISOString() || info.event.start.toISOString() }); showToast('Créneau déplacé.'); },
    async eventResize(info) { await app.update('events', info.event.id, { start: info.event.start.toISOString(), end: info.event.end.toISOString() }); showToast('Durée modifiée.'); }
  });
  calendar.render(); app.calendar = calendar;
}

const configs = {
  projects: { table:'projects', formTitle:'Nouveau projet', listTitle:'Mes projets', subtitle:'Suis tes projets généraux.', fields:[
    {name:'title', label:'Nom du projet'}, {name:'status', label:'Statut', type:'select', options:OPTIONS.projectStatus, default:'active'}, {name:'progress', label:'Avancement %', type:'number', min:0, max:100, default:0}, {name:'description', label:'Description', type:'textarea'}, {name:'notes', label:'Notes d’évolution', type:'textarea'}], card:(item, fields)=>`${genericCard(item, fields)}${progressHtml(item.progress || 0)}` },
  objectives: { table:'objectives', formTitle:'Nouvel objectif / quête', listTitle:'Objectifs / Quêtes', subtitle:'Objectifs du jour, semaine, mois ou long terme.', fields:[
    {name:'title', label:'Objectif'}, {name:'scope', label:'Période', type:'select', options:OPTIONS.objectiveScope, default:'jour'}, {name:'priority', label:'Priorité', type:'select', options:OPTIONS.priority, default:'moyenne'}, {name:'status', label:'Statut', type:'select', options:OPTIONS.objectiveStatus, default:'not_started'}, {name:'deadline', label:'Deadline', type:'date'}, {name:'progress', label:'Progression %', type:'number', min:0, max:100, default:0}, {name:'description', label:'Description', type:'textarea'}], onSaved: payload => { if (payload.status === 'done') { confetti(); showToast('Mission accomplie · XP gagné !'); } }, card:(item, fields)=>`${genericCard(item, fields)}${progressHtml(item.status === 'done' ? 100 : item.progress || 0)}${item.status !== 'done' ? `<button class="mini-btn mission-complete" data-complete-objective="${item.id}">Valider la quête</button>` : `<span class="badge green">Mission accomplie</span>`}` },
  homework: { table:'homework', formTitle:'Nouveau devoir', listTitle:'Devoirs', fields:[
    {name:'subject', label:'Matière'}, {name:'title', label:'Travail à faire'}, {name:'due_date', label:'Date limite', type:'date'}, {name:'urgency', label:'Urgence', type:'select', options:OPTIONS.priority, default:'moyenne'}, {name:'estimated_time', label:'Temps estimé'}, {name:'status', label:'Statut', type:'select', options:OPTIONS.workStatus, default:'todo'}, {name:'notes', label:'Notes', type:'textarea'}] },
  ideas: { table:'ideas', formTitle:'Nouvelle idée', listTitle:'Carnet d’idées', fields:[
    {name:'title', label:'Titre'}, {name:'category', label:'Catégorie', type:'category', options:['youtube','montage','dessin','site','projet','cours','autre'], default:'autre'}, {name:'status', label:'Statut', type:'select', options:OPTIONS.ideaStatus, default:'brute'}, {name:'pinned', label:'Épingler', type:'checkbox'}, {name:'content', label:'Idée / notes', type:'textarea'}] },
  deadlines: { table:'deadlines', formTitle:'Nouvelle échéance', listTitle:'Examens et échéances', fields:[
    {name:'title', label:'Nom'}, {name:'category', label:'Catégorie', type:'category', options:['examen','oral','rendu','concours','administratif','autre'], default:'examen'}, {name:'datetime', label:'Date et heure', type:'datetime-local'}, {name:'importance', label:'Importance', type:'select', options:OPTIONS.priority, default:'haute'}, {name:'preparation', label:'À préparer avant', type:'textarea'}, {name:'notes', label:'Notes', type:'textarea'}], card:(item, fields)=>`${genericCard(item, fields)}<p class="muted">${item.datetime ? `Compte à rebours : J${daysUntil(item.datetime) >= 0 ? '-' + daysUntil(item.datetime) : '+' + Math.abs(daysUntil(item.datetime))}` : 'Aucune date.'}</p>` },
  courses: { table:'course_followups', formTitle:'Suivi de cours', listTitle:'Mes cours', fields:[
    {name:'subject', label:'Matière'}, {name:'last_lesson', label:'Dernier cours vu'}, {name:'catchup', label:'Cours à rattraper', type:'textarea'}, {name:'exercises', label:'Exercices à refaire', type:'textarea'}, {name:'understanding', label:'Compréhension', type:'select', options:OPTIONS.understanding, default:'moyen'}, {name:'notes', label:'Notes importantes', type:'textarea'}] },
  documents: { table:'documents', formTitle:'Nouveau document', listTitle:'Documents à préparer', fields:[
    {name:'title', label:'Document'}, {name:'category', label:'Catégorie'}, {name:'status', label:'Statut', type:'select', options:OPTIONS.documentStatus, default:'a_faire'}, {name:'deadline', label:'Deadline', type:'date'}, {name:'link', label:'Lien vers fichier', type:'url'}, {name:'notes', label:'Notes', type:'textarea'}] },
  sites: { table:'site_links', formTitle:'Nouveau site', listTitle:'Mes sites / Portail personnel', fields:[
    {name:'title', label:'Nom du site'}, {name:'url', label:'Lien', type:'url'}, {name:'category', label:'Catégorie', type:'category', options:['revisions','site','youtube','code','ecole','projet','autre'], default:'site'}, {name:'pinned', label:'Épingler sur l’accueil', type:'checkbox', default:true}, {name:'description', label:'Description', type:'textarea'}], empty:'Ajoute ton premier site pour construire ton hub. Par défaut, les nouveaux sites sont épinglés sur l’accueil.', card:(item, fields)=>`<div class="item-head"><strong>${escapeHtml(item.title || 'Sans titre')}</strong><div class="item-actions"><button class="mini-btn" data-edit="${item.id}">Modifier</button><button class="mini-btn" data-delete="${item.id}">Supprimer</button></div></div><div class="meta-row">${badge(item.category)}${item.pinned ? badge('Épinglé','green') : ''}</div>${item.description ? `<p class="muted">${escapeHtml(item.description)}</p>` : ''}<div class="form-actions"><a class="primary-btn" href="${escapeHtml(item.url)}" target="_blank" rel="noopener">Ouvrir le site</a></div>` },
  journal: { table:'progress_journal', formTitle:'Nouvelle entrée', listTitle:'Journal de progression', fields:[
    {name:'date', label:'Date', type:'date', default:todayISO()}, {name:'category', label:'Catégorie', type:'category', options:['cours','projet','sport','perso','site','autre'], default:'cours'}, {name:'mood', label:'Humeur', type:'select', options:OPTIONS.mood, default:'bien'}, {name:'content', label:'Ce que j’ai fait', type:'textarea'}] },
  purchases: { table:'purchases', formTitle:'Nouvel achat', listTitle:'Liste d’achats', fields:[
    {name:'title', label:'À acheter'}, {name:'category', label:'Catégorie', type:'category', options:['cours','perso','sport','tech','vetements','autre'], default:'perso'}, {name:'estimated_price', label:'Prix estimé', type:'number', min:0, default:0}, {name:'priority', label:'Priorité', type:'select', options:OPTIONS.priority, default:'moyenne'}, {name:'status', label:'Statut', type:'select', options:OPTIONS.purchaseStatus, default:'a_acheter'}, {name:'notes', label:'Notes', type:'textarea'}] },
  skills: { table:'skills', formTitle:'Nouvelle compétence', listTitle:'Compétences', fields:[
    {name:'title', label:'Compétence'}, {name:'category', label:'Catégorie', type:'category', options:['code','cours','oral','dessin','sport','organisation','autre'], default:'code'}, {name:'level', label:'Niveau actuel', type:'select', options:OPTIONS.level, default:'debutant'}, {name:'progress', label:'Progression %', type:'number', min:0, max:100, default:0}, {name:'objective', label:'Objectif', type:'textarea'}, {name:'actions', label:'Actions à faire', type:'textarea'}, {name:'notes', label:'Notes', type:'textarea'}], card:(item, fields)=>`${genericCard(item, fields)}${progressHtml(item.progress || 0)}` },
  contacts: { table:'contacts', formTitle:'Nouveau contact', listTitle:'Contacts importants', fields:[
    {name:'name', label:'Nom'}, {name:'role', label:'Rôle'}, {name:'email', label:'Email', type:'email'}, {name:'phone', label:'Téléphone'}, {name:'category', label:'Catégorie', type:'category', options:['ecole','perso','sport','projet','administratif','autre'], default:'autre'}, {name:'notes', label:'Notes', type:'textarea'}], card:(item, fields)=>`<div class="item-head"><strong>${escapeHtml(item.name || 'Sans nom')}</strong><div class="item-actions"><button class="mini-btn" data-edit="${item.id}">Modifier</button><button class="mini-btn" data-delete="${item.id}">Supprimer</button></div></div><div class="meta-row">${badge(item.category)}${item.role ? badge(item.role) : ''}</div><p>${item.email ? `<a href="mailto:${escapeHtml(item.email)}">${escapeHtml(item.email)}</a>` : ''}${item.phone ? `<br><a href="tel:${escapeHtml(item.phone)}">${escapeHtml(item.phone)}</a>` : ''}</p>${item.notes ? `<p class="muted">${escapeHtml(item.notes)}</p>` : ''}` },
  creative: { table:'creative_projects', formTitle:'Nouveau projet créatif', listTitle:'Projets créatifs', fields:[
    {name:'title', label:'Titre'}, {name:'type', label:'Type', type:'category', options:['youtube','montage','dessin','site','code','amis','autre'], default:'youtube'}, {name:'status', label:'Statut', type:'select', options:OPTIONS.creativeStatus, default:'idee'}, {name:'idea', label:'Idée de départ', type:'textarea'}, {name:'steps', label:'Étapes à faire', type:'textarea'}, {name:'link', label:'Lien', type:'url'}, {name:'last_modified', label:'Dernière modification', type:'date', default:todayISO()}, {name:'notes', label:'Notes', type:'textarea'}] },
  agenda: { table:'personal_events', formTitle:'Nouvel événement', listTitle:'Agenda perso', fields:[
    {name:'title', label:'Événement'}, {name:'date', label:'Date', type:'date'}, {name:'time', label:'Heure', type:'time'}, {name:'location', label:'Lieu'}, {name:'category', label:'Catégorie', type:'category', options:['sport','amis','famille','ecole','perso','autre'], default:'perso'}, {name:'notes', label:'Notes', type:'textarea'}] },
  inventory: { table:'inventory_items', formTitle:'Nouvel objet', listTitle:'Inventaire matériel', fields:[
    {name:'name', label:'Objet'}, {name:'category', label:'Catégorie', type:'category', options:['tech','cours','sport','dessin','maison','autre'], default:'tech'}, {name:'condition', label:'État', type:'select', options:OPTIONS.condition, default:'bon'}, {name:'location', label:'Lieu'}, {name:'estimated_price', label:'Prix approximatif', type:'number', min:0, default:0}, {name:'purchase_date', label:'Date d’achat', type:'date'}, {name:'status', label:'Statut', type:'select', options:OPTIONS.inventoryStatus, default:'utilise'}, {name:'notes', label:'Notes', type:'textarea'}], titleField:'name' }
};

async function renderBudget(container) {
  const rows = await app.load('budget_entries');
  const income = rows.filter(r => r.type === 'income').reduce((s,r) => s + Number(r.amount || 0), 0);
  const expense = rows.filter(r => r.type === 'expense').reduce((s,r) => s + Number(r.amount || 0), 0);
  await renderGenericPage(container, {
    table:'budget_entries', formTitle:'Nouvelle opération', listTitle:`Solde estimé : ${(income - expense).toFixed(2)} €`, subtitle:`Revenus : ${income.toFixed(2)} € — Dépenses : ${expense.toFixed(2)} €`, fields:[
      {name:'title', label:'Nom'}, {name:'type', label:'Type', type:'select', options:OPTIONS.budgetType, default:'expense'}, {name:'category', label:'Catégorie', type:'category', options:['nourriture','transport','sorties','abonnements','materiel','autre'], default:'autre'}, {name:'amount', label:'Montant', type:'number', min:0, default:0}, {name:'date', label:'Date', type:'date', default:todayISO()}, {name:'notes', label:'Notes', type:'textarea'}]
  });
}


function cardView(card, state, mode='cards') {
  const owned = (state.unlocked_cards || []).includes(card.id);
  const equipped = (state.equipped_cards || []).includes(card.id);
  const boost = getCardBoost(card, state);
  return `<article class="reward-card card-collectible ${owned ? 'owned' : 'locked'} ${RARITY[card.rarity]?.className || ''}" data-card-state="${equipped ? 'equipped' : owned ? 'owned' : 'locked'}" data-card-rarity="${escapeHtml(card.rarity || 'common')}" data-card-name="${escapeHtml(String(card.name || '').toLowerCase())}">
    <div class="card-art"><span>${escapeHtml(card.icon || '🃏')}</span></div>
    <div class="item-head"><div><p class="eyebrow">Carte · ${escapeHtml(card.category || 'collection')}</p><h3>${escapeHtml(owned ? card.name : 'Carte inconnue')}</h3></div>${rarityBadge(card.rarity)}</div>
    <p class="muted">${escapeHtml(owned ? (card.description || '') : (card.condition_hint || 'Condition inconnue.'))}</p>
    <div class="origin-line"><span>Origine</span><strong>${escapeHtml(rewardOriginLabel(card))}</strong>${state.unlockedAt?.[card.id] ? `<small>Débloquée le ${escapeHtml(new Date(state.unlockedAt[card.id]).toLocaleDateString('fr-FR'))}</small>` : ''}</div>
    ${card.boost_value ? `<div class="boost-line">${card.rarity === 'legendary' ? 'Boost saison' : ['secret','ancestral','transcendent','celestial','temporary','admin'].includes(card.rarity) ? 'Boost permanent' : 'Boost actif'} : +${card.boost_value}% XP${boost ? ` · actif +${boost}%` : ''}</div>` : ''}
    <div class="meta-row">${owned ? badge(equipped ? 'Équipée' : 'Débloquée', equipped ? 'green' : '') : badge('Verrouillée')}</div>
    ${owned ? `<button class="mini-btn" data-equip-card="${card.id}">${equipped ? 'Retirer' : 'Équiper'}</button>${card.rarity === 'legendary' && card.boost_value ? `<button class="mini-btn" data-reactivate-card="${card.id}">Activer boost saison · ${LEGENDARY_REACTIVATE_COST} tickets</button>` : ''}` : ''}
  </article>`;
}
function activeCompanionCards(state) {
  return (state.equipped_companions || []).map(rewardById).filter(Boolean);
}
function companionBubbleText(companions) {
  if (!companions.length) return 'Aucun compagnon actif.';
  if (companions.length === 1) return companions[0].phrase || 'Prêt pour la prochaine mission.';
  const names = companions.map(c => c.name).join(' + ');
  return `${names} discutent dans le QG : "On garde le cap, mission par mission."`;
}
async function renderQG(container) {
  const stats = await getGameStats();
  const state = await ensureGameState();
  const companions = activeCompanionCards(state);
  const season = currentSeason(stats);
  container.innerHTML = `<section class="hero soft-card game-panel qg-hero"><p class="eyebrow">QG personnel</p><h3>Base niveau ${stats.level}</h3><p class="muted">Ton bureau évolutif : progression, compagnons, saison active, tickets et mission du jour.</p></section>
    <section class="qg-room card">
      <div class="qg-screen"><p class="eyebrow">Système</p><h3>${stats.xp} XP · +${stats.boostPercent || 0}% boost</h3>${progressHtml(stats.levelPercent)}</div>
      <div class="qg-desk">${companions.map(c => `<div class="pet-avatar pet-${escapeHtml(c.value)}" title="${escapeHtml(c.name)}"><span>${companionIcon(c.value)}</span><small>${escapeHtml(c.name)}</small></div>`).join('') || '<div class="pet-avatar"><span>🤖</span><small>Aucun</small></div>'}</div>
      <div class="qg-chat"><strong>Compagnons</strong><p class="muted">${escapeHtml(companionBubbleText(companions))}</p></div>
    </section>
    <section class="grid-3"><article class="feature-card"><span class="badge teal">Tickets</span><strong>${state.tickets || 0}</strong><p class="muted">Monnaie gratuite de l’appli.</p></article><article class="feature-card"><span class="badge orange">${escapeHtml(season.name)}</span><strong>${Math.round(season.percent)}%</strong><p class="muted">${escapeHtml(season.months || '')}</p></article><article class="feature-card"><span class="badge purple">Slots</span><strong>${(state.equipped_cards || []).length}/6 cartes</strong><p class="muted">${(state.equipped_companions || []).length}/${companionSlotLimit(state)} compagnons.</p></article></section>`;
}
function companionIcon(value) {
  const pet = rewardCatalog().find(r => r.type === 'companion' && r.value === value);
  if (pet?.icon) return pet.icon;
  return ({ robot:'🤖', terminal:'💾', cube:'🧊', drone:'🚁', pixel:'👾', holo:'🧬', arcade_cat:'🐱', study_owl:'🦉', pocket_ai:'📱', ninja:'🥷', dragon:'🐉', cyber_fox:'🦊', samurai_bot:'🤖', neon_specter:'👻', oracle:'🔮', quantum_raven:'🐦‍⬛', guardian_qg:'🛡️', '404':'❔', glitch:'🕳️', celestial:'🌌' }[value] || '🤖');
}
async function renderCardsPage(container) {
  const state = await ensureGameState();
  const cards = await loadRewardCards();
  const grouped = groupByRarity(cards);
  container.innerHTML = `<section class="hero soft-card game-panel"><p class="eyebrow">Cartes bonus</p><h3>${(state.unlocked_cards || []).length}/${cards.length} cartes · ${(state.equipped_cards || []).length}/${CARD_SLOT_LIMIT} équipées</h3><p class="muted">Les cartes ne sont jamais vendues dans la boutique : elles se gagnent par les actions, le gacha, les codes et les saisons.</p></section>
    <section class="card collection-toolbar"><div class="filter-row"><button class="filter-chip active" data-card-filter="all">Toutes</button><button class="filter-chip" data-card-filter="owned">Débloquées</button><button class="filter-chip" data-card-filter="equipped">Équipées</button><button class="filter-chip" data-card-filter="locked">Verrouillées</button></div><div class="filter-row"><label class="compact-label">Rareté<select id="card-rarity-filter"><option value="all">Toutes</option>${RARITY_ORDER.map(r => `<option value="${r}">${RARITY[r].label}</option>`).join('')}</select></label><label class="compact-label">Recherche<input id="card-search-filter" placeholder="Nom d’une carte"></label></div></section>
    <div id="cards-groups">${grouped.map(g => `<section class="card card-rarity-group" data-rarity-group="${g.rarity}"><div class="item-head"><h3>${RARITY[g.rarity]?.label}</h3><span class="badge">${g.items.filter(c => (state.unlocked_cards || []).includes(c.id)).length}/${g.items.length}</span></div><div class="reward-grid">${g.items.map(c => cardView(c, state)).join('')}</div></section>`).join('')}</div>`;
  const filters = { state:'all', rarity:'all', search:'' };
  const applyFilters = () => {
    $$('.card-collectible', container).forEach(card => {
      const stateMatch = filters.state === 'all' || card.dataset.cardState === filters.state || (filters.state === 'owned' && ['owned','equipped'].includes(card.dataset.cardState));
      const rarityMatch = filters.rarity === 'all' || card.dataset.cardRarity === filters.rarity;
      const searchMatch = !filters.search || (card.dataset.cardName || '').includes(filters.search);
      card.classList.toggle('hidden', !(stateMatch && rarityMatch && searchMatch));
    });
    $$('.card-rarity-group', container).forEach(group => group.classList.toggle('hidden', !group.querySelector('.card-collectible:not(.hidden)')));
  };
  $$('[data-card-filter]', container).forEach(btn => btn.addEventListener('click', () => { $$('[data-card-filter]', container).forEach(x => x.classList.remove('active')); btn.classList.add('active'); filters.state = btn.dataset.cardFilter; applyFilters(); }));
  $('#card-rarity-filter')?.addEventListener('change', e => { filters.rarity = e.target.value; applyFilters(); });
  $('#card-search-filter')?.addEventListener('input', e => { filters.search = String(e.target.value || '').trim().toLowerCase(); applyFilters(); });
  $$('[data-equip-card]', container).forEach(btn => btn.addEventListener('click', () => equipCard(btn.dataset.equipCard)));
  $$('[data-reactivate-card]', container).forEach(btn => btn.addEventListener('click', () => reactivateLegendary(btn.dataset.reactivateCard, true)));
}
async function renderCompanionsPage(container) {
  const state = await ensureGameState();
  const pets = await loadCompanions();
  const slots = companionSlotLimit(state);
  const grouped = groupByRarity(pets);
  container.innerHTML = `<section class="hero soft-card game-panel"><p class="eyebrow">Compagnons</p><h3>${(state.equipped_companions || []).length}/${slots} actifs</h3><p class="muted">Équipe deux compagnons. Un objet céleste peut débloquer un troisième slot. Tous restent visibles et rangés par rareté.</p></section>
    ${grouped.map(g => `<section class="card"><div class="item-head"><h3>${RARITY[g.rarity]?.label}</h3><span class="badge">${g.items.filter(p => (state.unlocked_rewards || []).includes(p.id)).length}/${g.items.length}</span></div><div class="reward-grid">${g.items.map(p => rewardCard(p, state, 'collection')).join('')}</div></section>`).join('')}`;
  $$('[data-equip-reward]', container).forEach(btn => btn.addEventListener('click', () => equipReward(btn.dataset.equipReward)));
  $$('[data-reactivate-boost]', container).forEach(btn => btn.addEventListener('click', () => reactivateLegendary(btn.dataset.reactivateBoost, false)));
}
async function renderCodexPage(container) {
  const state = await ensureGameState();
  const cards = await loadRewardCards();
  const stats = await getGameStats();
  container.innerHTML = `<section class="hero soft-card game-panel"><p class="eyebrow">Codex</p><h3>Encyclopédie Optimize</h3><p class="muted">Toutes tes découvertes : badges, cartes, titres, skins, compagnons, codes secrets et récompenses de saison.</p></section>
    <section class="stat-grid"><div class="stat-tile"><strong>${stats.badges.filter(b=>b.unlocked).length}/${stats.badges.length}</strong><span>Badges</span></div><div class="stat-tile"><strong>${(state.unlocked_cards||[]).length}/${cards.length}</strong><span>Cartes</span></div><div class="stat-tile"><strong>${(state.unlocked_rewards||[]).length}/${rewardCatalog().length}</strong><span>Récompenses</span></div><div class="stat-tile"><strong>${(state.used_secret_codes||[]).length}</strong><span>Codes utilisés</span></div></section>
    <section class="card"><h3>Codes secrets équilibrés</h3><p class="muted">Les codes intégrés restent équilibrés. Les récompenses rares, secrètes et célestes gardent une vraie valeur de progression.</p><form id="secret-code-form" class="form-grid"><label>Entrer un code<input name="code" placeholder="ex : START, KARATE, NOCTURNE"></label><button class="primary-btn">Tester le code</button></form></section>
    <section class="card"><h3>Badges</h3>${badgeGrid(stats)}</section>`;
  $('#secret-code-form')?.addEventListener('submit', async e => { e.preventDefault(); await redeemSecretCode(e.target.code.value); e.target.reset(); });
}
async function renderCollectionV25(container) {
  const stats = await getGameStats();
  const state = await ensureGameState();
  const categories = [
    { key:'theme', label:'Thèmes', icon:'🎨', types:['theme'] },
    { key:'title', label:'Titres', icon:'🏷️', types:['title','title_slot'] },
    { key:'animation', label:'Animations', icon:'✨', types:['animation'] },
    { key:'companion', label:'Compagnons', icon:'🤖', types:['companion'] }
  ];
  container.innerHTML = `<section class="hero soft-card game-panel"><p class="eyebrow">Inventaire de récompenses</p><h3>${state.tickets || 0} tickets · ${rewardCatalog().filter(item => (state.unlocked_rewards || []).includes(item.id)).length}/${rewardCatalog().length} récompenses</h3><p class="muted">Tous les thèmes, titres, animations et compagnons sont visibles, même verrouillés. Les récompenses saisonnières sont récupérables uniquement pendant leur saison.</p></section>
    <section class="card"><h3>Équipement actif</h3><div class="equipment-grid"><div><strong>Thème</strong><p>${escapeHtml(rewardDisplayNameByValue('theme', state.equipped_theme))}</p></div><div><strong>Titres</strong><p>${escapeHtml(state.equipped_title)}${state.equipped_title_2 ? '<br>'+escapeHtml(state.equipped_title_2) : ''}</p></div><div><strong>Animation</strong><p>${escapeHtml(rewardDisplayNameByValue('animation', state.equipped_animation))}</p></div><div><strong>Boost XP</strong><p>+${stats.boostPercent || 0}% actif</p></div></div></section>
    <section class="card collection-toolbar"><div class="filter-row"><button class="filter-chip active" data-collection-filter="all">Tout afficher</button>${categories.map(c => `<button class="filter-chip" data-collection-filter="${c.key}">${c.icon} ${c.label}</button>`).join('')}</div></section>
    <div id="collection-sections">${categories.map(category => {
      const items = sortByRarityThenName(rewardCatalog().filter(r => category.types.includes(r.type)));
      const rarityGroups = groupByRarity(items);
      const ownedCount = items.filter(i => (state.unlocked_rewards || []).includes(i.id)).length;
      return `<section class="card collection-section" data-collection-section="${category.key}"><div class="item-head"><div><p class="eyebrow">${category.icon} Collection</p><h3>${category.label}</h3></div><span class="badge">${ownedCount}/${items.length}</span></div>${rarityGroups.map(group => `<div class="rarity-subsection"><div class="rarity-subhead"><strong>${RARITY[group.rarity]?.label}</strong><span>${group.items.filter(i => (state.unlocked_rewards || []).includes(i.id)).length}/${group.items.length}</span></div><div class="reward-grid">${group.items.map(item => rewardCard(item, state, 'collection')).join('')}</div></div>`).join('')}</section>`;
    }).join('')}</div>
    <section class="card"><h3>Badges</h3>${badgeGrid(stats)}</section>`;
  $$('[data-collection-filter]', container).forEach(btn => btn.addEventListener('click', () => {
    $$('[data-collection-filter]', container).forEach(x => x.classList.remove('active'));
    btn.classList.add('active');
    const value = btn.dataset.collectionFilter;
    $$('.collection-section', container).forEach(section => section.classList.toggle('hidden', value !== 'all' && section.dataset.collectionSection !== value));
  }));
  $$('[data-equip-reward]', container).forEach(btn => btn.addEventListener('click', () => equipReward(btn.dataset.equipReward)));
  $$('[data-reactivate-boost]', container).forEach(btn => btn.addEventListener('click', () => reactivateLegendary(btn.dataset.reactivateBoost, false)));
  $$('[data-claim-seasonal]', container).forEach(btn => btn.addEventListener('click', () => claimSeasonalReward(btn.dataset.claimSeasonal)));
}
async function renderGachaV25(container) {
  const stats = await getGameStats();
  const state = await ensureGameState();
  if (stats.level < GACHA_UNLOCK_LEVEL) {
    container.innerHTML = `<section class="hero soft-card game-panel"><p class="eyebrow">Gacha verrouillé</p><h3>Niveau ${GACHA_UNLOCK_LEVEL} requis</h3><p class="muted">Tu es niveau ${stats.level}. Ajoute quelques tâches/objectifs pour débloquer rapidement le gacha.</p></section>`;
    return;
  }
  const canPull = Number(state.tickets || 0) >= GACHA_COST;
  container.innerHTML = `<section class="hero soft-card game-panel gacha-hero"><p class="eyebrow">Gacha gratuit</p><h3>${state.tickets || 0} tickets disponibles</h3><p class="muted">Un tirage coûte ${GACHA_COST} tickets. Aucun argent réel. Les secrets sont puissants, les célestes sont mythiques.</p><button class="primary-btn big-action" id="gacha-pull" ${canPull ? '' : 'disabled'}>Tirage · ${GACHA_COST} tickets</button></section>
    <section class="grid-2"><article class="card"><h3>Taux de rareté</h3><div class="list">${Object.entries(RARITY).map(([k,v]) => `<div class="list-item"><span>${rarityBadge(k)}</span><strong>${v.weight}%</strong></div>`).join('')}</div></article><article class="card"><h3>Objets possibles</h3><p class="muted">Skins, titres, animations, compagnons et cartes bonus. Les codes visibles restent limités à commun/rare. Gacha accessible dès le niveau ${GACHA_UNLOCK_LEVEL}.</p></article></section>`;
  $('#gacha-pull')?.addEventListener('click', async () => {
    let s = await ensureGameState();
    if (Number(s.tickets || 0) < GACHA_COST) return showToast('Pas assez de tickets.');
    const prize = await weightedRandomPrize(s);
    s.tickets = Number(s.tickets || 0) - GACHA_COST;
    await saveGameState(s);
    if (!prize) { showToast('Collection déjà complète.'); return app.showPage('gacha'); }
    if (prize.kind === 'reward') await unlockReward(prize.item, 'Tirage gacha :'); else await unlockCard(prize.item, 'Tirage gacha :');
    showToast(`Tu as obtenu : ${prize.item.name} !`);
    await app.showPage('gacha');
  });
}
async function renderShopV25(container) {
  const stats = await getGameStats();
  const state = await ensureGameState();
  if (stats.level < SHOP_UNLOCK_LEVEL) {
    container.innerHTML = `<section class="hero soft-card game-panel"><p class="eyebrow">Boutique verrouillée</p><h3>Niveau ${SHOP_UNLOCK_LEVEL} requis</h3><p class="muted">Le gacha arrive tôt, mais la boutique s’ouvre plus tard pour garder une vraie progression.</p></section>`;
    return;
  }
  const categories = [
    { type:'theme', label:'Thèmes' }, { type:'title', label:'Titres' }, { type:'animation', label:'Animations' }, { type:'companion', label:'Compagnons' }
  ];
  const shopItems = rewardCatalog().filter(isShopEligible);
  container.innerHTML = `<section class="hero soft-card game-panel"><p class="eyebrow">Boutique gratuite</p><h3>${state.tickets || 0} tickets</h3><p class="muted">Aucun objet achetable ne coûte 0 ticket. Les cartes, récompenses saisonnières, secrets et célestes se gagnent ailleurs.</p></section>${categories.map(category => {
    const items = sortByRarityThenName(shopItems.filter(item => item.type === category.type)).sort((a,b) => Number(a.price) - Number(b.price));
    if (!items.length) return '';
    return `<section class="card shop-section"><div class="item-head"><h3>${category.label}</h3><span class="badge">${items.length} objet(s)</span></div><div class="reward-grid">${items.map(item => rewardCard(item, state, 'shop')).join('')}</div></section>`;
  }).join('')}`;
  $$('[data-buy-reward]', container).forEach(btn => btn.addEventListener('click', async () => {
    const reward = rewardById(btn.dataset.buyReward); let s = await ensureGameState();
    if (!isShopEligible(reward)) return showToast('Objet non disponible en boutique.');
    if ((s.unlocked_rewards || []).includes(reward.id)) return showToast('Déjà obtenu.');
    const price = Number(reward.price);
    if (!Number.isFinite(price) || price <= 0) return showToast('Prix invalide : achat bloqué.');
    if (Number(s.tickets || 0) < price) return showToast('Pas assez de tickets.');
    s.tickets = Number(s.tickets || 0) - price;
    await saveGameState(s);
    await unlockReward(reward, 'Achat boutique :');
    await app.showPage('shop');
  }));
}
async function renderSeasonsV25(container) {
  const stats = await getGameStats();
  const state = await ensureGameState();
  const season = currentSeason(stats);
  const physical = physicalSeasonId();
  const monthly = currentMonthlyEvent();
  const seasonalRewards = sortByRarityThenName(rewardCatalog().filter(r => r.seasonal));
  const upcoming = ['winter_rewards','focus_mode','spring_upgrade','creative_summer','new_game_plus','build_season','deep_work'].map(seasonDefinition);
  container.innerHTML = `<section class="hero soft-card game-panel seasonal-hero"><p class="eyebrow">Événement mensuel actif</p><h3>📅 ${escapeHtml(monthly.name)}</h3><p class="muted">Une nouvelle édition chaque mois et chaque année. Les récompenses récupérées restent définitivement dans ta collection.</p></section>${monthly.reward ? `<section class="card monthly-event-card"><div class="item-head"><div><h3>${escapeHtml(monthly.reward.name)}</h3><p class="muted">${escapeHtml(monthly.reward.desc)}</p></div><span class="badge rarity-temporary">Temporaire</span></div><div class="reward-grid">${rewardCard(monthly.reward,state,'collection')}</div></section>` : ''}
    <section class="card"><div class="item-head"><div><h3>Récompenses saisonnières</h3><p class="muted">Elles sont toutes visibles. Seules celles de la saison active peuvent être récupérées gratuitement.</p></div><span class="badge green">${PHYSICAL_SEASONS[physical].label}</span></div><div class="reward-grid">${seasonalRewards.map(item => rewardCard(item, state, 'collection')).join('')}</div></section>
    <section class="card"><div class="item-head"><div><h3>Progression ${escapeHtml(season.name)}</h3><p class="muted">${escapeHtml(season.months)} · ${escapeHtml(season.desc)}</p></div><span class="badge orange">${season.points}/${season.target}</span></div>${progressHtml(season.percent)}</section>
    <section class="grid-3">${upcoming.map(s => `<article class="feature-card ${s.id === season.id ? 'season-active' : ''}"><span class="badge ${s.id === season.id ? 'green' : ''}">${escapeHtml(s.months)}</span><strong>${escapeHtml(s.name)}</strong><p class="muted">${escapeHtml(s.desc)}</p></article>`).join('')}</section>`;
  $$('[data-claim-seasonal]', container).forEach(btn => btn.addEventListener('click', () => claimSeasonalReward(btn.dataset.claimSeasonal)));
  $$('[data-equip-reward]', container).forEach(btn => btn.addEventListener('click', () => equipReward(btn.dataset.equipReward)));
}


async function syncAdminUnlocks(state) {
  if (!state || state.role !== 'admin') return state;
  const rewardIds = rewardCatalog().filter(r => r.adminOnly).map(r => r.id);
  const companionIds = (await loadCompanions()).filter(r => r.adminOnly || r.rarity === 'admin').map(r => r.id);
  const adminCardIds = (await loadRewardCards()).filter(c => c.adminOnly || c.rarity === 'admin').map(c => c.id);
  const nextRewards = [...new Set([...(state.unlocked_rewards || []), ...rewardIds, ...companionIds])];
  const nextCards = [...new Set([...(state.unlocked_cards || []), ...adminCardIds])];
  const changed = nextRewards.length !== (state.unlocked_rewards || []).length || nextCards.length !== (state.unlocked_cards || []).length;
  state.unlocked_rewards = nextRewards;
  state.unlocked_cards = nextCards;
  if (changed) state = await saveGameState(state, 'Pack Administrateur synchronisé : 5 catégories débloquées.');
  return state;
}

async function renderRolesV46(container) {
  let state=await ensureGameState();
  state=await syncAdminUnlocks(state);
  const isAdmin=state.role==='admin';
  const adminItems=rewardCatalog().filter(r=>r.adminOnly);
  container.innerHTML=`<section class="hero soft-card game-panel"><p class="eyebrow">Rôle local</p><h3>${isAdmin?'🛡️ Administrateur':'👤 Utilisateur'}</h3><p class="muted">Le rôle est enregistré uniquement dans cette sauvegarde locale. Il débloque les objets Admin, sans modifier tes autres données.</p></section>
  <section class="card"><h3>Activer un rôle</h3><label>Code de rôle<input id="role-code" type="password" autocomplete="off" placeholder="Saisir le code"></label><button class="primary-btn" id="validate-role">Valider</button><span id="role-result" class="role-result ${isAdmin?'valid':''}">${isAdmin?'✓ Rôle Administrateur actif':'Aucun rôle spécial actif'}</span></section>
  <section class="card"><div class="item-head"><div><h3>Privilèges Administrateur</h3><p class="muted">Accès aux récompenses Admin uniquement. Aucun contrôle distant, aucune donnée envoyée.</p></div><span class="badge rarity-admin">${adminItems.length} objets</span></div><div class="reward-grid">${adminItems.map(i=>rewardCard(i,state,'collection')).join('')}</div></section>`;
  document.querySelector('#validate-role')?.addEventListener('click',async()=>{
    const input=document.querySelector('#role-code'); const result=document.querySelector('#role-result');
    const hash=await sha256Text(input.value.trim());
    if(hash!==ADMIN_ROLE_HASH){result.textContent='✕ Code incorrect';result.className='role-result invalid';return;}
    let next=await ensureGameState(); next.role='admin'; next.roleUnlockedAt=new Date().toISOString();
    next=await syncAdminUnlocks(next);
    await saveGameState(next,'Rôle Administrateur activé : thèmes, titres, animations, compagnons et cartes débloqués.');
    showToast('Pack Administrateur complet débloqué.'); await app.showPage('roles');
  });
  document.querySelectorAll('[data-equip-reward]',container).forEach(btn=>btn.addEventListener('click',()=>equipReward(btn.dataset.equipReward)));
}

const PRESTIGE_REWARDS = [
  {prestige:1,rarity:'secret',label:'Récompense Secret'},{prestige:2,rarity:'secret',label:'Récompense Secret'},{prestige:3,rarity:'ancestral',label:'Récompense Ancestrale'},{prestige:4,rarity:'mythical',label:'Récompense Mythique'},{prestige:5,rarity:'celestial',label:'Récompense Céleste'},{prestige:10,rarity:'temporary',label:'Récompense Ultime'}
];
async function renderPrestigeV46(container) {
 const stats=await getGameStats(); const state=await ensureGameState(); const can=stats.level>=100;
 container.innerHTML=`<section class="hero soft-card game-panel"><p class="eyebrow">New Game+</p><h3>⭐ Prestige ${state.prestige||0}</h3><p class="muted">Au niveau 100, tu peux lancer volontairement un nouveau cycle. Tes données, ta collection et ton journal restent conservés.</p></section>
 <section class="card"><div class="item-head"><div><h3>Niveau ${stats.level} / 100</h3><p class="muted">Le prestige ne se déclenche jamais automatiquement.</p></div><span class="badge ${can?'green':'orange'}">${can?'Disponible':'Verrouillé'}</span></div>${progressHtml(Math.min(100,stats.level))}<button id="prestige-btn" class="primary-btn" ${can?'':'disabled'}>Passer au prestige suivant</button></section>
 <section class="card"><h3>Paliers de récompense</h3><div class="prestige-road">${PRESTIGE_REWARDS.map(p=>`<div class="prestige-node ${(state.prestige||0)>=p.prestige?'done':''}"><strong>Prestige ${p.prestige}</strong><span>${p.label}</span></div>`).join('')}</div></section>`;
 document.querySelector('#prestige-btn')?.addEventListener('click',async()=>{if(!confirm('Confirmer le passage de prestige ? Tes données restent conservées.'))return;let next=await ensureGameState();next.prestige=Number(next.prestige||0)+1;next.prestigeHistory=[...(next.prestigeHistory||[]),{prestige:next.prestige,date:new Date().toISOString(),level:stats.level}];next.claimed_level=1;await saveGameState(next,`Prestige ${next.prestige} atteint.`);showToast(`Prestige ${next.prestige} atteint !`);confetti('celestial');await app.showPage('prestige');});
}

Object.assign(pageRenderers, {
  qg: renderQG,
  cards: renderCardsPage,
  companions: renderCompanionsPage,
  codex: renderCodexPage,
  collection: renderCollectionV25,
  gacha: renderGachaV25,
  shop: renderShopV25,
  seasons: renderSeasonsV25,
  roles: renderRolesV46,
  prestige: renderPrestigeV46
});



/* =========================================================
   OPTIMIZE V6 — JOUR 2 : COMPAGNONS VIVANTS
   Moteur 100 % local : aucune IA, aucune API, aucun coût.
   Mémoire, besoins, relations, traits, affection, routines,
   interactions duo, objets contextuels, souvenirs et easter eggs.
   ========================================================= */
const CompanionLife = (() => {
  const KEY='optimize_companion_life_v6';
  const now=()=>Date.now();
  const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
  const rarities=['common','rare','epic','legendary','mythical','secret','ancestral','transcendent','celestial','temporary','admin'];
  const rarityPower=r=>Math.max(0,rarities.indexOf(r));
  const personalities=['calme','énergique','curieux','joueur','protecteur','mystérieux','paresseux','chaotique'];
  const traits=['nocturne','collectionneur','farceur','mélomane','gourmand','peureux','studieux','explorateur'];
  const pageActions={dashboard:'observe ton tableau de bord',day:'prépare ta journée',checklist:'surveille ta checklist',planning:'regarde ton planning',projects:'inspecte tes projets',revisions:'se concentre avec toi',journal:'s’installe calmement près du journal',collection:'admire ta collection',companions:'observe les autres compagnons',shop:'inspecte la boutique',progression:'célèbre ta progression',qg:'patrouille dans le QG',profile:'regarde ton profil'};
  let data=null, timers=[], drag=null;
  function load(){
    if(data)return data;
    try{data=JSON.parse(localStorage.getItem(KEY)||'{}')}catch{data={}}
    data={version:1,firstSeen:data.firstSeen||new Date().toISOString(),lastSeen:data.lastSeen||'',sessions:Number(data.sessions||0),pets:data.pets||{},relations:data.relations||{},memories:data.memories||[],routine:data.routine||{},rareEvents:Number(data.rareEvents||0),...data};
    return data;
  }
  function save(){try{localStorage.setItem(KEY,JSON.stringify(data))}catch{}}
  function hash(str){let h=2166136261;for(const c of String(str)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return Math.abs(h>>>0)}
  function petData(p){
    const d=load(); if(!d.pets[p.id]){const h=hash(p.id);d.pets[p.id]={affection:0,interactions:0,lastInteraction:'',personality:personalities[h%personalities.length],traits:[traits[h%traits.length],traits[(h+3)%traits.length]],skin:0,energy:70,curiosity:55,social:55,memories:[]};save()} return d.pets[p.id];
  }
  function remember(text,petId=''){const d=load();const item={id:`m_${now()}_${Math.random()}`,text,date:new Date().toISOString(),petId};d.memories.unshift(item);d.memories=d.memories.slice(0,80);if(petId){const pd=d.pets[petId];if(pd){pd.memories=pd.memories||[];pd.memories.unshift(item);pd.memories=pd.memories.slice(0,20)}}save();return item}
  function relation(a,b){const key=[a,b].sort().join('|');const d=load();if(!d.relations[key])d.relations[key]={points:0,interactions:0};return d.relations[key]}
  function relationLabel(points){return points>80?'Inséparables':points>35?'Amis':points>10?'Connaissances':'Nouveaux partenaires'}
  function ensureLayer(){let l=document.querySelector('#companion-life-layer');if(!l){l=document.createElement('div');l.id='companion-life-layer';l.innerHTML='<div id="companion-prop-layer"></div><div id="companion-memory-toast" aria-live="polite"></div>';document.body.appendChild(l)}return l}
  function clearTimers(){timers.forEach(clearTimeout);timers=[]}
  function mood(pd){const idle=(now()-(window.__optimizeLastActivity||now()))/60000;if(idle>4)return {e:'😴',t:'fatigué'};if(pd.energy<30)return {e:'🥱',t:'fatigué'};if(pd.affection>60)return {e:'❤️',t:'affectueux'};if(pd.curiosity>70)return {e:'🤔',t:'curieux'};return {e:'😊',t:'heureux'}}
  function sprite(p,index,page){const pd=petData(p),power=rarityPower(p.rarity),m=mood(pd);const el=document.createElement('div');el.className=`living-companion rarity-${p.rarity||'common'} personality-${pd.personality}`;el.dataset.petId=p.id;el.style.setProperty('--pet-power',power);el.style.left=pd.x?`${pd.x}%`:`${index?82:72}%`;el.style.top=pd.y?`${pd.y}%`:`${index?68:78}%`;el.innerHTML=`<div class="companion-aura"></div><div class="companion-emotion" title="${m.t}">${m.e}</div><div class="companion-body" role="button" tabindex="0" title="${p.name} · ${pd.personality}"><span class="companion-icon">${p.icon||'✨'}</span><span class="companion-shadow"></span></div><div class="companion-speech"></div>`;
    bindPet(el,p,pd,page);return el}
  function say(el,text,ms=2800){const b=el.querySelector('.companion-speech');if(!b)return;b.textContent=text;b.classList.add('show');setTimeout(()=>b.classList.remove('show'),ms)}
  function react(el,p,pd,type='click'){
    pd.interactions++;pd.lastInteraction=new Date().toISOString();pd.affection=clamp(pd.affection+(type==='double'?2:.35),0,100);pd.energy=clamp(pd.energy-.2,0,100);save();
    const lines={calme:['Toujours avec toi.','On avance tranquillement.'],énergique:['Go ! On continue !','Encore une victoire !'],curieux:['Qu’est-ce qu’on explore ?','J’ai repéré quelque chose…'],joueur:['Attrape-moi si tu peux !','Encore !'],protecteur:['Je garde un œil sur tout.','Zone sécurisée.'],mystérieux:['Quelque chose approche…','Tu l’as senti aussi ?'],paresseux:['Hmm… cinq minutes encore.','Je travaille… intérieurement.'],chaotique:['Oups. C’était prévu.','Chaos contrôlé !']};
    say(el,lines[pd.personality][pd.interactions%2]);el.classList.remove('react','special');void el.offsetWidth;el.classList.add(type==='double'?'special':'react');
    if(type==='double'){confetti(p.rarity==='admin'?'celestial':p.rarity==='celestial'?'stars':'classic');remember(`${p.name} a déclenché son animation spéciale.`,p.id)}
    if(pd.interactions===10) say(el,'Tu comptes vraiment cliquer encore ? 😤',3500);
    if(pd.affection>=25&&pd.skin<1){pd.skin=1;save();remember(`${p.name} a débloqué un premier style d’affection.`,p.id);showToast(`${p.name} : nouvel accessoire d’affection débloqué !`)}
  }
  function bindPet(el,p,pd,page){
    const body=el.querySelector('.companion-body');body.addEventListener('click',()=>react(el,p,pd));body.addEventListener('dblclick',e=>{e.preventDefault();react(el,p,pd,'double')});
    body.addEventListener('pointerenter',()=>el.classList.add('looking'));body.addEventListener('pointerleave',()=>el.classList.remove('looking'));
    body.addEventListener('pointerdown',e=>{drag={el,pd,dx:e.clientX-el.getBoundingClientRect().left,dy:e.clientY-el.getBoundingClientRect().top};el.classList.add('dragging');body.setPointerCapture?.(e.pointerId)});
    body.addEventListener('pointermove',e=>{if(!drag||drag.el!==el)return;const x=clamp((e.clientX-drag.dx)/innerWidth*100,2,92),y=clamp((e.clientY-drag.dy)/innerHeight*100,8,88);el.style.left=x+'%';el.style.top=y+'%';pd.x=x;pd.y=y});
    body.addEventListener('pointerup',()=>{if(drag?.el===el){el.classList.remove('dragging');drag=null;save()}});
    const action=pageActions[page];if(action)timers.push(setTimeout(()=>say(el,`${p.name} ${action}.`),900+Math.random()*900));
  }
  function contextProp(page,pets){if(!pets.length)return;const prop=document.querySelector('#companion-prop-layer');if(!prop)return;const map={shop:'🎁',journal:'📖',collection:'✨',planning:'📅',checklist:'✅',projects:'🧩',revisions:'📚',seasons:'🍃'};const icon=map[page];if(icon&&Math.random()<.35){prop.innerHTML=`<span class="companion-prop">${icon}</span>`;setTimeout(()=>prop.innerHTML='',7000)}}
  function duoInteraction(els,pets){if(els.length<2)return;const rel=relation(pets[0].id,pets[1].id);const delay=7000+Math.random()*9000;timers.push(setTimeout(()=>{if(!document.body.contains(els[0]))return;rel.points=clamp(rel.points+1,0,100);rel.interactions++;save();els.forEach(x=>x.classList.add('duo'));say(els[0],rel.interactions%3===0?'Check ? ✋':'Salut toi !');say(els[1],rel.interactions%3===0?'🤚 Toujours !':'On fait équipe !');setTimeout(()=>els.forEach(x=>x.classList.remove('duo')),2600);if(rel.points===11||rel.points===36||rel.points===81)remember(`${pets[0].name} et ${pets[1].name} sont maintenant : ${relationLabel(rel.points)}.`)},delay))}
  function scheduleExplore(el,p,pd){const chance=.42;timers.push(setTimeout(()=>{if(Math.random()>chance||!document.body.contains(el))return;el.classList.add('exploring');const oldL=el.style.left,oldT=el.style.top;el.style.left=`${10+Math.random()*75}%`;el.style.top=`${20+Math.random()*60}%`;say(el,pd.traits.includes('explorateur')?'Je pars en exploration !':'Je vais voir par là…');setTimeout(()=>{el.style.left=oldL;el.style.top=oldT;el.classList.remove('exploring')},6500)},9000+Math.random()*9000))}
  function rareEvent(els,pets){if(!els.length||Math.random()>.035)return;const d=load();d.rareEvents++;save();timers.push(setTimeout(()=>{const el=els[Math.floor(Math.random()*els.length)],p=pets.find(x=>x.id===el.dataset.petId);el.classList.add('rare-event');say(el,'…Tu as vu cette lumière ? ✨',4500);confetti('portal');remember(`Événement rare #${d.rareEvents} découvert avec ${p?.name||'un compagnon'}.`,p?.id);setTimeout(()=>el.classList.remove('rare-event'),5000)},5000))}
  function trackRoutine(){const d=load(),h=new Date().getHours();d.routine[h]=Number(d.routine[h]||0)+1;d.sessions++;const prev=d.lastSeen?new Date(d.lastSeen):null;if(prev){const days=(now()-prev.getTime())/86400000;if(days>2)remember(`Retour après ${Math.floor(days)} jours d’absence.`)}d.lastSeen=new Date().toISOString();save()}
  async function sync(page,state){
    clearTimers();ensureLayer();document.querySelectorAll('.living-companion').forEach(x=>x.remove());
    const ids=(state?.equipped_companions||[]).slice(0,3);const catalog=await loadCompanions().catch(()=>DEFAULT_COMPANIONS);const pets=ids.map(id=>catalog.find(p=>p.id===id)||rewardById(id)).filter(Boolean);const layer=document.querySelector('#companion-life-layer');const els=pets.map((p,i)=>{const el=sprite(p,i,page);layer.appendChild(el);scheduleExplore(el,p,petData(p));return el});
    contextProp(page,pets);duoInteraction(els,pets);rareEvent(els,pets);
    const d=load();if(!d._trackedSession){d._trackedSession=true;trackRoutine()}
  }
  function activity(){window.__optimizeLastActivity=now();document.querySelectorAll('.living-companion').forEach(el=>{const pd=load().pets[el.dataset.petId];if(pd){pd.energy=clamp(pd.energy+.02,0,100)}})}
  ['pointerdown','keydown','scroll'].forEach(evt=>document.addEventListener(evt,activity,{passive:true}));window.__optimizeLastActivity=now();
  return {sync,remember,load};
})();


function confetti(variant='classic') {
  const layer = $('#confetti-layer');
  const palettes = { classic:['#4faaa2','#214f71','#ed9b5f','#ef8069','#7da85b','#8667a8'], pixel:['#30d158','#0a84ff','#ff9f0a','#ff375f'], stars:['#ffe082','#ffcc33','#7dd3fc','#c084fc'], holo:['#8be9fd','#bd93f9','#50fa7b','#ff79c6'], mission:['#4faaa2','#ed9b5f','#f8d66d','#214f71'], glitch:['#ff2d95','#00e5ff','#f8d66d','#7f5cff'], ripple:['#4faaa2','#214f71','#dcebf2'], soft:['#7dd3fc','#c4b5fd','#a7f3d0'], wave:['#38bdf8','#0ea5e9','#e0f2fe'], splash:['#38bdf8','#7dd3fc','#fef3c7'], scanline:['#22d3ee','#67e8f9','#a7f3d0'], portal:['#c084fc','#60a5fa','#22d3ee'], thunder:['#fde047','#f8fafc','#60a5fa'], matrix:['#22c55e','#86efac','#14532d'], celestial:['#fde68a','#c084fc','#67e8f9'], petals:['#f9a8d4','#fbcfe8','#86efac'], leaves:['#f59e0b','#b45309','#facc15'], snow:['#ffffff','#bae6fd','#e0f2fe'] };
  const colors = palettes[variant] || palettes.classic;
  for (let i = 0; i < 42; i++) {
    const bit = document.createElement('span');
    bit.className = `confetti confetti-${variant}`;
    bit.style.left = `${Math.random() * 100}%`;
    bit.style.background = colors[Math.floor(Math.random() * colors.length)];
    bit.style.animationDelay = `${Math.random() * 0.28}s`;
    bit.style.transform = `rotate(${Math.random()*360}deg)`;
    layer.appendChild(bit);
    setTimeout(() => bit.remove(), 2400);
  }
}

document.addEventListener('DOMContentLoaded', () => app.init());

import { CampusConnectDB } from './core/database.js';

window.addEventListener('load', async () => {
  console.log('App loaded');
  window.ccdb = new CampusConnectDB();
  await ccdb.init();
  console.log('IndexedDB ready:', ccdb);
  // seed demo faculty if none
  const facs = await ccdb.getAll('faculties');
  if (!facs || facs.length === 0) {
    await ccdb.put('faculties', { id: 1, code: 'FENG', name: 'Facultad de Ingeniería', theme: { primary: '#1d4ed8' } });
    await ccdb.put('roles', { id: 1, name: 'student' });
    console.log('Demo seeds added');
  }
});

window.cargarEventosDemo = async function() {
  const content = document.getElementById('contentArea');
  const eventos = await window.ccdb.getAll('events');
  content.innerHTML = '<h3>Eventos</h3>';
  if (!eventos || eventos.length === 0) content.innerHTML += '<p>No hay eventos (demo).</p>';
  else eventos.forEach(e => {
    const div = document.createElement('div');
    div.className = 'evento-card';
    div.innerHTML = `<h4>${e.title}</h4><div>${e.date}</div><p>${e.description||''}</p>`;
    content.appendChild(div);
  });
};

window.cargarGruposDemo = async function() {
  const content = document.getElementById('contentArea');
  const grupos = await window.ccdb.getAll('groups');
  content.innerHTML = '<h3>Grupos</h3>';
  if (!grupos || grupos.length === 0) content.innerHTML += '<p>No hay grupos (demo).</p>';
  else grupos.forEach(g => {
    const div = document.createElement('div');
    div.className = 'evento-card';
    div.innerHTML = `<h4>${g.name}</h4><p>${g.description||''}</p>`;
    content.appendChild(div);
  });
};

window.cargarForoDemo = async function() {
  const content = document.getElementById('contentArea');
  const preguntas = await window.ccdb.getAll('forum');
  content.innerHTML = '<h3>Foro</h3>';
  if (!preguntas || preguntas.length === 0) content.innerHTML += '<p>No hay preguntas (demo).</p>';
  else preguntas.forEach(q => {
    const div = document.createElement('div');
    div.className = 'evento-card';
    div.innerHTML = `<h4>${q.title}</h4><p>${q.body||''}</p>`;
    content.appendChild(div);
  });
};
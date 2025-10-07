// public/src/seed.js
import { CampusConnectDB } from './core/database.js';

/**
 * seedDemo({ force: boolean })
 * Inserta datos de ejemplo en IndexedDB (facultades, usuarios, eventos, grupos, foro, media)
 */
export async function seedDemo({ force = false } = {}) {
  const db = window.ccdb || new CampusConnectDB();
  await db.init();

  // Si ya hay facultades y no forzamos, salimos
  const existingFac = (await db.getAll('faculties')) || [];
  if (existingFac.length > 0 && !force) {
    return { ok: false, message: 'IndexedDB ya contiene datos. Usa {force:true} para resembrar.' };
  }

  // Facultades demo
  const faculties = [
    { id: 1, code: 'FENG', name: 'Facultad de Ingeniería', theme: { primary: '#1d4ed8' } },
    { id: 2, code: 'FCA', name: 'Facultad de Ciencias Administrativas', theme: { primary: '#ef4444' } },
    { id: 3, code: 'FCB', name: 'Facultad de Ciencias Básicas', theme: { primary: '#10b981' } },
    { id: 4, code: 'FARQ', name: 'Facultad de Arquitectura', theme: { primary: '#7c3aed' } },
    { id: 5, code: 'FAGRI', name: 'Facultad de Agronomía', theme: { primary: '#059669' } }
  ];

  for (const f of faculties) {
    await db.put('faculties', f);
  }

  // Usuarios demo (nota: 'users' keyPath = email)
  const users = [
    { email: 'admin@universidaddelsur.edu.bo', name: 'Administrador', faculty: 1, role: 'admin' },
    { email: 'eva@universidaddelsur.edu.bo', name: 'Eva Chino', faculty: 1, role: 'student' },
    { email: 'francia@universidaddelsur.edu.bo', name: 'Francia Rengel', faculty: 2, role: 'student' }
  ];
  for (const u of users) await db.put('users', u);

  // Eventos demo (store 'events')
  const now = new Date();
  const events = [
    { id: 'e_' + Date.now() + '_1', title: 'Seminario de IA', description: 'Introducción a IA', date: new Date(now.getTime()+86400000).toISOString(), place: 'Auditorio FENG', type: 'Académico', creator: users[0].email, faculty: 1 },
    { id: 'e_' + Date.now() + '_2', title: 'Feria Emprendedora', description: 'Proyectos estudiantiles', date: new Date(now.getTime()+86400000*3).toISOString(), place: 'Patio central', type: 'Social', creator: users[1].email, faculty: 2 }
  ];
  for (const e of events) await db.put('events', e);

  // Grupos demo (store 'groups')
  const groups = [
    { id: 'g_' + Date.now() + '_1', name: 'Grupo Algoritmos', description: 'Estudio y prácticas', subject: 'Algoritmos', private: false, creator: users[1].email, faculty: 1 },
    { id: 'g_' + Date.now() + '_2', name: 'Club Eco', description: 'Actividades verdes', subject: 'Ecología', private: false, creator: users[2].email, faculty: 5 }
  ];
  for (const g of groups) await db.put('groups', g);

  // Foro demo (store 'forum')
  const forum = [
    { id: 'q_' + Date.now() + '_1', title: '¿Cómo funciona Round Robin?', body: 'Explica paso a paso el algoritmo.', authorEmail: users[1].email, faculty: 1, date: new Date().toISOString(), resolved: false },
    { id: 'q_' + Date.now() + '_2', title: '¿Dónde descargar recursos?', body: 'Busco apuntes de la materia X.', authorEmail: users[2].email, faculty: 2, date: new Date().toISOString(), resolved: false }
  ];
  for (const q of forum) await db.put('forum', q);

  // Media demo: opcional, guardamos metadata (blob no incluido aquí)
  await db.put('media', { owner_id: users[0].email, type: 'image/png', url: null, meta: { note: 'demo' }, uploaded_at: new Date().toISOString() });

  // Marca seed completado
  localStorage.setItem('campusconnect_indexeddb_seeded', new Date().toISOString());

  return { ok: true, message: 'Seed frontend completado' };
}

// helper: si importas el módulo en consola, puedes ejecutar seedDemo()
export default { seedDemo };

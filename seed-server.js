// seed-server.js (Node) — Pobla la base SQLite usada por server.js
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const DB = path.join(__dirname, 'database.sqlite');
const db = new sqlite3.Database(DB);

function run(sql, params=[]) {
  return new Promise((res, rej) => {
    db.run(sql, params, function(err) {
      if (err) return rej(err);
      res(this);
    });
  });
}

async function seed() {
  try {
    // Facultades (si no existen)
    await run("INSERT OR IGNORE INTO faculties(code,name) VALUES(?,?)", ['FENG','Facultad de Ingeniería']);
    await run("INSERT OR IGNORE INTO faculties(code,name) VALUES(?,?)", ['FCA','Facultad de Ciencias Administrativas']);

    // Usuarios demo
    await run("INSERT OR IGNORE INTO users(email,name,faculty_id) VALUES(?,?,?)", ['admin@universidaddelsur.edu.bo','Admin', 1]);
    await run("INSERT OR IGNORE INTO users(email,name,faculty_id) VALUES(?,?,?)", ['eva@universidaddelsur.edu.bo','Eva', 1]);

    // Eventos demo
    await run("INSERT INTO events(title,description,date,place,type,creator_id,faculty_id,capacity) VALUES(?,?,?,?,?,?,?,?)",
      ['Seminario de IA','Charla introductoria','2025-10-20','Auditorio FENG','Académico', 1, 1, 200]
    );

    // Grupos demo
    await run("INSERT INTO groups(name,description,subject,private,creator_id,faculty_id) VALUES(?,?,?,?,?,?)",
      ['Grupo Algoritmos','Grupo de estudio semanal','Algoritmos', 0, 2, 1]
    );

    // Foro demo
    await run("INSERT INTO forum_questions(title,body,author_id,category,faculty_id) VALUES(?,?,?,?,?)",
      ['¿Cómo funciona RR?','Explica Round Robin','2','Sistemas Operativos',1]
    );

    console.log('Seed server completado ✔');
  } catch (err) {
    console.error('Error al seed-server:', err);
  } finally {
    db.close();
  }
}

seed();

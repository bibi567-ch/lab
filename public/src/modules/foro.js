import { CampusConnectDB } from "../core/database.js";

const db = new CampusConnectDB();

export async function crearPregunta(titulo, cuerpo, autor, facultad = 1) {
  await db.init();
  const pregunta = {
    id: "q_" + Date.now(),
    titulo,
    cuerpo,
    autor,
    facultad,
    fecha: new Date().toISOString(),
    respondida: false,
  };
  await db.put("forum", pregunta);
  await db.enqueueSync({ tipo: "crear_pregunta", datos: pregunta });
  return pregunta;
}

export async function listarPreguntas(facultad = 1) {
  await db.init();
  const todas = await db.getAll("forum");
  return todas.filter((p) => p.facultad === facultad);
}

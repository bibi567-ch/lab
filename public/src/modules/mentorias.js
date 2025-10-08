import { CampusConnectDB } from "../core/database.js";

const db = new CampusConnectDB();

export async function crearMentoria(titulo, descripcion, mentor, fecha, lugar) {
  await db.init();
  const mentoria = {
    id: "m_" + Date.now(),
    titulo,
    descripcion,
    mentor,
    fecha,
    lugar,
    fechaCreacion: new Date().toISOString()
  };
  await db.put("mentorias", mentoria);
  return mentoria;
}

export async function listarMentorias() {
  await db.init();
  const mentorias = await db.getAll("mentorias");
  return mentorias;
}
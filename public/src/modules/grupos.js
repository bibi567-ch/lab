import { CampusConnectDB } from "../core/database.js";

const db = new CampusConnectDB();

export async function crearGrupo(nombre, descripcion, materia, creador, facultad = 1) {
  await db.init();
  const grupo = {
    id: "g_" + Date.now(),
    nombre,
    descripcion,
    materia,
    creador,
    facultad,
    fecha: new Date().toISOString(),
  };
  await db.put("groups", grupo);
  await db.enqueueSync({ tipo: "crear_grupo", datos: grupo });
  return grupo;
}

export async function listarGrupos(facultad = 1) {
  await db.init();
  const grupos = await db.getAll("groups");
  return grupos.filter((g) => g.facultad === facultad);
}

import { CampusConnectDB } from "../core/database.js";

const db = new CampusConnectDB();

export async function crearEvento(titulo, descripcion, fecha, lugar, creador, facultad = 1) {
  await db.init();
  const evento = {
    id: "e_" + Date.now(),
    titulo,
    descripcion,
    fecha,
    lugar,
    creador,
    facultad,
  };
  await db.put("events", evento);
  await db.enqueueSync({ tipo: "crear_evento", datos: evento });
  return evento;
}

export async function listarEventos(facultad = 1) {
  await db.init();
  const eventos = await db.getAll("events");
  return eventos.filter((e) => e.facultad === facultad);
}

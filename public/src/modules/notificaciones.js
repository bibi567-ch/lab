import { CampusConnectDB } from "../core/database.js";

const db = new CampusConnectDB();

export async function crearNotificacion(usuarioEmail, titulo, mensaje, tipo = "info") {
  await db.init();
  const notif = {
    id: "n_" + Date.now(),
    usuarioEmail,
    titulo,
    mensaje,
    tipo,
    leida: false,
    fecha: new Date().toISOString(),
  };
  await db.put("notifications", notif);
  return notif;
}

export async function listarNotificaciones(usuarioEmail) {
  await db.init();
  const todas = await db.getAll("notifications");
  return todas.filter((n) => n.usuarioEmail === usuarioEmail);
}

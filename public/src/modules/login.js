import { CampusConnectDB } from "../core/database.js";

const db = new CampusConnectDB();

export async function iniciarSesion(email) {
  await db.init();
  const usuario = await db.get("users", email);
  if (usuario) {
    sessionStorage.setItem("usuarioActivo", JSON.stringify(usuario));
    return usuario;
  } else {
    alert("Usuario no encontrado en IndexedDB.");
    return null;
  }
}

export async function registrarUsuario(email, nombre, facultad = 1) {
  await db.init();
  const nuevo = { email, nombre, facultad };
  await db.put("users", nuevo);
  sessionStorage.setItem("usuarioActivo", JSON.stringify(nuevo));
  return nuevo;
}

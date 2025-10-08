// Simulación de credenciales válidas (en producción, esto iría al backend)
const VALID_USERS = [
  { email: 'juan@universidaddelsur.edu.bo', password: 'Pass123!', facultad: 'ingenieria' },
  { email: 'ana@universidaddelsur.edu.bo', password: 'Pass123!', facultad: 'ciencias' },
  { email: 'carlos@universidaddelsur.edu.bo', password: 'Pass123!', facultad: 'humanidades' },
  { email: 'lucia@universidaddelsur.edu.bo', password: 'Pass123!', facultad: 'economia' },
  { email: 'miguel@universidaddelsur.edu.bo', password: 'Pass123!', facultad: 'salud' },
  { email: 'admin@universidaddelsur.edu.bo', password: 'Admin123!', facultad: 'ingenieria' }
];

async function login(email, password) {
  if (!email.endsWith('@universidaddelsur.edu.bo')) {
    throw new Error('Solo correos institucionales (@universidaddelsur.edu.bo)');
  }

  const userRecord = VALID_USERS.find(u => u.email === email && u.password === password);
  if (!userRecord) {
    throw new Error('Credenciales incorrectas');
  }

  const user = {
    email,
    nombre: email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1),
    rol: email === 'admin@universidaddelsur.edu.bo' ? 'administrador' : 'estudiante',
    facultad: userRecord.facultad
  };

  localStorage.setItem('userData', JSON.stringify(user));
  return user;
}

function logout() {
  localStorage.removeItem('userData');
  window.location.reload();
}

document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    await login(email, password);
    Swal.fire('Éxito', 'Inicio de sesión correcto', 'success');
    showDashboard();
  } catch (err) {
    Swal.fire('Error', err.message, 'error');
  }
});
let currentUser = null;

async function initApp() {
  await db.init();
  const userData = localStorage.getItem('userData');
  if (userData) {
    currentUser = JSON.parse(userData);
    applyFacultyTheme(currentUser.facultad);
    showDashboard();
  } else {
    showLogin();
  }
  NotificationSystem.init();

  // Eventos para tabs
  document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const tabName = tab.getAttribute('data-tab');
      showTab(tabName);
    });
  });
}

function showLogin() {
  document.getElementById('loginPage').classList.add('active');
  document.getElementById('dashboardPage').classList.remove('active');
}

function showDashboard() {
  document.getElementById('loginPage').classList.remove('active');
  document.getElementById('dashboardPage').classList.add('active');
  
  const user = currentUser;
  const facultad = FACULTADES.find(f => f.id === user.facultad) || FACULTADES[0];
  const avatarUrl = localStorage.getItem('userAvatar') || MediaManager.generateAvatar(user.nombre, facultad.color);

  document.getElementById('userWelcome').textContent = `Hola, ${user.nombre}`;
  document.getElementById('userName').textContent = user.nombre;
  document.getElementById('userEmail').textContent = user.email;
  document.getElementById('userAvatar').src = avatarUrl;
  document.getElementById('profileImage').src = avatarUrl;
  document.getElementById('profileName').textContent = user.nombre;
  document.getElementById('profileEmail').textContent = user.email;
  document.getElementById('profileFacultad').textContent = facultad.nombre;
  document.getElementById('profileRol').textContent = user.rol;
  document.getElementById('facultadNombre').textContent = facultad.nombre;
  
  loadEvents();
  loadGroups();
  loadQuestions();
}

function showTab(tabName) {
  document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.nav-tab').forEach(el => el.classList.remove('active'));
  document.getElementById(`tab-${tabName}`).classList.add('active');
  document.querySelector(`.nav-tab[data-tab="${tabName}"]`).classList.add('active');
}

function openCreateEventModal() { document.getElementById('modalEvento').classList.remove('hidden'); }
function openCreateGroupModal() { document.getElementById('modalGrupo').classList.remove('hidden'); }
function openNewQuestionModal() { document.getElementById('modalPregunta').classList.remove('hidden'); }
function closeModal(id) { document.getElementById(id).classList.add('hidden'); }

document.addEventListener('DOMContentLoaded', initApp);
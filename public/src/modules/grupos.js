async function loadGroups() {
  const user = JSON.parse(localStorage.getItem('userData'));
  const grupos = await db.getAllByFacultad('grupos', user.facultad);
  const container = document.getElementById('listaGrupos');
  container.innerHTML = grupos.length === 0 ? '<p class="text-muted">No hay grupos de estudio.</p>' :
    grupos.map(g => `
      <div class="evento-card">
        <h4>${g.nombre}</h4>
        <p>${g.descripcion || ''}</p>
        <small>Materia: ${g.materia} • ${g.privado ? '🔒 Privado' : '🌐 Público'}</small>
      </div>
    `).join('');
  document.getElementById('statGroups').textContent = grupos.length;
}

document.getElementById('crearGrupoForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    const user = JSON.parse(localStorage.getItem('userData'));
    const nombre = document.getElementById('nombreGrupo').value.trim();
    const materia = document.getElementById('materiaGrupo').value.trim();
    const desc = document.getElementById('descGrupo').value.trim();
    const privado = document.getElementById('privadoGrupo').checked;

    if (!nombre || !materia) {
      throw new Error('Nombre y materia son obligatorios');
    }

    const grupo = {
      id: 'grupo_' + Date.now(),
      nombre,
      materia,
      descripcion: desc,
      privado,
      facultad: user.facultad,
      creador: user.email
    };

    await db.add('grupos', grupo);
    closeModal('modalGrupo');
    loadGroups();
    Swal.fire('Éxito', 'Grupo creado correctamente', 'success');
  } catch (err) {
    Swal.fire('Error', err.message, 'error');
  }
});
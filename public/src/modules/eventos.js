async function loadEvents() {
  const user = JSON.parse(localStorage.getItem('userData'));
  const eventos = await db.getAllByFacultad('eventos', user.facultad);
  const container = document.getElementById('listaEventos');
  container.innerHTML = eventos.length === 0 ? '<p class="text-muted">No hay eventos programados.</p>' :
    eventos.map(e => `
      <div class="evento-card">
        <h4>${e.titulo}</h4>
        <p>${e.descripcion || ''}</p>
        <small>${new Date(e.fecha).toLocaleString('es-ES')} • ${e.lugar} • ${e.tipo}</small>
      </div>
    `).join('');
  document.getElementById('statEvents').textContent = eventos.length;
}

document.getElementById('crearEventoForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    const user = JSON.parse(localStorage.getItem('userData'));
    const titulo = document.getElementById('tituloEvento').value.trim();
    const desc = document.getElementById('descEvento').value.trim();
    const fecha = document.getElementById('fechaEvento').value;
    const lugar = document.getElementById('lugarEvento').value.trim();
    const tipo = document.getElementById('tipoEvento').value;

    if (!titulo || !fecha || !lugar || !tipo) {
      throw new Error('Todos los campos son obligatorios');
    }

    const now = new Date();
    const eventDate = new Date(fecha);
    if (eventDate <= now) {
      throw new Error('La fecha debe ser futura');
    }

    const evento = {
      id: 'evento_' + Date.now(),
      titulo,
      descripcion: desc,
      fecha,
      lugar,
      tipo,
      facultad: user.facultad,
      creador: user.email
    };

    await db.add('eventos', evento);
    closeModal('modalEvento');
    loadEvents();
    Swal.fire('Éxito', 'Evento creado correctamente', 'success');
  } catch (err) {
    Swal.fire('Error', err.message, 'error');
  }
});
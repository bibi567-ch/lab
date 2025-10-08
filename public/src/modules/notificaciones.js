async function loadQuestions() {
  const user = JSON.parse(localStorage.getItem('userData'));
  const preguntas = await db.getAllByFacultad('foro', user.facultad);
  const container = document.getElementById('listaPreguntas');
  container.innerHTML = preguntas.length === 0 ? '<p class="text-muted">No hay preguntas en el foro.</p>' :
    preguntas.map(p => `
      <div class="evento-card">
        <h4>${p.titulo}</h4>
        <p>${p.cuerpo.substring(0, 120)}${p.cuerpo.length > 120 ? '...' : ''}</p>
        <small>Por: ${p.autor.split('@')[0]} • ${p.categoria} • ${p.resuelta ? '✅ Resuelta' : '❓ Pendiente'}</small>
      </div>
    `).join('');
  document.getElementById('statQuestions').textContent = preguntas.length;
}

document.getElementById('nuevaPreguntaForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    const user = JSON.parse(localStorage.getItem('userData'));
    const titulo = document.getElementById('tituloPregunta').value.trim();
    const cuerpo = document.getElementById('cuerpoPregunta').value.trim();
    const categoria = document.getElementById('categoriaPregunta').value;

    if (!titulo || !cuerpo) {
      throw new Error('Título y cuerpo son obligatorios');
    }

    const pregunta = {
      id: 'pregunta_' + Date.now(),
      titulo,
      cuerpo,
      autor: user.email,
      categoria,
      facultad: user.facultad,
      respuestas: [],
      resuelta: false,
      fecha: new Date().toISOString()
    };

    await db.add('foro', pregunta);
    closeModal('modalPregunta');
    loadQuestions();
    Swal.fire('Éxito', 'Pregunta publicada', 'success');
  } catch (err) {
    Swal.fire('Error', err.message, 'error');
  }
});
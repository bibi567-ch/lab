const FACULTADES = [
  { id: 'ingenieria', nombre: 'Ingeniería', color: '#3B82F6', icon: '⚙️' },
  { id: 'ciencias', nombre: 'Ciencias', color: '#10B981', icon: '🔬' },
  { id: 'humanidades', nombre: 'Humanidades', color: '#8B5CF6', icon: '📚' },
  { id: 'economia', nombre: 'Economía', color: '#F59E0B', icon: '📊' },
  { id: 'salud', nombre: 'Salud', color: '#EF4444', icon: '⚕️' }
];

function applyFacultyTheme(facultadId) {
  document.body.className = document.body.className.replace(/facultad-\w+/g, '');
  document.body.classList.add(`facultad-${facultadId}`);
}
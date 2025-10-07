-- basic seeds
INSERT OR IGNORE INTO roles(name) VALUES ('student'),('professor'),('admin');

INSERT OR IGNORE INTO faculties(code,name,theme_json) VALUES
('FENG','Facultad de Ingeniería', '{"primary":"#1d4ed8","accent":"#06b6d4"}'),
('FCA','Facultad de Ciencias Administrativas', '{"primary":"#ef4444","accent":"#f59e0b"}'),
('FCB','Facultad de Ciencias Básicas', '{"primary":"#10b981","accent":"#34d399"}'),
('FARQ','Facultad de Arquitectura', '{"primary":"#7c3aed","accent":"#a78bfa"}'),
('FAGRI','Facultad de Agronomía', '{"primary":"#059669","accent":"#10b981"}');

INSERT OR IGNORE INTO users(email,name,role_id,faculty_id) VALUES
('admin@universidaddelsur.edu.bo','Admin', (SELECT id FROM roles WHERE name='admin'), 1);

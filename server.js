/**
 * Simple Express server using SQLite (optional, for local sync)
 * Minimal skeleton for local development.
 */
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const DB_FILE = path.join(__dirname, 'database.sqlite');
const dbExists = fs.existsSync(DB_FILE);
const db = new sqlite3.Database(DB_FILE);

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

fs.mkdirSync(path.join(__dirname, 'uploads'), { recursive: true });

if (!dbExists) {
  const schema = fs.readFileSync(path.join(__dirname, 'database', 'schema.sql'), 'utf8');
  db.exec(schema);
  const seeds = fs.readFileSync(path.join(__dirname, 'database', 'seeds.sql'), 'utf8');
  db.exec(seeds);
  console.log('Database created and seeded.');
}

app.get('/api/health', (req, res) => res.json({ ok: true }));

app.post('/api/auth/login', (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: 'email required' });
  db.get('SELECT id,email,name,faculty_id FROM users WHERE email = ?', [email], (err,row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: 'user not found' });
    res.json({ user: row, token: 'dev-token-placeholder' });
  });
});

app.get('/api/faculties/:id/events', (req, res) => {
  const fid = req.params.id;
  db.all('SELECT * FROM events WHERE faculty_id = ? ORDER BY date ASC', [fid], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

const upload = multer({ dest: path.join(__dirname, 'uploads/') });
app.post('/api/media/upload', upload.single('file'), (req,res)=>{
  if (!req.file) return res.status(400).json({ error: 'no file' });
  const fileUrl = `/uploads/${req.file.filename}`;
  const sql = 'INSERT INTO media(owner_id,type,url,meta_json) VALUES(?,?,?,?)';
  db.run(sql, [req.body.owner_id || null, req.file.mimetype, fileUrl, JSON.stringify({ originalname: req.file.originalname })], function(err){
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID, url: fileUrl });
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=> console.log('CampusConnect backend running on port', PORT));

const express = require('express');
const path = require('path');
const mysql = require('mysql2');
const app = express();
const port = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Configuration de la base de données
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'gestion_personnel',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Connexion à la base de données
db.connect(err => {
  if (err) {
    console.error('Erreur de connexion MySQL:', err);
    return;
  }
  console.log('Connecté à MySQL');
});

/* 
 * Routes pour les employés (employees)
 */
app.get('/api/employees', (req, res) => {
  db.query('SELECT * FROM employees', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

app.get('/api/employees/:id', (req, res) => {
  const { id } = req.params;
  db.query('SELECT * FROM employees WHERE id = ?', [id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ error: 'Employé non trouvé' });
    res.json(results[0]);
  });
});

app.post('/api/employees', (req, res) => {
  const { lastName, firstName, position, department, hireDate } = req.body;
  
  if (!lastName || !firstName || !position || !department || !hireDate) {
    return res.status(400).json({ error: 'Tous les champs sont requis' });
  }

  db.query(
    'INSERT INTO employees (lastName, firstName, position, department, hireDate) VALUES (?, ?, ?, ?, ?)',
    [lastName, firstName, position, department, hireDate],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ id: results.insertId });
    }
  );
});

app.put('/api/employees/:id', (req, res) => {
  const { id } = req.params;
  const { lastName, firstName, position, department, hireDate } = req.body;

  db.query(
    'UPDATE employees SET lastName = ?, firstName = ?, position = ?, department = ?, hireDate = ? WHERE id = ?',
    [lastName, firstName, position, department, hireDate, id],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      if (results.affectedRows === 0) {
        return res.status(404).json({ error: 'Employé non trouvé' });
      }
      res.json({ success: true });
    }
  );
});

app.delete('/api/employees/:id', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM employees WHERE id = ?', [id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.affectedRows === 0) {
      return res.status(404).json({ error: 'Employé non trouvé' });
    }
    res.json({ success: true });
  });
});

/* 
 * Routes pour les congés (leaves)
 */
app.get('/api/leaves', (req, res) => {
  db.query(`
    SELECT l.*, CONCAT(e.firstName, ' ', e.lastName) AS employeeName 
    FROM leaves l
    JOIN employees e ON l.employeeId = e.id
  `, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

app.get('/api/leaves/:id', (req, res) => {
  const { id } = req.params;
  db.query(`
    SELECT l.*, CONCAT(e.firstName, ' ', e.lastName) AS employeeName 
    FROM leaves l
    JOIN employees e ON l.employeeId = e.id
    WHERE l.id = ?
  `, [id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ error: 'Congé non trouvé' });
    res.json(results[0]);
  });
});

app.post('/api/leaves', (req, res) => {
  const { employeeId, type, startDate, endDate, reason, status } = req.body;
  
  if (!employeeId || !type || !startDate || !endDate) {
    return res.status(400).json({ error: 'Champs requis manquants' });
  }

  db.query(
    'INSERT INTO leaves (employeeId, type, startDate, endDate, reason, status) VALUES (?, ?, ?, ?, ?, ?)',
    [employeeId, type, startDate, endDate, reason, status || 'pending'],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ id: results.insertId });
    }
  );
});

app.put('/api/leaves/:id/status', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!['pending', 'approved', 'rejected'].includes(status)) {
    return res.status(400).json({ error: 'Statut invalide' });
  }

  db.query(
    'UPDATE leaves SET status = ? WHERE id = ?',
    [status, id],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      if (results.affectedRows === 0) {
        return res.status(404).json({ error: 'Congé non trouvé' });
      }
      res.json({ success: true });
    }
  );
});

app.delete('/api/leaves/:id', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM leaves WHERE id = ?', [id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.affectedRows === 0) {
      return res.status(404).json({ error: 'Congé non trouvé' });
    }
    res.json({ success: true });
  });
});

/* 
 * Routes pour les évaluations (evaluations)
 */
app.get('/api/evaluations', (req, res) => {
  db.query(`
    SELECT ev.*, CONCAT(e.firstName, ' ', e.lastName) AS employeeName 
    FROM evaluations ev
    JOIN employees e ON ev.employeeId = e.id
  `, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

app.post('/api/evaluations', (req, res) => {
  const { employeeId, evaluationDate, performance, comments } = req.body;
  
  if (!employeeId || !evaluationDate || !performance) {
    return res.status(400).json({ error: 'Champs requis manquants' });
  }

  db.query(
    'INSERT INTO evaluations (employeeId, evaluationDate, performance, comments) VALUES (?, ?, ?, ?)',
    [employeeId, evaluationDate, performance, comments],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ id: results.insertId });
    }
  );
});

app.put('/api/evaluations/:id', (req, res) => {
  const { id } = req.params;
  const { employeeId, evaluationDate, performance, comments } = req.body;

  db.query(
    'UPDATE evaluations SET employeeId = ?, evaluationDate = ?, performance = ?, comments = ? WHERE id = ?',
    [employeeId, evaluationDate, performance, comments, id],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      if (results.affectedRows === 0) {
        return res.status(404).json({ error: 'Évaluation non trouvée' });
      }
      res.json({ success: true });
    }
  );
});

app.delete('/api/evaluations/:id', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM evaluations WHERE id = ?', [id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.affectedRows === 0) {
      return res.status(404).json({ error: 'Évaluation non trouvée' });
    }
    res.json({ success: true });
  });
});

// Servir les fichiers statiques
app.use(express.static(path.join(__dirname, 'NOUVEAU DOSSIER')));

// Route de fallback
app.use(express.static(path.join(__dirname, 'NOUVEAU DOSSIER', 'public')));
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
 
});


// Gestion des erreurs
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Erreur interne du serveur' });
});

// Démarrer le serveur
app.listen(port, () => {
  console.log(`Serveur démarré sur http://localhost:${port}`);
});
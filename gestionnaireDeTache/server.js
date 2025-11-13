const express = require('express');

const app = express();
const PORT = 3000;
app.use(express.json());
app.set('view engine', 'ejs');
app.listen(PORT, () => console.log(`Serveur en cours d'exécution sur http://localhost:${PORT}`));


app.get('/', (req, res) => { res.render('index', { user: 'Omar Farouk' }); });
app.get('/about', (req, res) => { res.render('about'); });
app.get('/contact', (req, res) => { res.render('contact'); });

let tasks = [
	{ id: 1, title: 'Apprendre Express', done: false },
	{ id: 2, title: 'Créer une application de démonstration', done: false },
];


app.get('/tasks', (req, res) => { res.render('tasks', { tasks }); });
app.get('/api/tasks', (req, res) => res.json(tasks));
// Envoi d'une nouvelle tâche POST :
app.post('/api/tasks', (req, res) => {
	const { title } = req.body;

	if (!title || title.trim() === '') {
		return res.status(400).json({ error: 'Le titre de la tâche ne peut pas être vide.' });
	}

	const newTask = {
		id: tasks.length + 1, title: title.trim(), done: false
	};
	tasks.push(newTask);
	res.status(201).json(newTask);
});
app.use(express.static('public'));

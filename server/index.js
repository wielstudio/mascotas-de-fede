import express from 'express';
import cors from 'cors';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { pets, services } from './data/pets.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const contactMessages = [];

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.get('/api/pets', (req, res) => {
  const { species } = req.query;
  if (species && species !== 'Todos') {
    const filtered = pets.filter(
      (pet) => pet.species.toLowerCase() === String(species).toLowerCase()
    );
    return res.json(filtered);
  }
  return res.json(pets);
});

app.get('/api/services', (_req, res) => {
  res.json(services);
});

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body ?? {};
  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return res.status(400).json({
      error: 'Por favor completá nombre, email y mensaje.'
    });
  }

  const newEntry = {
    id: contactMessages.length + 1,
    name: name.trim(),
    email: email.trim(),
    message: message.trim(),
    createdAt: new Date().toISOString()
  };
  contactMessages.push(newEntry);

  return res.status(201).json({
    ok: true,
    message: 'Consulta recibida correctamente. ¡Te responderemos pronto!',
    entry: newEntry
  });
});

const clientDistPath = path.resolve(__dirname, '../client/dist');
if (fs.existsSync(clientDistPath)) {
  app.use(express.static(clientDistPath));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(clientDistPath, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Servidor Node.js corriendo en http://localhost:${PORT}`);
});

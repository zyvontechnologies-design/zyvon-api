const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
app.use(cors());
app.use(express.json());

const BIN_ID = '6a06becd250b1311c3525b17';
const API_KEY = '$2a$10$6OoN8xkXaXb9BNxbgjDZGOwnHhl5VDYuEvU2HENRiHYmBJEy5UMai';
const BIN_URL = `https://api.jsonbin.io/v3/b/${BIN_ID}`;

const headers = {
  'Content-Type': 'application/json',
  'X-Access-Key': API_KEY
};

// GET todos los clientes
app.get('/clientes', async (req, res) => {
  try {
    const r = await fetch(BIN_URL + '/latest', { headers });
    const data = await r.json();
    res.json(data.record);
  } catch (e) {
    res.status(500).json({ error: 'Error al obtener clientes' });
  }
});

// GET cliente por código de proyecto
app.get('/cliente/:codigo', async (req, res) => {
  try {
    const r = await fetch(BIN_URL + '/latest', { headers });
    const data = await r.json();
    const clientes = data.record.clientes || [];
    const cliente = clientes.find(c => 
      c.codigo?.toLowerCase() === req.params.codigo.toLowerCase()
    );
    if (!cliente) return res.status(404).json({ error: 'Proyecto no encontrado' });
    res.json(cliente);
  } catch (e) {
    res.status(500).json({ error: 'Error al buscar proyecto' });
  }
});

// PUT actualizar todos los clientes (desde el CRM)
app.put('/clientes', async (req, res) => {
  try {
    const r = await fetch(BIN_URL, {
      method: 'PUT',
      headers,
      body: JSON.stringify(req.body)
    });
    const data = await r.json();
    res.json(data.record);
  } catch (e) {
    res.status(500).json({ error: 'Error al actualizar' });
  }
});

// PUT actualizar un cliente específico
app.put('/cliente/:codigo', async (req, res) => {
  try {
    const r = await fetch(BIN_URL + '/latest', { headers });
    const data = await r.json();
    let clientes = data.record.clientes || [];
    const idx = clientes.findIndex(c => 
      c.codigo?.toLowerCase() === req.params.codigo.toLowerCase()
    );
    if (idx === -1) return res.status(404).json({ error: 'Proyecto no encontrado' });
    clientes[idx] = { ...clientes[idx], ...req.body };
    const update = await fetch(BIN_URL, {
      method: 'PUT',
      headers,
      body: JSON.stringify({ clientes })
    });
    const updated = await update.json();
    res.json(updated.record);
  } catch (e) {
    res.status(500).json({ error: 'Error al actualizar cliente' });
  }
});

// POST agregar nuevo cliente
app.post('/cliente', async (req, res) => {
  try {
    const r = await fetch(BIN_URL + '/latest', { headers });
    const data = await r.json();
    let clientes = data.record.clientes || [];
    const nuevo = { ...req.body, fechaCreacion: new Date().toISOString() };
    clientes.push(nuevo);
    const update = await fetch(BIN_URL, {
      method: 'PUT',
      headers,
      body: JSON.stringify({ clientes })
    });
    const updated = await update.json();
    res.json({ ok: true, cliente: nuevo });
  } catch (e) {
    res.status(500).json({ error: 'Error al crear cliente' });
  }
});

// DELETE eliminar cliente
app.delete('/cliente/:codigo', async (req, res) => {
  try {
    const r = await fetch(BIN_URL + '/latest', { headers });
    const data = await r.json();
    let clientes = data.record.clientes || [];
    clientes = clientes.filter(c => 
      c.codigo?.toLowerCase() !== req.params.codigo.toLowerCase()
    );
    await fetch(BIN_URL, {
      method: 'PUT',
      headers,
      body: JSON.stringify({ clientes })
    });
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: 'Error al eliminar' });
  }
});

// Health check
app.get('/', (req, res) => {
  res.json({ 
    status: 'online', 
    empresa: 'Zyvon Technologies',
    version: '1.0.0'
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Zyvon API corriendo en puerto ${PORT}`);
});

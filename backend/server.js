const express = require('express');
const cors = require('cors');
require('dotenv').config();
require('./db'); // si no conecta, fallará aquí

const app = express();
app.use(cors({ origin: (o, cb) => cb(null, true), credentials: true }));
app.use(express.json());

// Health
app.get('/health', (_,res)=>res.json({ ok:true }));

// Rutas de auth
app.use('/auth', require('./routers/auth'));

// (Opcional) depuración rápida: comenta al terminar
// const pool = require('./db');
// app.get('/debug/db', async (_,res)=> {
//   const [db] = await pool.query('SELECT DATABASE() db');
//   const [n]  = await pool.query('SELECT COUNT(*) users FROM users');
//   res.json({ database: db[0].db, users: n[0].users });
// });

const port = process.env.PORT || 3001;
app.listen(port, ()=> console.log('API en http://localhost:'+port));

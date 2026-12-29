import express from 'express'
import cors from 'cors'
import Database from 'better-sqlite3'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const db = new Database(path.join(__dirname, 'magnus.db'))

db.exec(`
  CREATE TABLE IF NOT EXISTS employees (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    email TEXT NOT NULL,
    mobile TEXT,
    dob TEXT,
    gender TEXT,
    address TEXT,
    country TEXT,
    city TEXT,
    other_city TEXT,
    skills TEXT
  );
`)

const count = db.prepare('SELECT COUNT(*) AS count FROM employees').get()
if (count.count === 0) {
  const insert = db.prepare(`INSERT INTO employees
    (first_name,last_name,email,mobile,dob,gender,address,country,city,skills)
    VALUES (@first_name,@last_name,@email,@mobile,@dob,@gender,@address,@country,@city,@skills)`)
  const seed = [
    ['Ankur','Garg','ankurgarg89p@gmail.com','1234566789','2024-06-16','Male','', 'India','Delhi',''],
    ['Shwetha','S M','shwethasmshwethasm2@gmail.com','9019494334','2003-10-30','Female','', 'India','Vijayanagar',''],
    ['nutan','jha','nutan@gmail.com','9876543234','1998-09-07','Male','', 'India','Delhi',''],
    ['roky','kumar','roky@gmail.com','8745673423','1998-09-07','Male','', 'India','Delhi',''],
  ]
  for (const row of seed) insert.run({
    first_name: row[0], last_name: row[1], email: row[2], mobile: row[3],
    dob: row[4], gender: row[5], address: row[6], country: row[7],
    city: row[8], skills: row[9],
  })
}

const app = express()
app.use(cors())
app.use(express.json())

app.get('/api/employees', (req, res) => {
  const name = String(req.query.name || '').trim().toLowerCase()
  const mobile = String(req.query.mobile || '').trim()
  let sql = 'SELECT * FROM employees'
  const clauses = []
  const params = {}
  if (name) {
    clauses.push("(lower(first_name || ' ' || last_name) LIKE @name)")
    params.name = `%${name}%`
  }
  if (mobile) {
    clauses.push('mobile LIKE @mobile')
    params.mobile = `%${mobile}%`
  }
  if (clauses.length) sql += ' WHERE ' + clauses.join(' AND ')
  sql += ' ORDER BY id ASC'
  res.json(db.prepare(sql).all(params))
})

app.post('/api/employees', (req, res) => {
  const e = req.body
  if (!e.first_name || !e.last_name || !e.email) {
    return res.status(400).json({ error: 'First name, last name and email are required' })
  }
  const result = db.prepare(`INSERT INTO employees
    (first_name,last_name,email,mobile,dob,gender,address,country,city,other_city,skills)
    VALUES (@first_name,@last_name,@email,@mobile,@dob,@gender,@address,@country,@city,@other_city,@skills)`).run(e)
  res.status(201).json(db.prepare('SELECT * FROM employees WHERE id = ?').get(result.lastInsertRowid))
})

app.put('/api/employees/:id', (req, res) => {
  const e = req.body
  db.prepare(`UPDATE employees SET
    first_name=@first_name,last_name=@last_name,email=@email,mobile=@mobile,
    dob=@dob,gender=@gender,address=@address,country=@country,city=@city,
    other_city=@other_city,skills=@skills WHERE id=@id`).run({ ...e, id: req.params.id })
  res.json(db.prepare('SELECT * FROM employees WHERE id = ?').get(req.params.id))
})

app.delete('/api/employees/:id', (req, res) => {
  db.prepare('DELETE FROM employees WHERE id = ?').run(req.params.id)
  res.status(204).end()
})

app.post('/api/login', (req, res) => {
  const { identifier, password } = req.body
  if (identifier && password === 'jobprogram') {
    return res.json({ role: 'User', name: 'Guest User' })
  }
  if (identifier === 'admin' && password === 'jobprogram') {
    return res.json({ role: 'Admin', name: 'Guest User' })
  }
  res.status(401).json({ error: 'Invalid email or password' })
})

app.listen(3001, () => console.log('Magnus API running on http://localhost:3001'))

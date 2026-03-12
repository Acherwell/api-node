const Database = require('better-sqlite3')

const db = new Database('capteurs.db')

// Créer la table si elle existe pas
db.exec(`
    CREATE TABLE IF NOT EXISTS capteurs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nom TEXT NOT NULL,
        valeur REAL NOT NULL,
        statut TEXT NOT NULL,
        timestamp TEXT NOT NULL
    )
`)

function getAll() {
    return db.prepare('SELECT * FROM capteurs').all()
}

function getByNom(nom) {
    return db.prepare('SELECT * FROM capteurs WHERE nom = ?').all(nom)
}

function getAlertes() {
    return db.prepare("SELECT * FROM capteurs WHERE statut != 'OK'").all()
}

function insert(nom, valeur, statut) {
    const timestamp = new Date().toISOString().replace('T', ' ').slice(0, 19)
    const stmt = db.prepare('INSERT INTO capteurs (nom, valeur, statut, timestamp) VALUES (?, ?, ?, ?)')
    return stmt.run(nom, valeur, statut, timestamp)
}

module.exports = { getAll, getByNom, getAlertes, insert }
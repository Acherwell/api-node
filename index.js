const express = require('express')
const app = express()
const db = require('./database')
const { genererToken, verifierToken, utilisateurs } = require('./auth')

app.use(express.json())

function calculerStatut(nom, valeur) {
    if (nom.startsWith('temp_')) {
        if (valeur > 30) return 'ALERTE CHAUD'
        if (valeur < 0) return 'ALERTE FROID'
        return 'OK'
    }
    if (nom.startsWith('humidite_')) {
        if (valeur > 80) return 'TROP HUMIDE'
        if (valeur < 20) return 'TROP SEC'
        return 'OK'
    }
    return 'INCONNU'
}

// =====================
// AUTH
// =====================

app.post('/login', (req, res) => {
    const { username, password } = req.body

    if (!username || !password) {
        return res.status(400).json({ erreur: 'Username et password requis' })
    }

    const user = utilisateurs.find(u => u.username === username && u.password === password)

    if (!user) {
        return res.status(401).json({ erreur: 'Identifiants incorrects' })
    }

    const token = genererToken(user)
    res.json({ message: 'Connecté', token })
})

// =====================
// ROUTES PUBLIQUES
// =====================

app.get('/', (req, res) => {
    res.json({ message: 'API Node.js opérationnelle' })
})

app.get('/capteurs', (req, res) => {
    const donnees = db.getAll()
    res.json({ count: donnees.length, donnees })
})

app.get('/capteurs/:nom', (req, res) => {
    const donnees = db.getByNom(req.params.nom)
    if (!donnees.length) {
        return res.status(404).json({ erreur: `Capteur '${req.params.nom}' introuvable` })
    }
    res.json({ nom: req.params.nom, count: donnees.length, donnees })
})

app.get('/alertes', (req, res) => {
    const alertes = db.getAlertes()
    res.json({ count: alertes.length, donnees: alertes })
})

// =====================
// ROUTES PROTÉGÉES
// =====================

app.post('/capteurs', verifierToken, (req, res) => {
    const { nom, valeur } = req.body
    if (!nom || valeur === undefined) {
        return res.status(400).json({ erreur: "Champs 'nom' et 'valeur' requis" })
    }
    const statut = calculerStatut(nom, parseFloat(valeur))
    db.insert(nom, parseFloat(valeur), statut)
    res.status(201).json({ message: 'Capteur ajouté', nom, valeur, statut })
})

app.listen(3000, () => {
    console.log('Serveur démarré sur http://127.0.0.1:3000')
})
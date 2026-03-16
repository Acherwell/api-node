const jwt = require('jsonwebtoken')

require('dotenv').config()
const SECRET = process.env.JWT_SECRET

// Utilisateurs hardcodés pour l'instant
const utilisateurs = [
    { id: 1, username: 'admin', password: 'admin123' },
]

function genererToken(user) {
    return jwt.sign(
        { id: user.id, username: user.username },
        SECRET,
        { expiresIn: '24h' }
    )
}

function verifierToken(req, res, next) {
    const header = req.headers['authorization']

    if (!header) {
        return res.status(401).json({ erreur: 'Token manquant' })
    }

    const token = header.split(' ')[1] // "Bearer <token>"

    try {
        const decoded = jwt.verify(token, SECRET)
        req.user = decoded
        next()
    } catch (err) {
        return res.status(403).json({ erreur: 'Token invalide ou expiré' })
    }
}

module.exports = { genererToken, verifierToken, utilisateurs }
/**
 * AGENTAUTH DEMO - Versão Gratuita
 * Google OAuth básico em 50 linhas
 */

require('dotenv').config();
const express = require('express');
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;

const app = express();
const PORT = process.env.PORT || 3000;

// Serialização básica
passport.serializeUser((user, done) => done(null, user));
passport.deserializeUser((obj, done) => done(null, obj));

// Configuração Google OAuth
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: "/auth/google/callback"
  },
  (accessToken, refreshToken, profile, done) => {
    console.log('✅ Usuário autenticado:', profile.emails[0].value);
    return done(null, profile);
  }
));

app.use(require('express-session')({ 
  secret: 'demo-secret', 
  resave: false, 
  saveUninitialized: true 
}));
app.use(passport.initialize());
app.use(passport.session());

// ============================================
// ROTAS
// ============================================

// Página inicial com login
app.get('/', (req, res) => {
  res.send(`
    <h1>🚀 AgentAuth Demo</h1>
    <p>Versão gratuita - Google OAuth</p>
    <a href="/auth/google"><button>Login com Google</button></a>
    <hr>
    <p><a href="https://agentauth-pro.vercel.app">Ver versões pagas →</a></p>
  `);
});

// Login Google
app.get('/auth/google',
  passport.authenticate('google', { scope: ['profile', 'email'] }));

// Callback
app.get('/auth/google/callback',
  passport.authenticate('google', { failureRedirect: '/' }),
  (req, res) => {
    res.json({
      success: true,
      message: 'Login demo funcionando! 🎉',
      user: {
        name: req.user.displayName,
        email: req.user.emails[0].value,
        photo: req.user.photos[0].value
      },
      upgrade: 'Para mais features: https://agentauth-pro.vercel.app'
    });
  });

// Logout
app.get('/logout', (req, res) => {
  req.logout(() => res.redirect('/'));
});

// ============================================
// START
// ============================================

app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════╗
║   AGENTAUTH DEMO - Rodando! 🚀     ║
╠════════════════════════════════════╣
║  http://localhost:${PORT}               ║
║                                    ║
║  Versão completa:                  ║
║  https://agentauth-pro.vercel.app  ║
╚════════════════════════════════════╝
  `);
});

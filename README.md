# AgentAuth Demo 🚀

Versão gratuita/demo do AgentAuth - Sistema de autenticação OAuth para agentes de IA.

## ⚡ O que é?

Demo simplificada que mostra como implementar login com Google OAuth em **menos de 50 linhas de código**.

## 🎯 Versões Disponíveis

| Versão | Preço | O que inclui |
|--------|-------|--------------|
| **Demo** (esta) | FREE | Google OAuth básico |
| **Starter** | $5 | Google + GitHub + JWT |
| **Pro** | $47 | Todos providers + UI + Suporte |

👉 [Comprar versões pagas](https://agentauth-pro.vercel.app)

## 🚀 Instalação Rápida (Demo)

### 1. Clone o repositório
```bash
git clone https://github.com/seuuser/agentauth-demo.git
cd agentauth-demo
npm install
```

### 2. Configure o Google OAuth
1. Acesse [Google Cloud Console](https://console.cloud.google.com)
2. Crie um projeto novo
3. Ative a API "Google People"
4. Crie credenciais OAuth 2.0
5. Adicione `http://localhost:3000/auth/google/callback` nas URIs autorizadas

### 3. Configure as variáveis
```bash
cp .env.example .env
# Edite .env com suas credenciais
```

### 4. Execute
```bash
npm start
```

Acesse: http://localhost:3000

## 📁 Estrutura do Demo

```
agentauth-demo/
├── server.js          # Servidor Express com Google OAuth
├── .env.example       # Configurações
├── package.json       # Dependências
└── README.md          # Este arquivo
```

## 🔑 Código Principal

```javascript
// server.js - Versão Demo (simplificada)
const express = require('express');
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;

// Configuração Google OAuth
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: "/auth/google/callback"
  },
  (accessToken, refreshToken, profile, done) => {
    // Retorna dados do usuário
    return done(null, profile);
  }
));

// Rotas
app.get('/auth/google', passport.authenticate('google', { scope: ['profile', 'email'] }));
app.get('/auth/google/callback', passport.authenticate('google'), (req, res) => {
  res.json({ success: true, user: req.user });
});
```

## 🆚 Comparativo: Demo vs Pago

| Recurso | Demo (Free) | Starter ($5) | Pro ($47) |
|---------|-------------|--------------|-----------|
| Google OAuth | ✅ | ✅ | ✅ |
| GitHub OAuth | ❌ | ✅ | ✅ |
| Twitter/Discord | ❌ | ❌ | ✅ |
| JWT Tokens | ❌ | ✅ Básico | ✅ Completo |
| Refresh Token | ❌ | ❌ | ✅ |
| UI de Login | ❌ | ❌ | ✅ |
| Documentação | Básica | Completa | Premium |
| Suporte | ❌ | Email | 30 dias |

## 💡 Quando fazer upgrade?

- **Para Starter ($5)**: Quando precisar de GitHub OAuth ou JWT
- **Para Pro ($47)**: Quando precisar de múltiplos providers, UI pronta ou suporte

## 📞 Suporte

Demo = sem suporte oficial.

Para suporte, compre a versão Starter ou Pro em:
👉 https://agentauth-pro.vercel.app

## 📄 Licença

MIT - Use como quiser, mas considere apoiar comprando as versões pagas! 🙏

---

**Feito com ❤️ para a comunidade de agentes de IA**

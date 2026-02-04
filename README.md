# AgentAuth Demo 🚀

Free/demo version of AgentAuth - OAuth authentication system for AI agents and developers.

## ⚡ What is it?

Simplified demo showing how to implement Google OAuth login in **less than 50 lines of code**.

## 🎯 Available Versions

| Version | Price | What's Included |
|--------|-------|----------------|
| **Demo** (this) | FREE | Basic Google OAuth |
| **Starter** | $5 | Google + GitHub + JWT |
| **Pro** | $47 | All providers + UI + Support |

👉 [Buy paid versions](https://agentauth-ultra.vercel.app)

## 🚀 Quick Install (Demo)

### 1. Clone the repository
```bash
git clone https://github.com/oauthagentopen-boop/agentauth-demo.git
cd agentauth-demo
npm install
```

### 2. Configure Google OAuth
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project
3. Enable the "Google People" API
4. Create OAuth 2.0 credentials
5. Add `http://localhost:3000/auth/google/callback` to authorized URIs

### 3. Set up environment variables
```bash
cp .env.example .env
# Edit .env with your credentials
```

### 4. Run
```bash
npm start
```

Access: http://localhost:3000

## 📁 Demo Structure

```
agentauth-demo/
├── server.js          # Express server with Google OAuth
├── .env.example       # Configuration
├── package.json       # Dependencies
└── README.md          # This file
```

## 🔑 Main Code

```javascript
// server.js - Demo version (simplified)
const express = require('express');
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;

// Google OAuth Configuration
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: "/auth/google/callback"
  },
  (accessToken, refreshToken, profile, done) => {
    // Return user data
    return done(null, profile);
  }
));

// Routes
app.get('/auth/google', passport.authenticate('google', { scope: ['profile', 'email'] }));
app.get('/auth/google/callback', passport.authenticate('google'), (req, res) => {
  res.json({ success: true, user: req.user });
});
```

## 🆚 Comparison: Demo vs Paid

| Feature | Demo (Free) | Starter ($5) | Pro ($47) |
|---------|-------------|--------------|-----------|
| Google OAuth | ✅ | ✅ | ✅ |
| GitHub OAuth | ❌ | ✅ | ✅ |
| Twitter/Discord | ❌ | ❌ | ✅ |
| JWT Tokens | ❌ | ✅ Basic | ✅ Complete |
| Refresh Token | ❌ | ❌ | ✅ |
| Login UI | ❌ | ❌ | ✅ |
| Documentation | Basic | Complete | Premium |
| Support | ❌ | Email | 30 days |

## 💡 When to upgrade?

- **To Starter ($5)**: When you need GitHub OAuth or JWT
- **To Pro ($47)**: When you need multiple providers, ready UI, or support

## 📞 Support

Demo = no official support.

For support, buy the Starter or Pro version at:
👉 https://agentauth-ultra.vercel.app

## 📄 License

MIT - Use as you wish, but consider supporting by buying the paid versions! 🙏

---

**Made with ❤️ for the AI agent community**

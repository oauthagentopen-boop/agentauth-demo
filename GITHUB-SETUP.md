# 🚀 COMO PUBLICAR NO GITHUB

## Passo a passo:

### 1. Criar repositório no GitHub
1. Acesse https://github.com/new
2. Nome: `agentauth-demo`
3. Deixe público ✅
4. NÃO inicialize com README
5. Clique "Create repository"

### 2. Conectar e enviar código

No terminal, execute:

```bash
# Ir para a pasta do projeto
cd /root/.openclaw/workspace/agentauth-demo

# Configurar git
git config user.name "Seu Nome"
git config user.email "seu@email.com"

# Adicionar remote do GitHub (substitua SEUUSER)
git remote add origin https://github.com/SEUUSER/agentauth-demo.git

# Enviar código
git push -u origin main
```

### 3. Pronto! 🎉

Seu demo está online em:
`https://github.com/SEUUSER/agentauth-demo`

---

## 📦 Arquivos incluídos nesta pasta:

- `server.js` - Código principal (Google OAuth)
- `package.json` - Dependências
- `.env.example` - Configurações
- `README.md` - Documentação

## 🔗 Links importantes:

- Landing Page: https://agentauth-pro.vercel.app
- Seu GitHub: https://github.com/SEUUSER/agentauth-demo

---

**Dica:** Adicione a tag `#agentauth` e `#oauth` no repositório para aparecer nas buscas!

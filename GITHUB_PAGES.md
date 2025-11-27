# Deploy no GitHub Pages

Este projeto está configurado para deploy automático no GitHub Pages.

## 🚀 Passos para Deploy

### 1. Configurar o Repositório

```bash
# Inicializar git (se ainda não fez)
git init

# Adicionar todos os arquivos
git add .

# Fazer o commit inicial
git commit -m "Initial commit"

# Criar repositório no GitHub e adicionar remote
git remote add origin https://github.com/vitor-veiga/Objetos-de-Aprendizagem.git

# Fazer push
git branch -M main
git push -u origin main
```

### 2. Configurar GitHub Pages

1. Vá para o repositório no GitHub
2. Clique em **Settings** (Configurações)
3. No menu lateral, clique em **Pages**
4. Em **Source**, selecione **GitHub Actions**

### 3. Ajustar o Base Path

No arquivo `vite.config.ts`, altere a linha:

```typescript
base: '/site/',  // Substitua 'site' pelo nome do seu repositório
```

Por exemplo, se seu repositório se chama `objetos-aprendizagem`:

```typescript
base: '/objetos-aprendizagem/',
```

### 4. Commit e Push

```bash
git add vite.config.ts
git commit -m "Configure base path for GitHub Pages"
git push
```

### 5. Aguardar Deploy

- O GitHub Actions será executado automaticamente
- Vá em **Actions** no repositório para acompanhar
- Após 2-3 minutos, o site estará disponível em:
  ```
  https://seu-usuario.github.io/nome-do-repo/
  ```

## 🔄 Atualizações Automáticas

Toda vez que você fizer push para a branch `main`, o site será automaticamente reconstruído e publicado!

```bash
# Fazer alterações no código
git add .
git commit -m "Descrição das mudanças"
git push
```

## 🌐 URLs

- **Repositório**: https://github.com/seu-usuario/nome-do-repo
- **Site publicado**: https://seu-usuario.github.io/nome-do-repo/

## 🐛 Troubleshooting

### Páginas em branco ou erro 404

1. Verifique se o `base` no `vite.config.ts` está correto
2. Certifique-se de que GitHub Pages está configurado para usar **GitHub Actions**

### Build falhou

1. Vá em **Actions** no GitHub
2. Clique no workflow com erro
3. Veja os logs para identificar o problema

### Comandos úteis

```bash
# Ver status do git
git status

# Ver histórico de commits
git log --oneline

# Ver remote configurado
git remote -v

# Forçar push (use com cuidado!)
git push -f origin main
```

## 📝 Notas

- O site é estático e completamente gratuito no GitHub Pages
- Limite de 1GB de espaço e 100GB de banda por mês
- Deploy automático a cada push
- SSL/HTTPS incluído automaticamente
- Suporta domínio personalizado (opcional)

## 🔒 Repositório Privado

Se o repositório for privado, o GitHub Pages requer GitHub Pro. Para repositórios públicos, é totalmente gratuito!

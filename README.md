# ILA Tailor Made — Website Moderno

Site estático da agência ILA, criado com **Astro** + **Tailwind CSS** e hospedado no **Cloudflare Pages**.

## 🚀 Quick Start

### Pré-requisitos
- Node.js 18+ instalado
- npm ou yarn
- Conta no GitHub
- Conta no Cloudflare

### Instalação Local

```bash
# 1. Clonar repositório
git clone https://github.com/seu-usuario/ila-tailor-made.git
cd ila-tailor-made

# 2. Instalar dependências
npm install

# 3. Rodar servidor de desenvolvimento
npm run dev

# O site estará disponível em http://localhost:3000
```

## 📁 Estrutura do Projeto

```
ila-tailor-made/
├── src/
│   ├── components/        # Componentes Astro reutilizáveis
│   ├── layouts/          # Layouts base
│   ├── pages/            # Páginas estáticas (index, 404)
│   └── styles/           # CSS global e variáveis
├── public/               # Assets estáticos (imagens, fonts)
├── astro.config.mjs      # Configuração do Astro
├── tailwind.config.mjs   # Configuração do Tailwind
└── package.json          # Dependências
```

## 🎨 Customização

### Cores
Edite `src/styles/global.css` para alterar a paleta de cores:

```css
:root {
  --color-brand-red: #e73525;
  --color-text: #000000;
  --color-bg: #ffffff;
  /* ... */
}
```

### Conteúdo
Os componentes estão em `src/components/`:
- `Hero.astro` - Seção hero
- `Services.astro` - Serviços
- `About.astro` - Sobre nós
- `Contact.astro` - Formulário de contato
- E mais...

### Formulário de Contato
O formulário usa **Formspree**. Para configurar:

1. Acesse https://formspree.io
2. Crie uma conta e um novo formulário
3. Copie o ID do formulário
4. No arquivo `src/components/Contact.astro`, substitua o `action` do formulário:
   ```html
   <form action="https://formspree.io/f/SEU_FORM_ID" method="POST">
   ```

## 🔨 Build & Deploy

### Build para produção
```bash
npm run build
```

Isto gera uma pasta `dist/` com o site compilado.

### Deploy no Cloudflare Pages (Recomendado)

#### Passo 1: Push para GitHub
```bash
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/seu-usuario/ila-tailor-made.git
git push -u origin main
```

#### Passo 2: Conectar Cloudflare Pages
1. Acesse https://dash.cloudflare.com/
2. Vá para **Pages** > **Create a project**
3. Selecione seu repositório do GitHub
4. Configure:
   - **Framework**: Astro
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
5. Clique em **Deploy**

#### Passo 3: Configurar Domínio
1. No Cloudflare Pages, vá para **Custom domain**
2. Adicione `ilabrazil.com`
3. Atualize os nameservers do seu domínio para:
   - `arthur.ns.cloudflare.com`
   - `rosa.ns.cloudflare.com`

> Aguarde a propagação DNS (pode levar até 48h, mas geralmente é mais rápido)

### Deploy no Vercel (Alternativa)
```bash
npm i -g vercel
vercel
```

## 📊 Performance

Meta: **90+ Lighthouse score**

Para testar:
```bash
npm run build
npm run preview
```

Abra Chrome DevTools > Lighthouse e rode uma auditoria.

## 📱 Responsividade

O site é totalmente responsivo com breakpoints em:
- Mobile: 0 - 640px
- Tablet: 641px - 1024px
- Desktop: 1025px+

Teste em dispositivos diferentes usando DevTools.

## 🔐 Segurança

- ✅ HTTPS automático (Cloudflare)
- ✅ Sem dependências de servidor
- ✅ Headers de segurança configurados
- ✅ GDPR compliant (sem cookies de tracking)

## 📚 Documentação

- [Astro Docs](https://docs.astro.build)
- [Tailwind CSS](https://tailwindcss.com)
- [Cloudflare Pages](https://pages.cloudflare.com)

## 💡 Próximos Passos

- [ ] Substituir `contato@ilabrazil.com` nos formulários
- [ ] Configurar Google Analytics (opcional)
- [ ] Adicionar sitemap.xml
- [ ] Adicionar schema.org structured data
- [ ] Testar em todos os navegadores

## 📞 Suporte

Para dúvidas sobre deployment ou customização:
1. Verifique a documentação do Astro
2. Consulte a skill de UI/UX (`/PLANO_FASE2.md`)
3. Entre em contato via WhatsApp 🚀

---

**Desenvolvido com ❤️ para ILA Tailor Made**

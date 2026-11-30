# Guia de Referência — Otimização de SEO, Performance, Acessibilidade e Navegação Agêntica (Vite + React + Vercel)

Este guia consolida todas as configurações, padrões técnicos e comandos aplicados nesta landing page (**Patrícia Gavazza — Psicóloga Clínica**) para atingir **95–100 no PageSpeed Insights (Mobile e Desktop)**, **100/100 em Acessibilidade**, **100/100 em SEO** e **3/3 em Navegação Agêntica (Lighthouse 13+)**, mantendo **Vite + React** sem precisar migrar para Next.js e sem alterar copy/layout visual já aprovado.

---

## 1. Resumo do Que Foi Aplicado Neste Projeto

| Área | Antes | Depois |
|---|---|---|
| **Imagens em `public/`** | ~15,3 MB (incluindo `imagem-home1.PNG` de 2,69 MB corrompido + `DSC_5791.jpg` de 8,45 MB) | ~550 KB totais em `.webp` responsivo + `og-image.jpg` (`1200×630`, 148 KB) |
| **HTML inicial (SEO/IA)** | SPA vazia (`<div id="root"></div>`), sem OG/Twitter, `canonical` e JSON-LD apenas via JS | Prerender estático em `dist/index.html` e `dist/privacidade/index.html` com HTML completo, OG, Twitter, `canonical` e JSON-LD `@graph` |
| **FAQ & `FAQPage`** | Respostas desmontadas do DOM (`AnimatePresence`), sem schema `FAQPage` | `<details>`/`<summary>` nativos (100% no DOM HTML) + schema `FAQPage` sincronizado |
| **Fontes & LCP** | 3 famílias bloqueantes + Hero com `opacity: 0` (`FadeIn`) | Fontes carregadas sem bloqueio (`preload` + `onload`), subset `&text=` na cursiva, Hero renderizado imediatamente + `<link rel="preload" as="image">` |
| **Analytics (GA4)** | Script bloqueante hardcoded no `<head>` duplicando com `Analytics.tsx`; eventos parciais | GA4 unificado com carregamento adiado (`load` + `requestIdleCallback`), `page_view` único e tracking completo (WhatsApp, formulário e Instagram) |
| **Segurança & Cache** | Sem `vercel.json` (sem CSP, sem HSTS, sem cache imutável, risco de 404 em subrotas) | `vercel.json` com HSTS, CSP (liberando GA4/Ads/Fonts), cache imutável de 1 ano, header `Link` para `llms.txt` e rewrite SPA |
| **Acessibilidade** | 6 pares de contraste abaixo de `4.5:1` (`2.35:1` a `4.35:1`), sem skip link, ARIA incompleto | Contraste WCAG AA (≥ `4.66:1`) via `--color-brand-pink-accessible: #8C4F50`, skip link, ARIA completo e `MotionConfig reducedMotion="user"` |
| **Navegação Agêntica** | `llms.txt` sem `> resumo` e sem links Markdown; sem header HTTP `Link` | `llms.txt` no padrão `llmstxt.org` (11 links Markdown) + header HTTP `Link` + `robots.txt` liberando `ClaudeBot`, `GPTBot`, `PerplexityBot`, `OAI-SearchBot` e `Google-Extended` |

### Mapa de Arquivos Principais
- `index.html` — Base HTML com metadados estáticos, OpenGraph/Twitter, preload responsivo da imagem LCP e fontes não bloqueantes.
- `src/data/seo.ts` — Fonte única de verdade para títulos, descriptions, URLs canônicas, perguntas do FAQ e JSON-LD (`@graph`).
- `src/entry-server.tsx` e `scripts/prerender.mjs` — Pipeline de prerender estático no build para `/` e `/privacidade`.
- `src/main.tsx` — Hidratação automática (`hydrateRoot` em produção / `createRoot` em dev).
- `src/components/Analytics.tsx` e `src/utils/analytics.ts` — GA4 adiado + eventos `generate_lead` e `social_click`.
- `src/components/FAQ.tsx` — Accordion em `<details>`/`<summary>` com `<h3>`.
- `src/index.css` — Paleta com `--color-brand-pink-accessible: #8C4F50` e suporte a `prefers-reduced-motion`.
- `vercel.json` — Headers de segurança/CSP, cache imutável, header `Link` e fallback SPA.
- `public/llms.txt`, `public/robots.txt`, `public/sitemap.xml` — Descoberta para buscadores e agentes de IA.

---

## 2. Otimização de Imagens (WebP) & OpenGraph (`1200×630`)

### Regras de Ouro
- **Nunca** usar PNG > 300 KB como Hero ou imagem OpenGraph (PNG > 500 KB quebra preview no WhatsApp).
- **Hero LCP:** gerar versão desktop (`≤ 130 KB`, `1600px`) e mobile (`≤ 70 KB`, `900px`) em `.webp`.
- **Imagens abaixo da dobra:** sempre usar `loading="lazy"`, `decoding="async"`, `width` e `height` explícitos.
- **Imagem OpenGraph:** sempre `1200×630`, formato `.jpg` (máxima compatibilidade no WhatsApp/Facebook/LinkedIn) e **< 200 KB**.
- **Limpeza:** apagar arquivos originais pesados e imagens não referenciadas de `public/` e da raiz.

### Comandos `ffmpeg` Reutilizáveis
```powershell
# Hero desktop (1600px) e mobile (900px)
ffmpeg -y -i public/hero-original.png -vf "scale=1600:-2" -c:v libwebp -quality 76 -compression_level 6 public/hero-desktop.webp
ffmpeg -y -i public/hero-original.png -vf "scale=900:-2" -c:v libwebp -quality 80 -compression_level 6 public/hero-mobile.webp

# OpenGraph 1200x630 (< 150 KB) com recorte centralizado/superior
ffmpeg -y -i public/hero-original.png -vf "scale=1200:630:force_original_aspect_ratio=increase,crop=1200:630:(iw-1200)/2:(ih-630)/4" -q:v 4 public/og-image.jpg

# Retrato / Foto de perfil (800px de largura — nítida em Retina 2x)
ffmpeg -y -i public/perfil-original.jpg -vf "scale=800:-2" -c:v libwebp -quality 82 -compression_level 6 public/perfil.webp

# Background de seção (desktop + mobile)
ffmpeg -y -i public/fundo-original.jpg -vf "scale=1600:-2" -c:v libwebp -quality 72 -compression_level 6 public/fundo-bg.webp
ffmpeg -y -i public/fundo-original.jpg -vf "scale=800:-2" -c:v libwebp -quality 75 -compression_level 6 public/fundo-bg-mobile.webp
```

### Uso no Hero (LCP Máximo)
No `index.html`:
```html
<link rel="preload" as="image" type="image/webp" href="/hero-mobile.webp" media="(max-width: 767px)" fetchpriority="high" />
<link rel="preload" as="image" type="image/webp" href="/hero-desktop.webp" media="(min-width: 768px)" fetchpriority="high" />
```

No componente `Hero.tsx` (**sem** `opacity: 0` / `FadeIn` bloqueando o `<h1>`):
```tsx
<picture>
  <source media="(min-width: 768px)" srcSet="/hero-desktop.webp" type="image/webp" />
  <img
    src="/hero-mobile.webp"
    alt="Descrição real da imagem"
    width={1600}
    height={900}
    fetchPriority="high"
    decoding="async"
    className="w-full h-full object-cover"
  />
</picture>
```

---

## 3. Metadata, OpenGraph, `robots.txt` & `sitemap.xml`

### Checklist de Metadados por Rota
- `<title>` único por página (sem duplicar marca).
- `<meta name="description">` entre **140 e 160 caracteres** com palavras-chave reais de busca.
- `<link rel="canonical" href="https://www.seudominio.com.br/rota" />` usando sempre o domínio oficial (`www` ou apex — nunca misturar).
- Tags `og:type`, `og:locale` (`pt_BR`), `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`, `og:image:type`, `og:image:width` (`1200`), `og:image:height` (`630`), `og:image:alt`.
- Tags `twitter:card` (`summary_large_image`), `twitter:title`, `twitter:description`, `twitter:image`, `twitter:image:alt`.

### `public/robots.txt` Padrão (Buscadores + Bots de IA)
```txt
User-agent: *
Allow: /

User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: GPTBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-Web
Allow: /

User-agent: anthropic-ai
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot-Extended
Allow: /

Sitemap: https://www.seudominio.com.br/sitemap.xml
```

### `public/sitemap.xml`
- Listar **somente rotas públicas reais** (ex.: `/` e `/privacidade`), com `<lastmod>` atualizado em formato `YYYY-MM-DD`.

---

## 4. Schema JSON-LD (`@graph`) & Regra Crítica de `FAQPage`

### Estrutura Recomendada (`@graph`)
Combine em um único `<script type="application/ld+json">` os nós interligados por `@id`:
1. **`WebSite`** (`url`, `name`, `inLanguage: "pt-BR"`, `description`)
2. **`Person`** (profissional liberal: `name`, `jobTitle`, `identifier` ex. CRP/CRM/OAB, `alumniOf`, `knowsAbout`, `image`, `telephone`, `sameAs`)
3. **`MedicalBusiness` / `ProfessionalService`** (`name`, `url`, `image`, `telephone`, `address`, `areaServed`, `availableLanguage`, `contactPoint`, `founder`, `sameAs`)
4. **`FAQPage`** (`mainEntity` com perguntas e respostas idênticas às visíveis na página)

### Consistência NAP (Obrigatório)
- Nome, telefone/WhatsApp, cidade/UF, modalidades de atendimento e links de `sameAs` devem ser **100% idênticos** entre texto da página, JSON-LD e `llms.txt`, sem URLs 404 ou promessas divergentes.

### Regra Crítica de `FAQPage`
- **Nunca** emitir `FAQPage` se as respostas fechadas forem removidas do DOM (ex.: `{isOpen && <div>...</div>}` ou modal fechado).
- Usar `<details>` e `<summary>` nativos para que **100% das respostas existam no HTML estático**:

```tsx
<details open={index === 0} className="group bg-white border rounded-xl overflow-hidden">
  <summary className="w-full px-5 py-4 flex items-center justify-between list-none cursor-pointer focus-visible:ring-2">
    <h3 className="m-0">{faq.question}</h3>
    <span aria-hidden="true" className="transition-transform group-open:rotate-180">
      <ChevronDown size={16} aria-hidden="true" />
    </span>
  </summary>
  <div className="px-5 pb-5">
    <p>{faq.answer}</p>
  </div>
</details>
```

---

## 5. Prerender Estático em Vite + React (SEO + WhatsApp + Agentes IA)

Em SPAs puras, crawlers que não executam JS recebem `<div id="root"></div>` vazio. Para resolver sem migrar de framework:

1. **Script de build (`package.json`):**
   ```json
   "build": "vite build && vite build --ssr src/entry-server.tsx --outDir dist-ssr && node scripts/prerender.mjs"
   ```
2. **`src/entry-server.tsx`:** renderiza cada rota com `renderToString` + `<StaticRouter location={url}>`.
3. **`scripts/prerender.mjs`:**
   - Injeta o HTML renderizado em `<!--PRERENDER_HTML-->` e o JSON-LD em `<!--PRERENDER_JSONLD-->`.
   - Atualiza `<title>`, `description`, `canonical`, `og:*` e `twitter:*` com `data-rh="true"` (para o `react-helmet-async` assumir o controle no cliente sem duplicar tags).
   - Remove preloads exclusivos da Home (como `hero-desktop.webp`) nas páginas secundárias (`/privacidade`) para evitar aviso de *"Unused preload"* no Lighthouse.
   - Gera `dist/index.html` e `dist/privacidade/index.html`.
   - Limpa `dist-ssr/` dentro de `try/catch` com `maxRetries: 5` (evita erro `ENOTEMPTY` causado por lock do OneDrive no Windows).
4. **`src/main.tsx`:** usa `hydrateRoot` quando `rootElement.firstElementChild` existe e `createRoot` em desenvolvimento.
5. **`.gitignore`:** incluir `dist-ssr/`.

---

## 6. Fontes Sem Bloqueio, GPU & TBT

### Carregamento Assíncrono do Google Fonts (`index.html`)
- Usar `preconnect` para `fonts.googleapis.com` e `fonts.gstatic.com`.
- Carregar CSS das fontes com `rel="preload" as="style" onload="this.onload=null;this.rel='stylesheet'"` + `<noscript>`.
- Se existir uma fonte decorativa/cursiva usada apenas na assinatura/logo, aplicar subset exato via `&text=...` (reduz de ~30 KB para ~1,5 KB):
  ```html
  <link
    rel="preload"
    as="style"
    href="https://fonts.googleapis.com/css2?family=Imperial+Script&text=Patr%C3%ADcia%20Gavazza&display=swap"
    onload="this.onload=null;this.rel='stylesheet'"
  />
  ```

### Boas Práticas de TBT & GPU
- Envolver a aplicação com `<MotionConfig reducedMotion="user">`.
- Adicionar `motion-reduce:animate-none` em animações utilitárias (`animate-pulse`) e `@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }` no CSS.
- Evitar empilhar `backdrop-blur-[8px]` + `maskImage` em áreas grandes sobre imagens (preferir gradientes CSS).
- Adicionar `{ passive: true }` em todos os `window.addEventListener('scroll', ...)`.
- Separar chunks de vendors pesados (`react` e `motion`) no `vite.config.ts`.

---

## 7. Analytics (GA4) Sem Penalizar Performance

- **Nunca** colocar `<script src="https://www.googletagmanager.com/gtag/js?...">` no topo do `<head>` bloqueando o carregamento inicial e duplicando com o componente React.
- Centralizar em `src/components/Analytics.tsx`:
  - Aguardar `window.load` + `requestIdleCallback` (com fallback `globalThis.setTimeout(..., 1200)`).
  - Configurar `gtag('config', gaId, { send_page_view: false })` e disparar `page_view` controlado por `useRef` (impede duplicidade no load inicial e no `StrictMode`).
- Centralizar eventos em `src/utils/analytics.ts`:
  - Fazer fallback para `window.dataLayer.push(...)` caso o usuário clique antes do script carregar.
  - Rastrear **todos** os pontos de conversão com `cta_location`: botões de WhatsApp (`generate_lead`), envio de formulário (`generate_lead`), cards de contato e redes sociais (`social_click`).

---

## 8. Segurança (Headers / CSP) & Navegação Agêntica (`vercel.json` + `llms.txt`)

### `vercel.json` Base
- `cleanUrls: true` e `trailingSlash: false`.
- **Headers de segurança em `/(.*)`:**
  - `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: DENY`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
  - `Content-Security-Policy` liberando explicitamente:
    - `script-src`: `'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://googleads.g.doubleclick.net`
    - `style-src`: `'self' 'unsafe-inline' https://fonts.googleapis.com`
    - `font-src`: `'self' https://fonts.gstatic.com data:`
    - `img-src`: `'self' data: blob: https://www.google-analytics.com https://www.googletagmanager.com https://www.google.com https://www.google.com.br https://googleads.g.doubleclick.net`
    - `connect-src`: `'self' https://www.google-analytics.com https://region1.google-analytics.com https://analytics.google.com https://stats.g.doubleclick.net https://www.googletagmanager.com https://www.google.com`
  - **Descoberta Agêntica (Lighthouse 13+):**
    - `Link: </llms.txt>; rel="describedby"; type="text/markdown"`
- **Cache imutável:** `Cache-Control: public, max-age=31536000, immutable` em `/assets/(.*)` e em `(.+\.(?:webp|jpg|jpeg|png|svg|ico|woff2))`.
- **Header do `llms.txt`:** `Content-Type: text/markdown; charset=utf-8`.
- **Fallback SPA:** rewrite `/(.*)` → `/index.html`.

### Padrão Obrigatório do `public/llms.txt` (`llmstxt.org`)
Para pontuar **3/3** na auditoria de Navegação Agêntica do Lighthouse 13+, o arquivo **precisa** conter:
1. Um `# Título` (H1) na primeira linha.
2. Um bloco de resumo `> ...` imediatamente abaixo do H1.
3. Seções `##` com **links no formato Markdown `- [Título](URL): descrição`** (URLs puras sem colchetes/parênteses falham no Lighthouse com *"O arquivo não parece conter links"*).

---

## 9. Acessibilidade (WCAG AA — Meta 100/100)

### Contraste Mínimo (`≥ 4.5:1` para texto normal)
- Quando a cor principal da marca for clara/pastel (ex.: `#B98383`), manter a cor original em **bordas/detalhes decorativos** e criar um token funcional levemente mais escuro na mesma matiz para textos pequenos e botões com texto branco (ex.: `--color-brand-pink-accessible: #8C4F50`, que entrega `4.66:1` no bege, `5.67:1` no off-white e `6.27:1` no branco).
- Evitar opacidades abaixo de `/75` em textos secundários (`text-brand-olive-dark/75` em fundos claros; `text-brand-beige/80` em fundos escuros).

### Semântica, Teclado e ARIA
- `<html lang="pt-BR">` e um único `<h1>` por página; nunca pular níveis (`<h1>` → `<h2>` → `<h3>`); não usar `<h2>` para assinatura/logo no rodapé.
- Skip link (`<a href="#conteudo-principal" className="sr-only focus:not-sr-only ...">`) apontando para `<main id="conteudo-principal">`.
- `alt=""` + `aria-hidden="true"` em imagens e ícones puramente decorativos.
- `aria-label` distinto em cada `<nav>` (ex.: `"Navegação principal"` e `"Navegação do rodapé"`).
- `aria-expanded` e `aria-controls` no botão do menu mobile.
- `focus-visible:ring-2` em botões, links e `<summary>` (nunca usar `focus:outline-none` sem alternativa visível).
- Formulários com `<label htmlFor>`, `aria-invalid`, `aria-describedby` e `role="alert"` nas mensagens de erro.

---

## 10. Validação Pré-Deploy & Checklist Pós-Deploy

### Antes de Subir (Local)
```powershell
# 1. Verificação de tipos TypeScript
.\node_modules\.bin\tsc --noEmit

# 2. Build completo + prerender estático
npm run build
```
Confirmar na pasta `dist/`:
- `dist/index.html` contém `<h1>`, `<details>`, `FAQPage`, `canonical`, `og-image.jpg` e **não** contém `googletagmanager.com/gtag/js` hardcoded.
- `dist/privacidade/index.html` contém `<h1>` e `canonical` `/privacidade`, sem preload não usado do Hero.
- `dist/sitemap.xml`, `dist/robots.txt`, `dist/og-image.jpg` (< 200 KB) e `dist/llms.txt` presentes.

### Depois do Deploy na Vercel
1. **Google Search Console (`Sitemaps`):** enviar `https://www.seudominio.com.br/sitemap.xml` e verificar status **Êxito**.
2. **Google Search Console (`Inspeção de URL`):** inspecionar cada rota com a URL canônica exata (`https://www...`), clicar em **Testar URL publicada** e depois em **Solicitar indexação**.
3. **Rich Results Test** (`https://search.google.com/test/rich-results`): validar JSON-LD sem erros.
4. **PageSpeed Insights** (`https://pagespeed.web.dev`): validar **Mobile** e **Desktop** (Performance, Acessibilidade, SEO, Boas Práticas e Navegação Agêntica).
5. **WhatsApp / Social Preview:** enviar o link em uma conversa e confirmar miniatura `og-image.jpg`, título e descrição.
6. **GA4 Tempo Real / DebugView:** confirmar 1 único `page_view` no load e disparo de `generate_lead` / `social_click` sem bloqueios da CSP no console do navegador.

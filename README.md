# Daniel Attias — Assistência Técnica em Informática

Site institucional e comercial para serviços de informática em Porto Velho (RO), com foco em conversão para WhatsApp.

**Stack:** HTML, CSS e JavaScript puros — sem build, sem dependências e sem backend. Compatível com GitHub Pages, Netlify, Vercel, Cloudflare Pages ou qualquer hospedagem de arquivos estáticos.

---

## 1. Estrutura do projeto

```
.
├── index.html                 # Página inicial (apresentação, serviços, provas, FAQ, CTA)
├── servicos.html              # Catálogo completo com detalhe dos 9 serviços
├── trabalhos.html             # Galeria real, com filtros e lightbox
├── sobre.html                 # Trajetória, formação e forma de trabalhar
├── orcamento.html             # Formulário que monta a mensagem de WhatsApp
├── contato.html               # Canais, horário e área de atendimento
├── painel.html                # Painel de conteúdo (local, protegido por senha)
├── assets/
│   ├── css/site.css           # Design system e responsividade
│   ├── js/config.js           # Integrações (GA4, Search Console, endpoint, senha)
│   ├── js/data.js             # Conteúdo editável (perfil, serviços, pacotes, galeria)
│   ├── js/site.js             # Comportamentos do site
│   ├── js/admin.js            # Lógica do painel
│   ├── img/oficio/            # Fotos reais otimizadas (originais preservados)
│   ├── img/perfil-daniel-2026.webp
│   └── fontes/Poppins/
├── portfolio/                 # Trabalhos de design e interfaces (originais + full + thumbs)
├── provas-do-meu-oficio/      # FOTOS ORIGINAIS enviadas pelo cliente (não alteradas)
├── robots.txt
├── sitemap.xml
└── painel.html
```

---

## 2. Configuração obrigatória (5 minutos)

### 2.1 Dados comerciais — `assets/js/data.js`

Abra o arquivo e revise o bloco `profile`:

| Campo | O que é | Situação |
|---|---|---|
| `whatsapp` | Número internacional, apenas dígitos (`5569999560541`) | Já preenchido |
| `whatsappDisplay` | Número como aparece na tela | Já preenchido |
| `hours` | Horário real de atendimento | **CONFIGURAR** (hoje: "Segunda a sábado · 8h às 18h") |
| `serviceArea` | Área de atendimento | **CONFIGURAR** (hoje: "Porto Velho e região") |
| `notice` | Aviso opcional no topo | Vazio (oculto) |
| `email` | E-mail comercial | Vazio (linha oculta no site) |
| `address` | Endereço/ponto de referência | Vazio |

> Todos os botões de WhatsApp do site são gerados a partir de `whatsapp`. Basta alterar em um lugar.

### 2.2 Preços

Em `data.js`, cada serviço tem `price: null`. Com `null`, o site mostra **"Sob orçamento"**.
Para exibir um valor fixo, use `"price": "R$ 120"` (o texto aparece na página de serviços e na home).
Também é possível editar pelo painel.

### 2.3 Integrações — `assets/js/config.js`

- `gaMeasurementId`: ID do Google Analytics 4 (`G-XXXXXXX`). Vazio não carrega nada.
- `searchConsoleVerification`: meta de verificação do Search Console (opcional).
- `formEndpoint`: endpoint de formulário (Formspree/Getform). Opcional — veja a seção 4.
- `adminPassHash` / `adminDefaultPass`: senha do painel (veja a seção 5).
- `siteUrl`: usado em canonical/Open Graph (hoje `https://attiasdan.github.io/`).

---

## 3. Painel administrativo

Acesse `/painel.html`.

- **Senha padrão:** `attias2026` — troque imediatamente em `assets/js/config.js`.
- Para definir uma senha própria, gere o hash SHA-256 e coloque em `adminPassHash`:

```bash
printf '%s' 'sua-senha-nova' | sha256sum
```

O painel permite:
- definir preço e disponibilidade de cada serviço;
- editar título, descrição e categoria dos trabalhos;
- adicionar/remover fotos da galeria (informando o caminho do arquivo);
- editar WhatsApp, horário, área de atendimento e aviso do topo;
- visualizar as solicitações de orçamento enviadas **naquele navegador**;
- **baixar um novo `data.js`** com todo o conteúdo atualizado.

### Como publicar o que foi editado

1. Clique em **Baixar data.js**.
2. Substitua `assets/js/data.js` pelo arquivo baixado.
3. Faça commit e publique.

### Limitações reais (importante)

O site é estático e **não tem backend**. Portanto:

- as alterações do painel ficam no `localStorage` do navegador até serem exportadas;
- a senha protege contra acesso casual, mas não é autenticação de servidor — qualquer pessoa com o arquivo pode ler o JS;
- o painel **não recebe** solicitações de outros dispositivos. O canal real de recebimento é o **WhatsApp**. O histórico no painel é apenas local, para conferência.

Se quiser um painel multiusuário de verdade (login, banco de dados, upload de fotos), será necessário um backend (por exemplo, Supabase ou Firebase). Essa decisão foi deixada de fora para manter o site gratuito e de baixa manutenção, conforme a infraestrutura atual.

---

## 4. Formulário de orçamento

Fluxo implementado:

1. Validação de nome, WhatsApp alternativo (opcional, com máscara), serviço, descrição e consentimento.
2. Prévia das fotos selecionadas.
3. Montagem automática de uma mensagem organizada.
4. Abertura do WhatsApp com o texto pronto.
5. Orientação para anexar as mesmas fotos na conversa (o WhatsApp não aceita anexos por link).
6. Registro local somente com opção marcada pelo visitante (visível no painel).

### Receber também por e-mail/serviço

Configure `formEndpoint` em `assets/js/config.js` com uma URL de formulário (Formspree, Getform, Basin etc.). Quando preenchido, o site envia um `POST` em JSON, além de abrir o WhatsApp.

Exemplo (Formspree):

```js
formEndpoint: "https://formspree.io/f/SEU_ID"
```

Nunca coloque chaves secretas no front-end.

---

## 5. Fotos e portfólio

- **Originais preservados** em `provas-do-meu-oficio/` — nenhum arquivo foi sobrescrito. A pasta está no `.gitignore` para não publicar ~130 MB de fotos no repositório; as versões otimizadas e efetivamente usadas ficam em `assets/img/oficio/`.
- Versões otimizadas em `assets/img/oficio/` (WebP, `-thumb` para a grade e a versão grande para o lightbox).
- Peças de design e interfaces em `portfolio/`.
- As legendas descrevem apenas o que aparece nas imagens. Não há resultados, clientes, depoimentos ou certificações inventados.

### Adicionar um novo serviço (ou produto)

O catálogo é escrito em HTML para carregar rápido e ser bem indexado. Para incluir um serviço novo:

1. Em `data.js`, adicione um item em `services` (id, nome, resumo, `price: null`, `available: true`).
2. Em `servicos.html`, copie um bloco `<article class="service-detail">` inteiro, altere o `id`, o número, o `<h2>`, as listas e os atributos `data-service`, `data-service-price` e `data-service-link`.
3. Em `index.html`, duplique um `.service-card` (se quiser destacá-lo na home) e ajuste o texto e os atributos.
4. Atualize o `sitemap.xml` apenas se criar uma página nova.

O select do formulário de orçamento e os botões de WhatsApp por serviço passam a reconhecer o novo item automaticamente, pois são gerados a partir de `data.js`.

### Adicionar uma foto nova

1. Otimize a imagem em WebP (recomendado: até 1600 px no maior lado, ~80% de qualidade).
2. Salve em `assets/img/oficio/nome.webp` e a miniatura em `assets/img/oficio/nome-thumb.webp`.
3. Cadastre no painel (aba **Trabalhos**) e baixe o `data.js`, **ou** edite `data.js` diretamente.
4. Preencha `alt` com uma descrição objetiva (acessibilidade e SEO).

---

## 6. SEO implementado

- Títulos e descrições únicos por página, com foco em "assistência técnica em Porto Velho".
- URLs amigáveis e canônicas.
- Open Graph e Twitter Card.
- Dados estruturados: `ProfessionalService`, `Person`, `FAQPage`, `ItemList` de serviços e `ContactPage`.
- `sitemap.xml`, `robots.txt` e `noindex` no painel.
- Hierarquia semântica (H1 único, H2/H3), textos alternativos, links internos.
- Conteúdo real de FAQ, sem promessas enganosas.

### Google Search Console

1. Verifique a propriedade.
2. Envie `https://attiasdan.github.io/sitemap.xml`.
3. Solicite indexação das páginas.

### Google Analytics 4

1. Crie a propriedade e copie o ID `G-...`.
2. Preencha `gaMeasurementId` em `config.js`.

Eventos já disparados (via `dataLayer` e `gtag`, quando ativo):

| Evento | Quando ocorre |
|---|---|
| `whatsapp_click` | Clique em qualquer link do WhatsApp |
| `quote_request` | Envio do formulário de orçamento |
| `view_work` | Abertura de uma foto na galeria |

Para acompanhar conversões, marque `quote_request` e `whatsapp_click` como conversões no GA4.

---

## 7. Publicação

### GitHub Pages

```bash
git add .
git commit -m "Novo site de serviços de informática"
git push
```

No GitHub: **Settings → Pages → Deploy from a branch → main / (root)**.
O arquivo `.nojekyll` já está presente.

### Outras hospedagens

Envie a raiz do projeto como site estático. Não há etapa de build.

---

## 8. Checklist de manutenção

- [ ] Revisar `hours`, `serviceArea` e `notice` antes de publicar.
- [ ] Trocar a senha padrão do painel.
- [ ] Configurar GA4 e Search Console.
- [ ] Adicionar novas fotos de trabalhos reais periodicamente (a galeria é a principal prova de competência).
- [ ] Atualizar preços quando forem definidos.
- [ ] Revisar o `sitemap.xml` ao criar novas páginas.
- [ ] Testar o formulário no celular após qualquer alteração.

---

## 9. Acessibilidade e desempenho

- Navegação por teclado, link "pular para o conteúdo", foco visível.
- `aria-*` em menus, abas, diálogo da galeria e formulário.
- Respeito a `prefers-reduced-motion`.
- Imagens com `width`/`height`, `loading="lazy"` e `decoding="async"`.
- Fontes locais com `font-display: swap`.
- CSS e JS próprios, sem bibliotecas externas.

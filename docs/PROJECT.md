# Produto e arquitetura

## Escopo
Site institucional de uma página, PT-BR, com objetivo de venda e replicação para advogados. Segundo modelo independente: Dr. Bruno Ribeiro. Conteúdo de exemplo conciso e especializado em uma única área: Direito Empresarial. Cards descrevem serviços dentro desse campo — consultoria empresarial, contratos empresariais, direito societário e prevenção de conflitos — e não quatro especialidades independentes. Não presumir especialização ou experiência real. Priorizar exposição de conteúdo, não plataforma de atendimento.

## Estrutura
```text
public/
  favicon.svg
  images/
    icons.svg
    bruno-hero.webp           # futuro retrato original, pendente
src/
  app/
    data/
      lawyer.json             # identidade, seções, itens, contatos, mídias, SEO
      lawyer.ts               # tipos e filtro de módulos
    app.ts                    # composição standalone
    app.html
    app.scss
    app.spec.ts
    app.config.ts
  index.html
  main.ts
  styles.scss                 # tokens e estilos
docs/
  PROJECT.md
  DESIGN.md
  CONTEXT.md
  RELEASE.md
  reference/PORTRAIT.md
AGENTS.md
package.json
package-lock.json
angular.json
tsconfig*.json
```
Componentes adicionais só se simplificarem a leitura/reuso (por exemplo, card e navbar). Não introduzir serviços/facades/repositórios para conteúdo estático. Cloudflare Workers Static Assets via wrangler.jsonc, sem backend e sem domínio próprio.

## Módulos
O array sections em lawyer.json controla ordem, menu e conteúdo. Cada módulo tem id único em slug, label, title, intro, kind (cards/about/contact), enabled, items, paragraphs opcional. Cards: title, description, icon (ID em icons.svg), detail opcional, enabled opcional. visibleSections descarta módulos desativados, inválidos, repetidos e cards vazios. Adicionar um módulo cards não exige HTML novo. Exemplo:

```json
{
  "id": "publicacoes",
  "label": "Publicações",
  "title": "Publicações",
  "intro": "",
  "kind": "cards",
  "enabled": true,
  "items": [
    { "title": "Título", "description": "Resumo", "icon": "book", "detail": "Texto complementar" }
  ]
}
```
Trajetória está ativa imediatamente após Sobre, com quatro cards de formação acadêmica, aperfeiçoamento profissional, experiência e carreira. Usa exatamente a mesma estrutura, estilos e detalhes expansíveis da Atuação. Ordem ativa: atuação empresarial, sobre, trajetória e contato. Conteúdo da trajetória é fictício e genérico, sem instituições, datas ou credenciais específicas. Não inventar títulos de instituições/registro ou contatos; placeholders nulos. portfolioWhatsapp separado dos contatos do profissional, só ativar com autorização e mensagem sobre o modelo. Em réplica real: alterar JSON, tokens, mídia e metadados estáticos; conferir resíduos de cliente, validade de links e normas de publicidade.

## Aceite
- Design distinto da Helena, limpo, neutro, com boa legibilidade e cards bem separados do fundo.
- Menu responsivo e dados modulares, interação por teclado/toque, sem overflow.
- Retrato autorizado/gerado independente, sem recorte de mockup ou foto de pessoa real não autorizada.
- npm ci + npm run validate aprovados; revisão visual local e aprovação do proprietário.
- Nada publicado sem autorização.

### Contato e especialização (R02)
hero.specialization é opcional e exibido abaixo dos CTAs. O proprietário autorizou reutilizar seu WhatsApp profissional no campo portfolioWhatsapp para interessados no modelo; mensagem sobre o portfólio preservada; identificação fictícia transferida para o texto de contato antes da publicação. Número não é mostrado por extenso. Contatos do personagem continuam nulos.

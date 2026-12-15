# Validação e publicação

Sem hospedagem configurada. Ambiente alvo Node 24.18.1/npm 11.16.0. Angular 22.3.3, CLI 22.3.1, TS 6.0.3, Vitest 5.1.2. Usar lockfile preservado.

```bash
npm ci
npm run validate
npm start
```
validate executa testes sem watch e build. Verificar saída dist/dr-bruno-ribeiro/browser; não ignorar falhas. Revisar no navegador módulos, foco, detalhes dos cards, imagem, menu, resoluções e links. Manter noindex/nofollow, indicação visível de modelo e sem contatos fictícios ativos. Para cliente real, revisão de dados e regras de publicidade OAB vigentes antes de publicação, sem alegar aprovação jurídica.

Após aceite explícito, avaliar Cloudflare Workers Static Assets, um Worker por site. Configurar wrangler e comandos reais somente após confirmar plano, versão e build. Não copiar configuração/domínio da Helena ou do portfólio pessoal. Develop para preview, PR para main; checks obrigatórios e rollback por commit/deploy anterior. Não criar serviços pagos, domínio ou CI redundante sem orientação. Sem segredos versionados.

# Dr. Bruno Ribeiro — portfólio jurídico

Segundo modelo comercial de portfólio jurídico da coleção chmoreira12, com foco exclusivo em Direito Empresarial. Identidade própria: grafite, cinza mineral, off-white e aço azulado. Bruno é um personagem fictício criado para demonstrar o produto, não uma pessoa identificada ou um prestador de serviços.

## Comece aqui
- [AGENTS.md](AGENTS.md) — regras de continuidade e implementação.
- [PROJECT.md](docs/PROJECT.md) — arquitetura, módulos e personalização.
- [DESIGN.md](docs/DESIGN.md) — direção visual, interações e responsividade.
- [CONTEXT.md](docs/CONTEXT.md) — checkpoints, evidências e próximo passo.
- [RELEASE.md](docs/RELEASE.md) — validação e publicação.
- [PORTRAIT.md](docs/reference/PORTRAIT.md) — briefing do retrato original a gerar.

## Estado
R00/R01 concluídos: documentação e base Angular com tela funcional provisória, dados modulares, tokens, ícones e cinco testes aprovados no ambiente local em R01 (nove testes previstos após R02). R02: layout completo implementado com navbar, hero, cards iluminados, Sobre, trajetória e contato; aceite visual e validação desta revisão pendentes. Retrato original aprovado, WebP verificado e integrado ao hero; validação visual conjunta pendente. Nenhuma imagem de Helena reutilizada. WhatsApp profissional do proprietário autorizado, separado dos contatos fictícios. R04: publicação autorizada exclusivamente como demonstração sem domínio próprio. Wrangler preparado; conexão Cloudflare, validação e deploy ainda pendentes. Consulte docs/RELEASE.md.

## Execução local
Node 24.18.1, npm 11.16.0, Angular 22.3.3, CLI 22.3.1, TypeScript 6.0.3. Mesmas resoluções do lockfile da base Helena; não requer instalar dependências adicionais.

```bash
git clone https://github.com/chmoreira12/dr-bruno-ribeiro.git
cd dr-bruno-ribeiro
npm ci
npm run validate
npm start
```
Acesse http://localhost:4200. Build esperado em dist/dr-bruno-ribeiro/browser. Validação local de R01: cinco testes aprovados, build concluído e servidor iniciado em 15/12/2026.

## Retomar em outra conversa
"Atualize o contexto do projeto https://github.com/chmoreira12/dr-bruno-ribeiro. Leia AGENTS.md, README e todos os documentos em docs/, confira o HEAD, o estado do retrato e os checkpoints. Continue da primeira pendência, mantendo o design grafite/aço e a arquitetura modular, sem alterar o projeto Helena."

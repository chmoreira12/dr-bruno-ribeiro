# Instruções para agentes — Bruno Ribeiro

Trabalhar exclusivamente em chmoreira12/dr-bruno-ribeiro. O modelo Helena foi aprovado pelo proprietário e serve como referência técnica somente leitura. Não alterar outros repositórios.

1. Antes de escrever: ler README, docs/PROJECT.md, docs/DESIGN.md, docs/CONTEXT.md, docs/RELEASE.md e docs/reference/PORTRAIT.md. Conferir branch/HEAD, histórico, arquivos, checks e alterações do proprietário. O contexto versionado prevalece sobre lembranças.
2. Durante a construção sem hospedagem, commits coerentes em main são autorizados. Após CI/deploy, develop → PR → main. Nunca force-push ou sobrescrever mudanças não relacionadas.
3. Angular standalone, TS estrito, SCSS, JSON tipado. Sem backend, autenticação, banco, CMS, roteamento complexo ou novas bibliotecas por padrão. Reutilizar lockfile real somente com dependências idênticas; não inventar resolução.
4. Navbar, módulos, rodapé e CTAs derivam das seções ativas do JSON. Evitar links órfãos. Dados opcionais são omitidos. Cards com detalhes nativos ou controles acessíveis por teclado e toque. Evitar animações excessivas e brilho neon; respeitar prefers-reduced-motion.
5. Design Bruno independente do Helena: grafite, aço, cinza mineral, off-white; tipografia contemporânea sem serifa; contraste visível entre cards e fundo; foto natural, sem emenda no degradê. Não usar a página inteira como imagem.
6. Bruno é personagem fictício. Sem OAB inventada, credenciais falsas, resultados, depoimentos ou contatos de terceiros. Não copiar WhatsApp do outro site sem autorização específica. Antes de disponibilizar publicamente, identificação clara de modelo e noindex; dados reais e publicidade revisados pelo responsável conforme normas OAB vigentes.
7. Validar npm ci, npm run validate, visual desktop/mobile e contatos. Não afirmar teste/build/aceite sem evidência. Se falhar, corrigir causa; nunca desligar testes para passar.
8. Atualizar docs/CONTEXT.md a cada checkpoint com SHA, alterações, validações reais, limitações e próxima ação. Sem deploy, domínio, gastos ou mudança de visibilidade sem autorização.

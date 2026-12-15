# Contexto e continuidade

Data: 15/12/2026. Repositório chmoreira12/dr-bruno-ribeiro. Branch main. Repositório distinto da Helena. Estado inicial verificado: README apenas, commit 894507997954034b6cb1e3871f02147d4443e5e5, visibilidade pública e permissão push. Não alterar visibilidade sem autorização.

## Checkpoints
| Etapa | Entrega | Estado |
| --- | --- | --- |
| R00 | Arquitetura, documentação e direção visual | Implementado |
| R01 | Bootstrap Angular, lockfile, JSON modular e tela provisória | Concluído — 5 testes e build aprovados em ambiente local |
| R02 | Retrato original, hero definitivo, navbar e layout interativo | Implementado; retrato integrado, validação conjunta pendente |
| R03 | QA visual, responsividade, testes e build | Pendente |
| R04 | Cloudflare e CI/CD, publicação autorizada | Autorizado; configuração versionada, conexão e deploy pendentes |
| R05 | Replicação comercial | Pendente |

## Evidências e decisões
- Pedido do proprietário: novo portfólio de advogado Bruno Ribeiro, moderno, clean, neutro, profissional, objetivo, cards animados e luzes. Primeira etapa no repositório com documentação suficiente para retomar em outro chat. Aprovou visual da Helena antes de pedir este segundo modelo; não copiar identidade visual.
- Reutilização técnica: arquivos de configuração, lockfile real, schema modular e ícones genéricos de chmoreira12/dr-helena-monteiro, commit 66476dc90a8d0201bdb98b284b6065608a6974e0. Apenas nomes raiz do lockfile alterados e package.json renomeado; dependências e resoluções preservadas. Não copiar conteúdo, retrato ou número pessoal. Novo JSON com identidade BR, áreas iniciais e contatos nulos; conteúdo fictício, trajetória desativada.
- Base inicial inclui cinco testes previstos, tokens neutros e uma tela provisória funcional com módulos e cards com elevação; não confundir com design final. Nenhum npm ci, teste, build ou renderização independente executado nesta sessão.
- Retrato não gerado por indisponibilidade da geração de imagens; briefing em docs/reference/PORTRAIT.md. Sem imagem de terceiros ou caminho quebrado. Nenhum mockup final aprovado.
- Próximo: gerar retrato original assim que ferramenta estiver disponível, aprovar e integrar em public/images/bruno-hero.webp. Validar base local com npm ci/npm run validate; implementar R02 com hero sem emenda, navbar, cards iluminados e layout próprio conforme DESIGN.md. Manter o repo Helena intacto.
- Sem CI, domínio ou deploy. Verificar conteúdo e identificação de modelo antes de publicar.

## Registro de continuidade
A cada checkpoint registrar data, commit de implementação real, testes efetivamente executados, feedback, limitações e próximo passo. Não inventar resultados. Consultar git log para o SHA do commit inicial que contém este arquivo (não autorreferenciar SHA ainda inexistente).

## R01 — validação local confirmada em 15/12/2026
- Proprietário clonou a main, executou npm ci (292 pacotes instalados, 0 vulnerabilidades reportadas), npm run validate e npm start. Vitest: 5/5 testes aprovados; build de produção concluído em 1,884 s, bundle inicial 113,39 kB (34,66 kB estimados de transferência). ng serve iniciou em http://localhost:4200/. Avisos de depreciação e allow-scripts não impediram a validação; não foi necessário aprovar scripts indiscriminadamente. Evidência: log compartilhado pelo proprietário. R01 concluído. Próximo R02: retrato e layout definitivo.

## R02 — definição de nicho
- Proprietário solicitou uma área específica, em vez de várias especialidades. Escolhido Direito Empresarial pela aderência à identidade corporativa neutra e pela diferenciação do modelo Helena. Atualizados hero, subtítulo, Sobre, SEO e quatro cards de serviços empresariais: consultoria, contratos, societário e prevenção de conflitos. Mantida arquitetura modular, sem alterar dependências. Retrato e layout definitivo ainda pendentes; os cinco testes aprovados anteriormente se referem à base R01, não à revisão de conteúdo.

## R02 — trajetória profissional
- Proprietário solicitou mais uma seção abaixo do Sobre, com cards exatamente iguais aos de Atuação. Reativado módulo trajetoria no JSON, com título Formação e experiência e quatro itens fictícios genéricos (formação acadêmica, aperfeiçoamento profissional, experiência profissional, carreira e desenvolvimento). Mesmo kind cards e template/CSS existente, sem duplicação; todos com detalhes expansíveis. Menu atualizado automaticamente. Adicionado sexto teste para verificar ordem, quantidade, estrutura comum e navegação. Validação local desta revisão pendente. Retrato e layout definitivo continuam pendentes; Helena intacta.

## R02 — evolução visual e editorial
- Proprietário considerou tela simples; substituída fundação por composição completa: navbar sticky e menu mobile, hero com luz aço/grafite e monograma geométrico provisório até retrato, CTA de navegação, duas grades idênticas de cards com elevação e luz radial seguindo ponteiro, Sobre em painel editorial escuro, Contato e rodapé. Foto real futura já suportada por JSON e fallback de erro; não inventar asset. Conteúdo de trajetória e Sobre ampliado sem instituições, registros ou resultados inventados. Contato não configurado mantém status informativo, sem link falso. Indicação de ficção preservada.
- Arquitetura modular e dependências intactas. Oito testes previstos (incluindo navegação mobile e destinos). Nenhum teste/build ou revisão visual desta revisão executado; R01 aprovado anteriormente. Próximo: git pull, npm run validate, revisar navegador e integrar retrato original. Sem publicação.

## R02 — retrato aprovado e preparação do hero
- Proprietário aprovou entusiasticamente a interface R02 e o retrato original gerado posteriormente. Escolheu foto grande à direita com degradê lateral e inferior, mantendo o monograma BR na marca e como fallback. Preparado WebP 1122×1402, 148290 bytes, blob esperado 2d3dbf36e7770cd91a8cfa37636fd5fbc9d44d5a. CSS refinado para enquadramento, máscara transparente no início e empilhamento em tablet estreito. Layout de cards e demais módulos preservados. Imagem ainda não existe no GitHub; images.hero permanece null até upload confirmado. Próximo: conferir upload, ativar foto e atualizar teste de fallback; revisar desktop/mobile e executar npm run validate. Sem deploy.

## R02 — integração do retrato
- Upload do proprietário confirmado no commit `44af1424057da0293ab7cb02d518716b9c183b8e`: public/images/bruno-hero.webp, 148290 bytes, blob `2d3dbf36e7770cd91a8cfa37636fd5fbc9d44d5a` igual ao esperado. Nome correto, sem duplicatas. Ativado caminho images/bruno-hero.webp e dimensões 1122×1402 no JSON. CSS com máscara lateral e fade inferior já preparado na revisão anterior. Monograma BR permanece no cabeçalho e como fallback em caso de erro. Atualizado teste de imagem e acrescentado teste de fallback (nove testes previstos). Nenhuma dependência ou mudança nas demais seções. Próximo: git pull, npm run validate e inspeção visual desktop/mobile. Não executamos testes/build nem confirmamos enquadramento visual desta revisão. Sem deploy.

## R02 — especialização e contato
- Pedido do proprietário: substituir aviso na apresentação pela especialização e ativar seu WhatsApp no painel Contato. Campo opcional hero.specialization com 'Atuação em Direito Empresarial e Societário', sem alegar pós-graduação ou credencial específica. portfolioWhatsapp preenchido com o mesmo contato profissional autorizado no modelo Helena, separado dos contatos fictícios do advogado. Botão Fale comigo com ícone WhatsApp, número somente no link e mensagem sobre o modelo; aviso de ficção preservado no rodapé e noindex mantido. Testes adaptados, execução pendente. Sem alterações nas demais seções, dependências ou publicação.

- Ajuste solicitado para apresentação local: retirado aviso longo de modelo fictício do rodapé, mantendo título de portfólio profissional. Modo demo, noindex e mensagem WhatsApp sobre o modelo preservados. Antes de publicação pública, revisar identificação clara do caráter fictício para não confundir visitantes com atendimento jurídico real. Teste atualizado; execução pendente.

## R04 — autorização de publicação sem domínio próprio
- Proprietário autorizou publicação somente como modelo, sem domínio particular. Escolha: Cloudflare Workers Static Assets, Worker dr-bruno-ribeiro, workers.dev, plano Free, sem backend/DNS. Base anterior 5f471e1d429dd15e7d2916cb4f29a4f43cf21f12 sem checks registrados. Adicionados wrangler.jsonc e public/_headers (X-Robots-Tag noindex, nofollow), mantido meta robots. Texto do contato identifica modelo fictício para publicação pública; hero e rodapé preservados conforme preferência. Não alteradas dependências. docs/RELEASE.md contém passos de validação e conexão. Sem acesso direto à conta Cloudflare nesta sessão; nenhum deploy ou build/teste desta revisão confirmado. Próximo: proprietário validar localmente, conectar GitHub no painel Cloudflare, conferir URL e funcionamento, registrar evidência. Sem criar domínio, plano pago ou pipeline redundante.

# Direção visual proposta — Bruno Ribeiro

Proposta definida em 15/12/2026 a partir do pedido de site moderno, limpo, profissional, neutro, objetivo e interativo. Aceite visual pendente. Evitar estética barroca, dourado intenso e excesso de texto da primeira versão Helena. Evitar também aparência de SaaS genérico ou gamer.

| Token | Hex | Uso |
| --- | --- | --- |
| --graphite | #171B1E | Hero, navbar e rodapé |
| --charcoal | #252B2F | Painéis escuros e gradientes |
| --canvas | #E5E5E2 | Fundo cinza mineral, não branco |
| --surface | #F7F7F4 | Cards claros destacados |
| --ink | #21272B | Títulos e texto |
| --muted | #505960 | Texto secundário |
| --border | #B9BFC1 | Contorno dos cards |
| --accent | #A4B7BF | Luz fria discreta em fundo escuro |
| --accent-dark | #415C69 | Ícones e ações em fundo claro |
| --light | #F5F6F5 | Texto em fundo escuro |

Tipografia sans-serif editorial, system-ui inicialmente, títulos de peso 500–650, amplo respiro, sem fontes externas obrigatórias. Monograma BR geométrico. Max-width 1200px, espaçamento fluido, bordas 12–18px.

## Composição final planejada
1. Navbar escura compacta, monograma e nome à esquerda, links dos módulos ativos à direita, menu mobile acessível. Sublinhado fino animado.
2. Hero de 560–700px em grafite com título grande e frase curta à esquerda; retrato executivo realista à direita ocupando 58–65% da largura. Máscara CSS com opacidade zero no início e gradiente amplo até 100% para sumir a borda esquerda; fundo uniforme atrás da máscara. Luz suave aço/prata no cenário, nunca neon. Uma CTA contato (somente se destino autorizado) e uma para atuação empresarial. Mobile empilha foto e texto com fade inferior, rosto preservado.
3. Atuação em Direito Empresarial: grid fluido de quatro cards de serviços dentro da mesma área em fundo mineral, superfície clara com borda e sombra perceptíveis mesmo sem hover. Ícones lineares, título e frase de uma linha; details/summary para aprofundar. Elevação ~6–8px, luz radial localizada seguindo ponteiro somente em dispositivos compatíveis (CSS/variáveis; sem dependência), fallback estático no teclado/toque. Contraste legível.
4. Sobre: painel grafite ou bloco editorial de duas colunas, 1–2 parágrafos objetivos, um acento vertical de aço. Logo abaixo do Sobre, Trajetória ativa com quatro cards visualmente idênticos aos de Atuação (mesmo grid, ícones, borda, sombra, hover, iluminação futura e detalhes expansíveis). Manter a configuração opcional pelo JSON.
5. Contato: painel compacto, CTA claro, links somente autorizados. Footer BR, menu, indicação concisa do caráter de modelo enquanto fictício.
6. Espaçamento suficiente entre blocos; animações de entrada discretas e opcionais, nunca ocultar conteúdo essencial se JS/observador falhar. Não aplicar parallax pesado, looping de luz ou efeito 3D agressivo. Transições 180–260ms, reduced motion.

## Responsividade e QA
Testar 360, 390, 768, 1024, 1440px. Cards 4/2/1 colunas conforme largura, sem depender de hover para acessar informação. Foco visível, semântica, contraste AA como alvo, navegação teclado, toque. Foto WebP otimizada com dimensões/alt. A primeira tela de fundação não é aceite do layout final.

## R02 — implementação visual
Interface completa implementada: hero grafite, monograma BR geométrico provisório com luz suave enquanto retrato não existe, máscara preparada para foto real; navbar sticky, dois grids iguais de 4/2/1 cards, luz radial localizada via pointermove e variáveis CSS, elevação de 8px, ícones, numeração editorial, detalhes nativos; Sobre e Contato em painéis escuros. Fundo mineral #e0e3e3 e superfície #f7f8f7, bordas #b4bec2 para contraste. Transições e iluminação decorativa desativadas em reduced motion. Conteúdo nunca depende de hover. Aceite visual/testes pendentes.

## Retrato definitivo — escolha aprovada
Retrato grande à direita (até 65%/840px), sem moldura. O degradê usa máscara alpha sobre grafite uniforme, totalmente transparente no início; fade inferior. Em largura até 760px, foto acima do texto. Monograma BR mantém função de marca e fallback. Enquadramento ajustado para preservar cabeça e rosto; validação visual com foto ainda pendente.

# Retrato — briefing e estado

Estado: RETRATO GERADO E APROVADO PELO PROPRIETÁRIO. Upload confirmado e retrato integrado ao hero. Retrato editorial de homem de meia-idade, terno grafite, sentado em escritório jurídico contemporâneo. O proprietário escolheu integração em tamanho grande no hero, com degradê, em vez do quadrado BR. Não usar a foto de Helena, de Carlos, de pessoa real encontrada na web ou de advogado existente com o mesmo nome. Bruno é personagem fictício.

## Briefing pronto para gerar
Fotografia editorial hiper-realista de um advogado brasileiro fictício, aproximadamente 38–42 anos, cabelo castanho escuro curto bem arrumado, barba curta natural, expressão confiante e acessível, sem sorriso exagerado, terno grafite de bom corte, camisa branca, gravata cinza-escura discreta. Em escritório jurídico contemporâneo sofisticado, fundo de pedra cinza e madeira escura desfocado, iluminação lateral natural suave, luz de recorte fria muito sutil, paleta neutra grafite e cinza aço. Enquadramento meio-corpo, pessoa ligeiramente à direita, cabeça e ombros totalmente visíveis, espaço negativo escuro à esquerda para integração com hero; perspectiva de lente fotográfica 85mm, pele e tecido naturais, sem plastificação. Fotografia independente sem palavras, logotipo, selo, moldura ou UI. Preferir retrato vertical 4:5 de alta resolução, aproximadamente 1200×1500 ou maior. Não imitar pessoa identificável.

## Integração
1. Gerar e mostrar ao proprietário para escolha; não declarar aceite sem confirmação.
2. Converter para WebP com qualidade suficiente, aproximadamente 100–200 KB como meta, manter original autorizado se necessário. Conferir dimensões e hash.
3. Adicionar public/images/bruno-hero.webp, verificar blob Git e atualizar images.hero, heroWidth, heroHeight e alt em JSON. Não ativar caminho antes do arquivo existir. Se transferência binária indisponível, entregar arquivo para upload manual.
4. Ajustar object-position e máscara; conferir rosto e ausência de linha à esquerda em desktop/mobile. Registrar decisão e evidências em CONTEXT.md.

## Arquivo preparado
- Nome: `bruno-hero.webp` — 1122 × 1402 px, 148290 bytes.
- SHA-256: `3a386830f81a10cfdd55e137f8a553b2525a230d2403c13b1654c793c5eeed89`.
- Blob Git esperado: `2d3dbf36e7770cd91a8cfa37636fd5fbc9d44d5a`.
- Upload manual confirmado em `public/images/bruno-hero.webp`, commit `44af1424057da0293ab7cb02d518716b9c183b8e`. Blob e tamanho correspondem ao esperado. JSON atualizado com caminho e dimensões; teste de fallback preparado. Validação visual integrada pendente.

# Validação e publicação

Publicação autorizada pelo proprietário em 15/12/2026, apenas como modelo demonstrativo, sem domínio particular e sem contratação de plano pago. Cloudflare Workers Static Assets, Worker independente `dr-bruno-ribeiro`, endereço padrão workers.dev. Configuração versionada em wrangler.jsonc. Sem backend, bindings ou DNS.

## Pré-publicação
Node 24.18.1/npm 11.16.0, conforme .node-version e packageManager. Lockfile preservado.

```bash
git pull --ff-only origin main
npm ci
npm run validate
```

Validar testes e build, conferir dist/dr-bruno-ribeiro/browser/index.html e imagem, visual desktop/mobile. Noindex/nofollow no HTML e em public/_headers; identificação do perfil fictício no texto do contato, rodapé limpo preservado. WhatsApp é do responsável pelo modelo, não do personagem.

## Cloudflare Workers Builds
1. Em https://dash.cloudflare.com/ abra Workers & Pages > Create application > Continue with GitHub. Autorize apenas acesso necessário ao repositório chmoreira12/dr-bruno-ribeiro.
2. Worker name: dr-bruno-ribeiro. Production branch: main. Root: /. Build command: npm run validate. Deploy command: npx wrangler deploy. Não selecionar domínio personalizado. Manter Free e sem serviços pagos. A instalação de dependências é realizada pelo Workers Builds. Versões Node/npm já fixadas no repo.
3. Save and Deploy; se houver falhas, resolver antes de publicar. Conferir URL exata emitida pelo painel, não presumir subdomínio da conta.
4. Verificar resposta HTTP, imagem, CSS, navegação, botões, responsividade, identificação demonstrativa, cabeçalho noindex. Registrar URL, commit e evidências no CONTEXT.md. Após conexão, pushes em main disparam deploy; usar develop/PR para novas alterações com revisão e checks. Não criar pipeline duplicado.

Alternativa manual (se não for usar integração Git): após validate bem-sucedido, executar npx wrangler login e npx wrangler deploy. Confirmar conta e Worker antes de publicar. Não compartilhar tokens no chat.

## Estado
Configuração criada no repositório; conta Cloudflare ainda precisa ser conectada pelo proprietário. Nenhum deploy, URL final, teste ou build pós-R01 confirmado. Referências oficiais:
- https://developers.cloudflare.com/workers/static-assets/
- https://developers.cloudflare.com/workers/ci-cd/builds/
- https://developers.cloudflare.com/workers/ci-cd/builds/configuration/
- https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/

Para cliente real, substituir dados fictícios e revisar publicidade profissional. Para rollback, utilizar deployment anterior no Cloudflare; manter histórico Git.

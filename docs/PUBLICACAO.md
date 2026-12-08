# Publicação — PAMPADASH

Estado em 08/12/2026: versão 1.0.0 publicada e encerrada. O responsável aprovou documentos, contato público, identidade dos sete destinos, nome e visibilidade do repositório, hospedagem, versão estável, tag, release e deploy, condicionados à CI aprovada e ao custo zero. GitHub Pages, repositório público `pampadash/pampadash-ecossistema`, URL pública `https://pampadash.github.io/pampadash-ecossistema/`. Contato aprovado: `yanveloso1611@gmail.com`. Vigência: data efetiva da publicação. O portal é gratuito, não facilita transações comerciais no próprio site, e deve respeitar os termos e limites da plataforma. Não incluir dados reais ou credenciais no repositório.

## Homologação antes de liberar

- [x] RC: `npm run validate` no Windows (22/22, build e SEO).
- [x] RC: `npm run check:links` (7/7 HTTP 200) e identidade visual dos destinos confirmada pelo responsável.
- [x] Hero e minutas jurídicas aprovadas pelo responsável. Textos não substituem revisão profissional.
- [x] Repositório, origem pretendida, contato, hospedagem gratuita e autorização final confirmados.
- [x] Validar código estável no Windows e revisar arquivos a versionar.
- [x] Criar repositório público e sincronizar main; CI remota bem-sucedida no exato commit estável.
- [x] Criar tag anotada v1.0.0, release e publicar via workflow manual.
- [x] Aceite final da publicação pelo responsável (08/12/2026). Os testes automatizados e o workflow foram confirmados; a inspeção independente da URL pública não foi possível nesta sessão. Não há registro individual de cada teste funcional em produção.

## Encerramento — 08/12/2026

Commit estável `b9558e84a7bd2914e864c1bf09e9ea1bd224ab49`, tag anotada `v1.0.0` e release publicada pelo responsável. [CI técnica #1](https://github.com/pampadash/pampadash-ecossistema/actions/runs/48135552673) aprovada. [Publicação #1](https://github.com/pampadash/pampadash-ecossistema/actions/runs/48138450624) aprovada após ajuste da regra de tags do ambiente github-pages; build e deploy confirmados. Responsável confirmou conclusão e aprovação. Projeto encerrado nesta versão, aberto a manutenção futura mediante nova decisão. Nenhuma mudança no código publicado ou na tag.

## GitHub Pages

Criar repositório público após autorização, sem README inicial para receber o código local. Adicionar e revisar arquivos, sem `dist/`, `release-config.json` ou dados pessoais não aprovados. A CI `ci.yml` valida cada push na main e PR. Para usar a publicação, configurar Settings → Pages → Source → GitHub Actions. O fluxo `pages.yml` é exclusivamente manual. Após CI e autorização, criar tag anotada `v1.0.0` apontando para o commit estável e publicar a release. Executar o workflow na tag, preenchendo URL HTTPS, contato público aprovado, data e confirmação. O workflow exige uma execução bem-sucedida de ci.yml na main para o mesmo SHA da tag. Em Settings → Environments → github-pages, permita a tag v1.0.0 se a regra de implantação bloquear tags. Não habilite serviços pagos. O ambiente pode exigir aprovação adicional. Nenhuma ação de deploy ocorre por push ou PR.

Localmente, copie `release-config.example.json` para `release-config.json` e só após todas as aprovações preencha os valores reais e booleanos `true`. `npm run build:release` e `npm run check:release` geram e verificam a distribuição estável. `npm run validate` sempre recria a prévia, não reutilize sua pasta dist como produção. A configuração local é ignorada pelo Git; o workflow constrói a própria configuração com os valores públicos autorizados. Não use tokens ou senhas como inputs.

GitHub Pages não aplica `_headers`. O HTML tem CSP por meta na home e política de referenciador; cabeçalhos HTTP como frame-ancestors/X-Frame-Options não são configuráveis por esse arquivo. O `robots.txt` de um site de projeto fica sob o caminho do repositório, não na raiz da origem; `noindex` em cada página de prévia é a proteção relevante, não é controle de acesso. Sitemap da produção inclui somente a home; páginas jurídicas mantêm noindex. 404 usa links absolutos no build de produção. Não publique a prévia, nem use bloqueio de indexação como proteção de dados.

## Fontes públicas consultadas em 08/12/2026

- GitHub Pages — configuração de publicação: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- GitHub Pages — workflows: https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages
- GitHub Pages — limites: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
- GitHub — privacidade: https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement
- ANPD — orientação sobre cookies: https://www.gov.br/anpd/pt-br/assuntos/noticias-periodo-eleitoral/anpd-lanca-guia-orientativo-201ccookies-e-protecao-de-dados-pessoais201d

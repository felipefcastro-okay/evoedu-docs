# Desafios recorrentes

## Conteúdo herdado do GitBook

- Os guias originais usam blocos `{% hint %}` e figuras HTML específicas do GitBook, que não devem ser publicados diretamente no Starlight.
- Execute `npm run import:docs -- /caminho/para/evo-learn/docs` para converter os blocos, copiar imagens e gerar o frontmatter usado pela navegação.
- Após cada importação, rode `npm run build` e confira se não restaram marcadores `{%` ou referências a `.gitbook/assets`.

## Publicação no Coolify

- Este site não usa banco de dados: o conteúdo é compilado a partir dos arquivos Markdown.
- O serviço usa a porta 80 e expõe `/health`. O domínio público esperado é `https://docs.evoedu.cc`.
- A fonte do deploy é a GitHub App do Coolify acompanhando `main`; não adicionar um workflow redundante apenas para acionar o deploy.

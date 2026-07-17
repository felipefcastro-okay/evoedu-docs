# EVO Edu Docs

Central de ajuda em português do EVO Edu, construída com Astro Starlight.

## Desenvolvimento

```sh
npm install
npm run dev
```

## Atualizar os guias do produto

Os guias originais ficam no repositório `evo-learn`, dentro de `docs/`. Para sincronizá-los:

```sh
npm run import:docs -- /caminho/para/evo-learn/docs
npm run build
```

O importador converte blocos GitBook, imagens e metadados para o formato do Starlight.

## Deploy

O `Dockerfile` gera o site estático e o publica com Nginx na porta 80. O healthcheck está disponível em `/health`.

O Coolify acompanha a branch `main` através da GitHub App instalada. Cada merge dispara um novo deploy diretamente, sem GitHub Actions.

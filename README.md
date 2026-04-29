# Centro de beleza

Landing page para uma profissional da area da beleza com foco em servicos de cabelo.

## Visao geral

O projeto foi desenvolvido em HTML, Tailwind CSS via CDN, CSS customizado e JavaScript separado por responsabilidade. A pagina inclui apresentacao da profissional, servicos, referencias visuais, resultados, botao de WhatsApp para agendamento e links de redes sociais.

## Estrutura

```text
.
|-- index.html
|-- README.md
|-- .nojekyll
`-- assets/
    |-- css/
    |   `-- styles.css
    |-- images/
    |   |-- logo-centro-beleza.svg
    |   `-- imagens locais de apoio
    `-- js/
        |-- main.js
        |-- animations/
        |   `-- reveal.js
        |-- components/
        |   |-- menu.js
        |   |-- whatsapp.js
        |   `-- year.js
        `-- config/
            `-- site-config.js
```

## Como usar

Abra o arquivo `index.html` diretamente no navegador.

## GitHub Pages

Este projeto esta pronto para publicar pelo GitHub Pages usando a branch `main` e a pasta raiz (`/root`).

Depois de enviar para o GitHub:

1. Acesse o repositorio no GitHub.
2. Entre em `Settings`.
3. Abra `Pages`.
4. Em `Build and deployment`, escolha `Deploy from a branch`.
5. Selecione a branch `main` e a pasta `/root`.
6. Clique em `Save`.

O arquivo `.nojekyll` foi incluido para garantir que o GitHub Pages publique os arquivos estaticos exatamente como estao.

## Personalizacao

Para alterar o numero do WhatsApp, edite:

```js
// assets/js/config/site-config.js
whatsappNumber: "5599999999999",
```

Use o formato com codigo do pais e DDD. Exemplo para Brasil:

```js
whatsappNumber: "5511999999999",
```

Para trocar fotos e imagens, substitua os links das imagens no `index.html` ou coloque arquivos na pasta `assets/images` e ajuste o caminho.

## Tecnologias

- HTML5
- Tailwind CSS via CDN
- CSS customizado
- JavaScript modular por pastas
- Font Awesome
- Google Fonts

## Observacoes

As imagens online usadas como referencia sao carregadas a partir do Pexels. Para um site em producao, o ideal e substituir pelas fotos reais da profissional, do espaco e dos resultados.

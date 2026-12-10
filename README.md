# Aurum Imports · site de carros de luxo

[![deploy](https://github.com/AdryannSilvaa/aurum-imports/actions/workflows/deploy.yml/badge.svg)](https://github.com/AdryannSilvaa/aurum-imports/actions/workflows/deploy.yml)
![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-green)

**[Ver o site no ar →](https://adryannsilvaa.github.io/aurum-imports/)**

Site institucional de uma concessionária **fictícia** de carros de luxo em São Paulo, feito em React.
Visual preto, grafite e dourado, tipografia Playfair Display + Inter e animações suaves em todas as seções.

![Página inicial](docs/home.png)

## Páginas

| Página | O que tem |
|---|---|
| **Home** | Hero em tela cheia com zoom lento, faixa de marcas em movimento, destaques, números animados, diferenciais, "como funciona" e chamada para encomenda |
| **Estoque** | Busca (ignora acentos), filtros por marca, faixa de preço e tipo, ordenação. Os filtros ficam na URL, então dá para compartilhar o link |
| **Veículo** | Galeria com setas, miniaturas e teclado, ficha técnica, **simulador de financiamento** (tabela Price), botão "Tenho interesse" que abre o WhatsApp com a mensagem pronta e veículos relacionados |
| **Sobre** | História, números, missão e valores, linha do tempo e créditos das fotos |
| **Contato** | Formulário com validação que envia pelo WhatsApp, dados do showroom e mapa em tema escuro |

Também tem menu mobile, navbar que fica sólida ao rolar, botão flutuante do WhatsApp, página 404 e respeito a `prefers-reduced-motion`.

## Tecnologias

- **React 19** com componentes funcionais e hooks próprios (`useRota`, `useVisivel`, `useContador`, `useRolou`)
- **Vite** para desenvolvimento e build
- **CSS puro** com variáveis, grid e animações, sem framework de UI
- **react-icons** para os ícones
- Roteamento por hash escrito à mão (`src/lib/rotas.js`), que funciona no GitHub Pages sem configurar o servidor
- Animações de entrada com `IntersectionObserver`, sem biblioteca de animação
- Testes da lógica com o test runner nativo do Node (`node --test`)
- Deploy automático no GitHub Pages pelo GitHub Actions

## Estrutura

```
src/
  lib/          regras puras e testadas: filtros, ordenação, financiamento, WhatsApp, rotas, validação
  data/         estoque, dados da empresa e fotos (com autor)
  components/   Navbar, Rodapé, CardVeiculo, Galeria, Revelar, TituloSecao, Numero
  pages/        Home, Estoque, Veiculo, Sobre, Contato, NaoEncontrado
  styles.css    identidade visual e responsivo
tests/          node --test
```

## Outro nicho, mesma base

O [Serra Aurora](https://github.com/AdryannSilvaa/serra-aurora-hotel) ([no ar](https://adryannsilvaa.github.io/serra-aurora-hotel/)) é um site de hotel boutique feito com a mesma base: roteador, hooks e animações iguais, com outra identidade visual e outras regras de negócio (simulador de reserva).

## Rodando

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # testes da lógica
npm run build    # gera dist/
```

## Adaptando para um cliente real

- Dados da loja (nome, WhatsApp, endereço, horário e mapa): `src/data/empresa.js`
- Estoque: `src/data/veiculos.js`
- Cores e fontes: variáveis no topo de `src/styles.css`

## Créditos

Inspirado no site "Imports Deluxe" mostrado no vídeo
[3 Negócios Para Substituir Seu Salário Com o Claude](https://www.youtube.com/watch?v=sx9vhRFte9M), de Gustavo de Castro.
O código deste repositório foi escrito do zero.

Fotos do [Unsplash](https://unsplash.com) (licença gratuita); os autores estão listados na página Sobre e em `src/data/fotos.js`.
Marcas e modelos citados pertencem aos respectivos fabricantes. Empresa, preços e contatos são fictícios.

## Licença

[MIT](LICENSE)

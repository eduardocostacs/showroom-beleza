# Alessandra e Rafael — 2026

Showroom com quatro propostas de e-commerce para uma loja de cosméticos, maquiagem, perfumaria e cuidados pessoais. As lojas compartilham o mesmo catálogo, os mesmos preços e as mesmas fotografias, e diferem na identidade visual, na composição e na navegação.

É um ambiente demonstrativo. Não há pagamento, backend nem cadastro de clientes. A sacola fica apenas no navegador.

## As quatro propostas

| Proposta | Loja | Direção |
| --- | --- | --- |
| Layout 1 — Rosa / Pink | Aurélia | Editorial, delicada, tipografia serifada |
| Layout 2 — Vermelho / Coral | Coralina | Comercial, ofertas em evidência, coral contido |
| Layout 3 — Verde / Natural | Verdea | Minimalista, muito espaço, luz natural |
| Layout 4 — Amarelo / Dourado | Soléa | Solar, assimétrica, dourado discreto |

A página inicial apresenta as quatro propostas. Cada proposta reúne seis composições da interface real: três telas cheias no celular, duas dentro de um iPhone e uma dentro de um notebook. O botão **Experimentar a loja** abre o e-commerce navegável.

## Pré-requisitos

- Node.js 22
- npm 10

## Instalação

```bash
npm install
```

## Execução local

```bash
npm run dev
```

O servidor escuta em `0.0.0.0:4721`, então o computador e outros aparelhos na mesma rede conseguem abrir a apresentação.

- Neste computador: [http://localhost:4721](http://localhost:4721)
- No celular, use o IP local da máquina, por exemplo `http://192.168.0.12:4721`

Para descobrir o IP:

- macOS: Ajustes do Sistema → Rede, ou `ipconfig getifaddr en0` no Terminal
- Windows: `ipconfig` e o endereço IPv4 da rede Wi-Fi
- Linux: `hostname -I`

Telefone e computador precisam estar na mesma rede. Se o celular não abrir, verifique o firewall da máquina.

## Build

```bash
npm run build
npm run preview
```

A pré-visualização do build usa a porta `4722`, também acessível pela rede local.

## Testes

Os testes usam Playwright e cobrem a apresentação, a busca, os filtros, a sacola e a simulação de finalização.

```bash
npx playwright install chromium
npm test
```

Para gerar de novo as 24 composições a partir das interfaces reais:

```bash
npm run capture
```

Os arquivos ficam em `public/previews/layout-1` até `layout-4`.

## Criação do repositório

1. Crie um repositório vazio no GitHub, público ou privado.
2. Na pasta deste projeto:

```bash
git remote add origin https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
git push -u origin main
```

Se o `origin` já existir, use `git remote set-url origin` com o endereço do repositório.

## GitHub Pages

A publicação é gratuita, pelo GitHub Actions. Não é preciso domínio, servidor nem token pessoal no código.

1. Envie a branch `main`.
2. No GitHub, abra **Settings → Pages**.
3. Em **Build and deployment**, escolha **Source: GitHub Actions**.
4. O workflow `.github/workflows/deploy.yml` publica o site a cada push na `main`.
5. Em **Actions**, acompanhe o workflow **Deploy GitHub Pages**.
6. Ao terminar, a URL aparece no ambiente **github-pages** e também em **Settings → Pages**. O formato usual é:

```text
https://SEU-USUARIO.github.io/SEU-REPOSITORIO/
```

A aplicação usa rotas com hash (`/#/loja/1`). Atualizar a página ou abrir um link interno não depende de redirecionamento do servidor, então funciona em hospedagem estática.

Os arquivos são servidos com caminhos relativos. O mesmo build vale para um site de projeto (`usuario.github.io/repositorio`) e para um site de usuário (`usuario.github.io`).

## Atualização

Altere o projeto, faça commit e envie para a `main`. O Actions gera um build novo e substitui a versão publicada. A URL permanece a mesma.

```bash
git add .
git commit -m "Atualiza o showroom"
git push
```

## Como despublicar

1. **Settings → Pages → Build and deployment**.
2. Troque a origem para **None**, ou desative o workflow em **Actions**.
3. O endereço deixa de servir o site. O repositório continua no GitHub.

Para remover também o código, apague o repositório em **Settings → General → Delete this repository**.

## O que este showroom não faz

- Não processa pagamento.
- Não guarda dados pessoais.
- Não envia pedidos.
- Não usa serviços pagos.

Preços, avaliações, prazos e a finalização existem para a apresentação. A sacola é gravada no `localStorage` do navegador, separada por proposta.

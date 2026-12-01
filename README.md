<div align="center">

# 🌎 Sistema Populacional IBGE — **Frontend**

### Módulo de população do **Bahia API Hub** — consulta, histórico e comparação de dados demográficos dos municípios brasileiros

<p>
  <img src="https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Status-Conclu%C3%ADdo-22C55E?style=for-the-badge" alt="Status" />
</p>

<p>
  <a href="#-sobre-o-projeto">Sobre</a> •
  <a href="#-funcionalidades">Funcionalidades</a> •
  <a href="#-arquitetura">Arquitetura</a> •
  <a href="#-tecnologias">Tecnologias</a> •
  <a href="#-como-executar">Como executar</a> •
  <a href="#-integração-com-a-api">Integração com a API</a> •
  <a href="#-equipe">Equipe</a>
</p>

</div>

---

## 📖 Sobre o projeto

O **Sistema Populacional IBGE - Frontend** é o módulo de **População** do **Bahia API Hub**: uma aplicação Next.js de página única que consome a API do backend para exibir as cidades mais populosas de cada estado brasileiro, o histórico de crescimento populacional por município e a comparação entre duas cidades.

> ⚠️ **IMPORTANTE:** Este repositório contém **apenas o frontend** do módulo. A API (Python/FastAPI) foi desenvolvida separadamente e não faz parte deste repositório.

> 🧩 **Módulo isolado:** por integrar o Bahia API Hub via Iframe, esta aplicação não possui menu lateral, cabeçalho ou navegação global — apenas o conteúdo do módulo, seguindo o padrão visual compartilhado do Hub.

> 🎓 **Projeto acadêmico** desenvolvido para a unidade curricular **Sistemas Distribuídos e Mobile**.

---

## ✨ Funcionalidades

| Recurso | Descrição |
| :--- | :--- |
| 🏆 **Top 10 municípios** | Ranking das 10 cidades mais populosas do estado selecionado. |
| 🔎 **Busca de cidades** | Pesquisa por nome entre todas as cidades do estado selecionado, não apenas o Top 10. |
| 📈 **Histórico populacional** | Evolução da população de uma cidade (1991 a 2022) em um modal com visualização por ano. |
| ⚖️ **Comparador de cidades** | Seleciona duas cidades do ranking e exibe diferença absoluta e proporção entre elas. |
| 🗺️ **Seletor de estado (UF)** | Troca o estado consultado entre as 27 unidades federativas. |
| ⏳ **Estados de carregamento e erro** | Spinner de carregamento e mensagens de erro para cada requisição à API. |

---

## 🏗️ Arquitetura

O frontend é uma aplicação independente, publicada isoladamente e incorporada ao portal principal do Bahia API Hub via Iframe. Ele consome a API do backend somente para leitura (JSON).

```mermaid
flowchart LR
    HUB[🧭 Bahia API Hub<br/>portal principal] -->|Iframe| FE[⚛️ Frontend<br/>Next.js - este repo]
    FE -->|HTTP / JSON| BE[🐍 Backend API<br/>FastAPI - repo separado]
    BE -->|Dados do Censo| IBGE[(🏛️ APIs do IBGE)]
```

### 📁 Estrutura de pastas

```text
populacao-front/
└── src/
    ├── app/                     # Rota única (App Router) e tema global
    ├── components/              # Componentes de UI do módulo
    ├── hooks/                   # Hook de busca de dados com loading/erro
    └── lib/                     # Cliente da API, tipos e formatação
```

---

## 🛠️ Tecnologias

**Frontend**
- [Next.js 16](https://nextjs.org/) — framework React (App Router)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/) — estilização

**Fonte de dados**
- API própria do projeto (FastAPI), que por sua vez consome as [APIs de Dados do IBGE](https://servicodados.ibge.gov.br/api/docs)

---

## 🚀 Como executar

### 📋 Pré-requisitos

- [Node.js 20+](https://nodejs.org/)
- [Yarn](https://yarnpkg.com/)
- [Git](https://git-scm.com/)

### 1️⃣ Clonar o repositório

```bash
git clone <URL_DO_REPOSITORIO_NO_GITHUB>
cd populacao-front
```

### 2️⃣ Instalar dependências e rodar

```bash
yarn install
yarn dev
```

✅ Aplicação disponível em **http://localhost:3000**

### 3️⃣ Variáveis de ambiente (opcional)

Copie `.env.example` para `.env.local` caso queira apontar para outra instância da API:

```bash
NEXT_PUBLIC_API_URL=https://populacao-api.up.railway.app
```

> Sem essa variável, a aplicação já usa a URL acima como padrão.

### Build de produção

```bash
yarn build
yarn start
```

---

## 🔗 Integração com a API

| Método | Endpoint | Uso no frontend |
| :--- | :--- | :--- |
| `GET` | `/api/estados/{uf}/top10` | Carrega o ranking das 10 cidades mais populosas do estado selecionado |
| `GET` | `/api/cidades/buscar` | Busca cidades do estado selecionado pelo nome digitado na barra de pesquisa |
| `GET` | `/api/cidades/{codigo_ibge}` | Carrega o histórico populacional exibido no modal de uma cidade |
| `GET` | `/api/cidades/comparar/{codigo_1}/{codigo_2}` | Compara as duas cidades selecionadas no ranking |

---

## 👥 Nossa Equipe

### Os desenvolvedores por trás do projeto

<br/>
<table>
  <tr>
    <td align="center" width="200">
      <img src="https://avatars.githubusercontent.com/u/179327949?v=4" width="120" alt="Welterson Gabriel" /><br/><br/>
      <h3>Welterson<br/>Gabriel</h3>
      <sub></sub>
    </td>
    <td align="center" width="200">
      <img src="https://avatars.githubusercontent.com/u/102553070?v=4" width="120" alt="Guilherme Silva" /><br/><br/>
      <h3>Guilherme<br/>Silva</h3>
      <sub></sub>
    </td>
    <td align="center" width="200">
      <img src="https://avatars.githubusercontent.com/u/242506933?v=4" width="120" alt="Eric Junqueira" /><br/><br/>
      <h3>Eric<br/>Junqueira</h3>
      <sub></sub>
    </td>
    <td align="center" width="200">
      <img src="https://avatars.githubusercontent.com/u/203365599?v=4" width="120" alt="Gustavo Gomes" /><br/><br/>
      <h3>Gustavo<br/>Gomes</h3>
      <sub></sub>
    </td>
    <td align="center" width="200">
      <img src="https://avatars.githubusercontent.com/u/169108489?v=4" width="120" alt="Gabriel Fernando" /><br/><br/>
      <h3>Gabriel<br/>Fernando</h3>
      <sub></sub>
    </td>
  </tr>
</table>
<br/>

---

## 🎓 Orientação Acadêmica

<img src="https://img.shields.io/badge/Unidade%20Curricular-Sistemas%20Distribu%C3%ADdos%20e%20Mobile-1D4ED8?style=for-the-badge&logo=bookstack&logoColor=white" alt="Unidade Curricular" />
<br/><br/>

<img src="https://img.shields.io/badge/Professor%20Orientador-Joilson%20Amorim%20Moreira-0F766E?style=for-the-badge&logo=googleclassroom&logoColor=white" alt="Professor Orientador" />
<br/><br/>

> 👨‍🏫 *Agradecemos ao professor **Joilson Amorim Moreira** pela orientação e apoio durante todo o desenvolvimento deste projeto.*

---

## 📄 Licença

Este projeto foi desenvolvido para fins acadêmicos. Os dados utilizados pertencem ao **IBGE** e são de acesso público.

<div align="center">

Dados: [IBGE](https://www.ibge.gov.br/)

</div>

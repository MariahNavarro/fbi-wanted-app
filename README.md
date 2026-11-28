# Procurados do FBI

Aplicativo mobile desenvolvido com **React Native + Expo** que consome a API pública **FBI Wanted** e exibe as pessoas da lista de procurados do FBI, com tela de detalhes e favoritos salvos no aparelho.

## Funcionalidades

- Consumo de API REST com `fetch`
- Lista com foto, nome e descrição (`FlatList`)
- Tela de detalhes de cada pessoa
- Favoritar e desfavoritar, com os dados salvos no aparelho
- Indicador de carregamento e botão para tentar novamente em caso de erro

## Navegação

Navegação em pilha (`Stack`) com **Expo Router**, em que cada arquivo de `src/app/` é uma tela:

| Rota              | Tela      | Como chegar                          |
| ----------------- | --------- | ------------------------------------ |
| `/`               | Lista     | Tela inicial                         |
| `/favoritos`      | Favoritos | Estrela no cabeçalho da tela inicial |
| `/detalhes/[uid]` | Detalhes  | Toque em um card                     |

## Armazenamento local

Os favoritos são salvos com **AsyncStorage** na chave `@procurados:favoritos` e carregados quando o app abre.

## API utilizada

- **FBI Wanted API**
- Endpoint: `https://api.fbi.gov/wanted/v1/list`
- Gratuita, sem necessidade de chave de acesso
- Documentação: https://www.fbi.gov/wanted/api

## Tecnologias

- [React Native](https://reactnative.dev/)
- [Expo](https://expo.dev/)
- [Expo Router](https://docs.expo.dev/router/introduction/)
- [React Native Paper](https://oss.callstack.com/react-native-paper/)
- [AsyncStorage](https://react-native-async-storage.github.io/async-storage/)
- JavaScript

## Como rodar o projeto

### Pré-requisitos

- [Node.js](https://nodejs.org/) (versão LTS)
- App **Expo Go** instalado no celular (Android ou iOS)

### Passo a passo

1. Clone o repositório:

   ```bash
   git clone https://github.com/MariahNavarro/fbi-wanted-app.git
   cd fbi-wanted-app
   ```

2. Instale as dependências:

   ```bash
   npm install
   ```

3. Inicie o projeto:

   ```bash
   npx expo start
   ```

   Se o celular não conectar, use o modo túnel (requer login com `npx expo login`):

   ```bash
   npx expo start --tunnel
   ```

4. Escaneie o QR Code com o app **Expo Go**.

## Estrutura do projeto

```
fbi-wanted-app/
├── src/
│   ├── app/                 # Telas (rotas do Expo Router)
│   │   ├── _layout.js       # Tema do Paper, contexto e navegação
│   │   ├── index.js         # Lista de procurados
│   │   ├── favoritos.js     # Favoritos
│   │   └── detalhes/[uid].js
│   ├── components/          # Cabeçalho, card, carregamento e mensagens
│   └── context/
│       └── WantedContext.js # Consumo da API e AsyncStorage
├── app.json                 # Configurações do Expo
└── package.json             # Dependências e scripts
```

## Como funciona

1. Ao abrir o app, o `WantedContext` busca os dados na API do FBI e lê os favoritos salvos.
2. A tela inicial lista cada item em um `Card` do React Native Paper.
3. Ao tocar em um card, o app abre a tela de detalhes passando o `uid` pela rota.
4. Ao tocar na estrela, a lista de favoritos é atualizada e salva no AsyncStorage.

## Aviso

Os dados exibidos são reais e pertencem ao FBI (Federal Bureau of Investigation). O app tem finalidade exclusivamente educacional.

## Autora

Desenvolvido por **Mariah Navarro**.

# Bellavo

Aplicativo mobile de compras da Bellavo, feito com Expo, React Native, Expo
Router e NativeWind (Tailwind CSS para iOS, Android e web).

## Requisitos

- Node.js LTS
- npm
- Expo Go ou um emulador/simulador compatível

## Começar

```bash
npm install
npm run start
```

No terminal do Expo, use `a` para abrir um emulador Android ou `w` para web.
Para testar em um dispositivo, escaneie o QR code com o Expo Go. O simulador
iOS requer macOS. Também estão disponíveis `npm run android`, `npm run ios`
(macOS) e `npm run web`.

## Verificações

```bash
npm run lint
npx tsc --noEmit
```

## Rotas

| Caminho | Tela |
| --- | --- |
| `/` | Assistente de compras |
| `/catalog` | Catálogo de produtos |
| `/cart` | Sacola |
| `/profile` | Perfil |

As telas são acessíveis pela navegação inferior. A busca do assistente abre o
catálogo com o termo pesquisado. A sacola compartilha seu contador entre as
rotas enquanto o aplicativo está aberto.

## Estrutura

```text
src/
  app/          Rotas e layout raiz do Expo Router
  components/   Componentes compartilhados e reutilizáveis
  context/      Estado compartilhado da sacola
  screens/      Conteúdo de cada tela
```

## Estilos

O NativeWind compila classes Tailwind para componentes React Native. A
configuração fica em `tailwind.config.js`, `global.css`, `babel.config.js` e
`metro.config.js`. As cores de marca estão definidas no tema estendido do
Tailwind.

## Estado do catálogo

O catálogo, as respostas do assistente, a imagem do produto e a finalização da
compra são demonstrativos. A integração com backend, autenticação e pagamento
ainda não está configurada. O contador da sacola é mantido em memória e volta
a zero quando o aplicativo reinicia.

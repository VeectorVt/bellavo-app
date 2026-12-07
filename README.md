# Bellavo

Aplicativo multiplataforma do comércio local Bellavo, feito com Expo, React
Native, Expo Router e NativeWind (Tailwind CSS para iOS, Android e web).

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
npm run typecheck
```

## Rotas

| Caminho | Tela |
| --- | --- |
| `/login` | Apresentação e entrada |
| `/select-role` | Seleção do perfil para a demonstração |
| `/dashboard` | Painel personalizado por perfil |
| `/catalog` | Descoberta de produtos ou catálogo do lojista |
| `/products/new` | Cadastro de produto do lojista |
| `/cart` | Sacola do cliente |
| `/deliveries` | Oportunidades e histórico de entrega |
| `/assistant` | Assistente de compras demonstrativo |
| `/profile` | Conta e troca de perfil |

A navegação inferior e as telas disponíveis mudam conforme o perfil ativo.
Páginas protegidas redirecionam visitantes para a tela de entrada. Na prévia,
as ações de compra, publicação e entrega são mantidas em memória e podem ser
testadas durante a sessão.

## Perfis disponíveis

- **Cliente:** explora o catálogo, pesquisa produtos, conversa com o
  assistente e organiza itens na sacola.
- **Lojista:** acompanha um painel demonstrativo, consulta seus produtos e
  publica novos itens no catálogo local.
- **Entregador:** ativa ou pausa sua disponibilidade, aceita entregas e atualiza
  pedidos para concluídos.

O perfil escolhido é apenas local durante a demonstração. Quando o backend
estiver disponível, permissões e cadastro de lojistas/entregadores precisarão
ser confirmados pelo servidor.

## Autenticação Google

A tela apresenta o botão do Google, mas ele não autentica usuários nesta
versão. Escolha **Conhecer a demonstração** para entrar sem enviar credenciais
e selecionar um perfil. A integração real depende de um provedor de
autenticação, IDs OAuth por plataforma, configuração de redirecionamentos e
validação de sessão com um backend.

## Estrutura

```text
src/
  app/          Rotas e layout raiz do Expo Router
  components/   Componentes compartilhados e reutilizáveis
  context/      Estado compartilhado da demonstração
  types/        Perfis, produtos, sacola e entregas
  screens/      Conteúdo de cada tela
```

## Estilos

O NativeWind compila classes Tailwind para componentes React Native. A
configuração fica em `tailwind.config.js`, `global.css`, `babel.config.js` e
`metro.config.js`. As cores de marca estão definidas no tema estendido do
Tailwind.

## Estado do catálogo

O catálogo, as métricas, as rotas de entrega e as respostas do assistente são
dados ilustrativos. Autenticação, persistência de dados, comunicação com
lojistas, rastreamento, pagamento, backend e validação de contas ainda não
estão configurados. Os dados de demonstração são reiniciados ao atualizar o
aplicativo.

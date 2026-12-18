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

## Backend (NestJS)

A API inicial fica em `backend/`, separada do app Expo. Para iniciá-la em
desenvolvimento, abra outro terminal:

```bash
cd backend
npm install
Copy-Item .env.example .env
npm run start:dev
```

O health check fica em `http://localhost:3000/api/health`. Supabase,
autenticação, catálogo, OpenRouter e Qdrant ainda não estão integrados; a
configuração do banco será feita quando começarmos essa integração.

## Verificações

```bash
npm run lint
npm run typecheck
```

## Rotas

| Caminho | Tela |
| --- | --- |
| `/login` | Apresentação e entrada |
| `/select-role` | Seleção do perfil |
| `/dashboard` | Painel personalizado por perfil |
| `/catalog` | Descoberta de produtos ou catálogo do lojista |
| `/products/new` | Cadastro de produto do lojista |
| `/cart` | Sacola do cliente |
| `/deliveries` | Oportunidades e histórico de entrega |
| `/assistant` | Busca de produtos por nome, categoria ou loja |
| `/profile` | Conta e troca de perfil |

A navegação inferior e as telas disponíveis mudam conforme o perfil ativo.
Páginas protegidas redirecionam visitantes para a tela de entrada. O perfil
selecionado no app não concede permissões no backend.

## Perfis disponíveis

- **Cliente:** explora o catálogo, pesquisa produtos e organiza itens na
  sacola.
- **Lojista:** consulta sua vitrine e publica novos produtos.
- **Entregador:** ativa ou pausa sua disponibilidade e acompanha entregas
  atribuídas.

O acesso sem conta permite navegar pelos perfis sem vincular uma identidade.
O cadastro e as permissões de lojistas e entregadores precisam ser validados
no servidor antes de disponibilizar operações protegidas.

## Login com Google

O botão **Continuar com Google** usa OAuth 2.0 com PKCE e carrega os dados
básicos da conta após a autorização. Para habilitar o login, crie IDs de
cliente OAuth para as plataformas desejadas e configure uma cópia local do
arquivo de exemplo:

```powershell
Copy-Item .env.example .env.local
```

Preencha `EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID`,
`EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID` e
`EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID`, conforme as plataformas usadas. São
identificadores públicos do cliente; não adicione chaves privadas ou client
secrets ao aplicativo. No Google Cloud Console, autorize a URL de retorno
correspondente ao ambiente. Por padrão, ela é gerada pelo app; para definir
uma URL específica, use `EXPO_PUBLIC_GOOGLE_REDIRECT_URI`.

Sem um ID configurado para a plataforma, o app explica como habilitar o Google
e mantém **Explorar sem entrar** disponível. Esse caminho permite conhecer as
áreas da Bellavo sem vincular uma conta. Depois de conectar uma conta Google,
o cliente entra no perfil de comprador e pode trocar de perfil sem sair da
conta.

A autorização e a leitura do perfil acontecem no Google; esta versão mantém a
sessão apenas em memória. O backend ainda não valida o token do Google nem
emite uma sessão própria. Antes de usar dados protegidos em produção, valide o
token e as permissões no servidor; a seleção local de perfil não é autorização.

## Imagens

As telas principais usam fotos de lojas e produtos com cache de imagem do
Expo. Elas são carregadas do Unsplash e precisam de conexão com a internet.

## Estrutura

```text
src/
  app/          Rotas e layout raiz do Expo Router
  components/   Componentes compartilhados e reutilizáveis
  context/      Sessão e estado compartilhado do marketplace
  types/        Perfis, produtos, sacola e entregas
  screens/      Conteúdo de cada tela
```

## Estilos

O NativeWind compila classes Tailwind para componentes React Native. A
configuração fica em `tailwind.config.js`, `global.css`, `babel.config.js` e
`metro.config.js`. As cores de marca estão definidas no tema estendido do
Tailwind.

## Dados e operações

O catálogo inicial está disponível para descoberta; novos produtos e itens da
sacola permanecem em memória durante a sessão. O painel do lojista apresenta
contagens derivadas dos produtos da própria vitrine, sem estimar vendas ou
pedidos. A busca do assistente consulta o catálogo disponível. Ofertas de
entrega, pedidos, pagamentos, persistência e autorização de perfis comerciais
dependem da integração com o backend.

## Referências de interface

- [Shopify Polaris](https://shopify.dev/docs/api/app-home/latest/web-components):
  componentes de administração e métricas conectadas a dados da loja.
- [Uber Eats para entregadores](https://www.uber.com/us/en/deliver/):
  apresenta valor, coleta, destino, tempo e distância antes do aceite.
- [Material Design 3 — barra de navegação](https://m3.material.io/components/navigation-bar/overview):
  navegação para alternar entre áreas em telas móveis.

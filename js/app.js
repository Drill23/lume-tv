/* ==========================================================================
   LUME TV — INTERATIVIDADE, GUIA ILUSTRADO & CINEMA PRISM CANVAS
   ========================================================================== */

(() => {
  "use strict";

  let activeDownloadPlatform = "android";

  // 1. Dados da Central de Downloads (links oficiais + sincronizados automaticamente com GitHub)
  const DOWNLOADS = {
    android: {
      badge: "● Versão 2.3.4",
      size: "APK Universal (32 e 64 bits) · 49,3 MB",
      title: "Lume TV Player para Celular & Tablet Android",
      desc: "Baixe o arquivo Universal (funciona em 32 e 64 bits) ou escolha abaixo a versão leve de 32 bits ou 64 bits conforme o seu aparelho.",
      mainUrl: "https://github.com/Drill23/lume-tv-atualizacoes/releases/download/v2.3.4/Lume-TV-Android.apk",
      mainLabel: "Baixar Universal — 32 e 64 bits (.apk)",
      variants: [
        {
          label: "Versão 32 bits Leve (25,9 MB) · celulares antigos e TV Box 32 bits",
          url: "https://github.com/Drill23/lume-tv-atualizacoes/releases/download/v2.3.4/Lume-TV-FireStick.apk"
        },
        {
          label: "Versão 64 bits Leve / ARM64 (25,4 MB) · só celulares novos",
          url: "https://github.com/Drill23/lume-tv-atualizacoes/releases/download/v2.3.4/Lume-TV-ARM64.apk"
        }
      ],
      steps: [
        "Aponte a câmera do celular para o QR Code ou toque em <strong>Baixar Universal — 32 e 64 bits</strong> (se quiser um arquivo menor, escolha <strong>32 bits Leve</strong> ou <strong>64 bits Leve</strong> logo abaixo).",
        "Abra o arquivo <code>.apk</code> baixado e, se o Android pedir, permita <strong>Instalar apps desconhecidos</strong>.",
        "Abra o Lume TV Player, escolha <strong>Sou novo aqui</strong> para testar 24 horas grátis (ou <strong>Já conheço o Lume TV</strong> para apoiar o projeto com R$ 10,00 por 30 dias) e entre com sua conta Google."
      ],
      qr: "assets/qr/qr-android.svg",
      qrTitle: "Aponte a câmera do celular",
      qrSub: "Baixa o instalador Universal (32 e 64 bits) direto no telefone.",
      showQrSwitch: false,
      previous: { version: "2.2.7", url: "https://github.com/Drill23/lume-tv-atualizacoes/releases/download/v2.2.7/Lume-TV-2.2.7-Android.apk", note: "O Android não deixa instalar uma versão mais antiga por cima da atual: desinstale o Lume TV primeiro (segure o ícone → <strong>Desinstalar</strong>), instale a anterior e entre de novo com o seu código. Se o app avisar de atualização, toque em <strong>Agora não</strong> até sair a correção." }
    },
    firestick: {
      badge: "● Versão 2.3.4",
      size: "APK 32 bits Leve · 25,9 MB",
      title: "Lume TV Player para Amazon Fire TV Stick",
      desc: "Versão leve 32 bits compatível com todos os modelos de Fire TV Stick (API 25+), ocupando metade do espaço da versão Universal.",
      mainUrl: "https://github.com/Drill23/lume-tv-atualizacoes/releases/download/v2.3.4/Lume-TV-FireStick.apk",
      mainLabel: "Baixar 32 bits Leve — Fire Stick (.apk)",
      variants: [
        {
          label: "Versão Universal — 32 e 64 bits (49,3 MB)",
          url: "https://github.com/Drill23/lume-tv-atualizacoes/releases/download/v2.3.4/Lume-TV-Android.apk"
        }
      ],
      steps: [
        "Na loja da Amazon no Fire Stick, instale o app <strong>Downloader</strong> e libere <em>Instalar apps desconhecidos</em> para ele.",
        "<strong>Sem código:</strong> na caixinha da tela inicial do Downloader, digite <code>lume-tv-be0.pages.dev/fire.apk</code> (versão <strong>32 bits Leve</strong>) e aperte <strong>Go</strong>.",
        "Instale o aplicativo e apague o <code>.apk</code> ao finalizar.",
        "Abra o Lume TV Player, escolha <strong>Sou novo aqui</strong> para testar 24 horas grátis (ou <strong>Já conheço o Lume TV</strong> para apoiar o projeto com R$ 10,00 por 30 dias) e entre com sua conta Google. Na TV aparece um QR para entrar pelo celular."
      ],
      qr: "assets/qr/qr-firestick.svg",
      qrTitle: "QR Code · 32 bits Leve (25,9 MB)",
      qrSub: "Link direto da versão leve 32 bits para Fire Stick e aparelhos 32 bits.",
      showQrSwitch: false,
      previous: { version: "2.2.7", url: "https://github.com/Drill23/lume-tv-atualizacoes/releases/download/v2.2.7/Lume-TV-2.2.7-FireStick.apk", note: "No Fire Stick, desinstale o Lume TV atual primeiro (<strong>Configurações → Aplicativos → Gerenciar aplicativos instalados → Lume TV → Desinstalar</strong>). Depois, no Downloader, digite <code>lume-tv-be0.pages.dev/fire-anterior.apk</code> e entre de novo com o seu código." }
    },
    androidtv: {
      badge: "● Versão 2.3.4",
      size: "APK Universal (32 e 64 bits) · 49,3 MB",
      title: "Lume TV Player para Android TV, Google TV & TV Box",
      desc: "Interface feita para controle remoto. Baixe a versão Universal (32 e 64 bits) ou a versão 32 bits Leve logo abaixo (metade do tamanho, ideal para TV Box e aparelhos 32 bits).",
      mainUrl: "https://github.com/Drill23/lume-tv-atualizacoes/releases/download/v2.3.4/Lume-TV-Android.apk",
      mainLabel: "Baixar Universal — 32 e 64 bits (.apk)",
      variants: [
        {
          label: "Versão 32 bits Leve (25,9 MB) · TV Box e Android TV 32 bits",
          url: "https://github.com/Drill23/lume-tv-atualizacoes/releases/download/v2.3.4/Lume-TV-FireStick.apk"
        }
      ],
      steps: [
        "Na Play Store da TV ou TV Box, instale o <strong>Downloader</strong> (ou <strong>Send Files to TV</strong>) e permita <em>Instalar apps desconhecidos</em>.",
        "<strong>Sem código numérico no Downloader:</strong> digite <code>lume-tv-be0.pages.dev/32.apk</code> para a versão <strong>32 bits Leve (~26 MB, indicada para TV Box e Android TV 32 bits ou com pouco espaço)</strong> — ou <code>lume-tv-be0.pages.dev/tv.apk</code> para a <strong>Universal (~49 MB, 32 e 64 bits)</strong> — e aperte <strong>Go</strong>.",
        "Abra o Lume TV Player, escolha <strong>Sou novo aqui</strong> para testar 24 horas grátis (ou <strong>Já conheço o Lume TV</strong> para apoiar o projeto com R$ 10,00 por 30 dias) e entre com sua conta Google. Na TV aparece um QR para entrar pelo celular."
      ],
      qr: "assets/qr/qr-android.svg",
      qrTitle: "QR Code · Android TV / TV Box (49,3 MB)",
      qrSub: "Escaneie no celular para baixar o APK Universal (32 e 64 bits) e enviar para sua TV.",
      showQrSwitch: false,
      previous: { version: "2.2.7", url: "https://github.com/Drill23/lume-tv-atualizacoes/releases/download/v2.2.7/Lume-TV-2.2.7-Android.apk", note: "Na TV, desinstale o Lume TV atual primeiro (Configurações → Apps → Lume TV → <strong>Desinstalar</strong>). Depois, no Downloader, digite <code>lume-tv-be0.pages.dev/tv-anterior.apk</code> e entre de novo com o seu código." }
    },
    windows: {
      badge: "● Versão 2.4.6",
      size: "Instalador Universal · 91,6 MB",
      title: "Lume TV Player para Windows (7 ao 11)",
      desc: "App nativo com player acoplado. Roda liso no Windows 11, 10, 8 e até em PCs antigos com Windows 7 (inclusive sem SP1) e atualiza por cima sem erro.",
      mainUrl: "https://github.com/Drill23/lume-tv-atualizacoes/releases/download/windows-v2.4.6/Instalar-Lume-TV-2.4.6.exe",
      mainLabel: "Baixar Instalador Windows (.exe)",
      variants: [
        {
          label: "Portátil x64 (61,2 MB)",
          url: "https://github.com/Drill23/lume-tv-atualizacoes/releases/download/windows-v2.4.6/LumeTV-2.4.6-Win64.zip"
        },
        {
          label: "Portátil Win7 32-bit (57,2 MB)",
          url: "https://github.com/Drill23/lume-tv-atualizacoes/releases/download/windows-v2.4.6/LumeTV-2.4.6-Win7-x86.zip"
        }
      ],
      steps: [
        "Baixe e execute o arquivo <code>Instalar-Lume-TV-2.4.6.exe</code>.",
        "Se aparecer a tela azul do SmartScreen, clique em <strong>Mais informações → Executar assim mesmo</strong>.",
        "Abra o Lume TV pela Área de Trabalho, escolha <strong>Sou novo aqui</strong> para testar 24 horas grátis (ou <strong>Já conheço o Lume TV</strong> para apoiar o projeto) e entre com sua conta Google: aparece um QR para entrar pelo celular."
      ],
      qr: "assets/qr/qr-site.svg",
      qrTitle: "Abrir lume-tv-be0.pages.dev",
      qrSub: "Compartilhe o link oficial do Lume TV Player.",
      showQrSwitch: false,
      previous: { version: "2.3.8", url: "https://github.com/Drill23/lume-tv-atualizacoes/releases/download/windows-v2.3.8/Instalar-Lume-TV-2.3.8.exe", note: "No Windows, o instalador anterior instala por cima, sem apagar sua conta nem seus dados. Enquanto usa a versão anterior, desligue <strong>Ajustes → Atualização automática</strong> para o app não voltar sozinho para a versão nova." }
    },
    iphone: {
      badge: "● Versão 2.3.2",
      size: "Pacote iOS (.ipa) · 46,4 MB",
      title: "Lume TV Player para iPhone (iOS)",
      desc: "Visual Liquid Glass nativo, Picture-in-Picture (PiP), capas e títulos em PT-BR, Top 10 da semana e YouTube no topo.",
      mainUrl: "https://github.com/Drill23/lume-tv-atualizacoes/releases/download/v2.3.4/Lume-TV-iPhone.ipa",
      mainLabel: "Baixar Lume TV iPhone (.ipa)",
      variants: [],
      steps: [
        "Baixe o arquivo oficial <code>Lume-TV-2.3.2-iPhone.ipa</code> pelo Safari e salve em <strong>Arquivos</strong>.",
        "Instale via <strong>SideStore + LocalDevVPN</strong> ou dentro do <strong>LiveContainer</strong> (veja o guia ilustrado abaixo).",
        "Abra o Lume TV, escolha <strong>Sou novo aqui</strong> para testar 24 horas grátis (ou <strong>Já conheço o Lume TV</strong> para apoiar o projeto com R$ 10,00 por 30 dias) e entre com sua conta Google."
      ],
      qr: "assets/qr/qr-site.svg",
      qrTitle: "Abrir página oficial no iPhone",
      qrSub: "Escaneie no iPhone para baixar o pacote .ipa diretamente.",
      showQrSwitch: false,
      previous: { version: "2.2.5", url: "https://github.com/Drill23/lume-tv-atualizacoes/releases/download/v2.2.7/Lume-TV-2.2.5-iPhone.ipa", note: "No iPhone, instale o <code>.ipa</code> anterior pelo SideStore ou pelo LiveContainer, por cima do atual." }
    }
  };

  // 2. Guias visuais passo a passo + Erros mais comuns e soluções por plataforma
  const INSTALL_GUIDES = {
    android: {
      summary: "<strong>Celular &amp; Tablet Android:</strong> leva menos de 1 minuto. Você baixa o arquivo <code>.apk</code>, libera uma única vez a permissão do seu navegador ou gerenciador de arquivos e entra com a conta Google escolhendo <strong>Sou novo aqui</strong> (24 h grátis) ou <strong>Já conheço o Lume TV</strong> (apoio de R$ 10,00 por 30 dias).",
      steps: [
        {
          title: "Baixe o arquivo .apk oficial",
          desc: "Na seção Baixar acima, toque em <strong>Baixar Lume TV Android (.apk)</strong> (ou use o QR Code). Se o Chrome exibir o aviso padrão de arquivo, toque em <strong>Fazer download mesmo assim</strong>.",
          mock: {
            head: "Chrome · Download",
            rows: [
              { label: "Talvez o arquivo seja nocivo (aviso padrão para qualquer APK)" }
            ],
            actions: [
              { label: "Cancelar" },
              { label: "Fazer o download mesmo assim", type: "target" }
            ],
            hint: "Toque em “Fazer o download mesmo assim” para concluir."
          }
        },
        {
          title: "Libere “Instalar apps desconhecidos”",
          desc: "Ao tocar no arquivo baixado, o Android pede permissão para o Chrome (ou app Meus Arquivos) instalar aplicativos. Toque em <strong>Configurações</strong> e ative a chave.",
          mock: {
            head: "Android · Segurança",
            rows: [
              { label: "Permitir desta fonte (Chrome / Arquivos)", toggle: true, target: true }
            ],
            hint: "Ative essa chavinha e volte uma tela para continuar."
          }
        },
        {
          title: "Confirme a instalação (ou Play Protect)",
          desc: "Toque em <strong>Instalar</strong>. Se o Google Play Protect mostrar um aviso de “App desconhecido”, toque em <strong>Mais detalhes</strong> e depois em <strong>Instalar assim mesmo</strong>.",
          mock: {
            head: "Google Play Protect",
            rows: [
              { label: "Este app não veio da Play Store" }
            ],
            actions: [
              { label: "Mais detalhes", type: "link" },
              { label: "Instalar assim mesmo", type: "target" }
            ],
            hint: "Em celulares Samsung/Motorola, “Mais detalhes” libera o botão Instalar."
          }
        },
        {
          title: "Abra e escolha: teste grátis ou apoio pelo Pix",
          desc: "Toque em <strong>Abrir</strong>. Em <strong>Bem-vindo ao Lume TV Player</strong>, escolha <strong>Sou novo aqui</strong> para testar 24 horas grátis (ou <strong>Já conheço o Lume TV</strong> para apoiar o projeto com R$ 10,00 por 30 dias, pelo Pix do app) e entre com sua conta Google.",
          mock: {
            head: "Lume TV Player · Início",
            rows: [
              { label: "Bem-vindo ao Lume TV Player", target: true }
            ],
            actions: [
              { label: "Sou novo aqui · 24 h grátis", type: "target" }
            ],
            hint: "Depois de 24 horas, apoie o projeto com R$ 10,00 pelo Pix (30 dias) para continuar."
          }
        }
      ],
      errorsTitle: "Erros mais comuns no Celular Android",
      errors: [
        {
          tag: "ERRO COMUM",
          q: "Apareceu “App bloqueado pelo Play Protect” — o que eu faço?",
          intro: "Isso acontece porque o Lume TV é baixado direto pelo site oficial fora da Play Store.",
          steps: [
            "Na própria janela do Play Protect, toque em <strong>Mais detalhes</strong> (às vezes aparece bem discreto embaixo do texto).",
            "Depois toque em <strong>Instalar assim mesmo</strong>.",
            "Se mesmo assim bloquear, abra a <strong>Play Store → toque na sua foto (canto superior direito) → Play Protect → Engrenagem</strong> e desative temporariamente <em>Verificar apps com o Play Protect</em>, instale o Lume TV e ligue novamente."
          ]
        },
        {
          tag: "ERRO COMUM",
          q: "Apareceu “O app não foi instalado” ou “Conflito de pacote”",
          intro: "Normalmente ocorre quando foi baixada a versão errada (64 bits em aparelho 32 bits), existe uma versão antiga instalada ou falta espaço livre.",
          steps: [
            "Se você baixou a versão <strong>64 bits Leve (ARM64)</strong> e seu aparelho for 32 bits, troque pela <strong>Versão 32 bits Leve (~26 MB)</strong> ou pela <strong>Versão Universal — 32 e 64 bits (~49 MB)</strong> na seção Baixar.",
            "Verifique se há uma versão muito antiga do Lume TV instalada. Se houver, desinstale a antiga primeiro e instale a versão atual.",
            "Confira se o aparelho tem pelo menos <strong>300 MB livres</strong> de armazenamento."
          ]
        },
        {
          tag: "ERRO COMUM",
          q: "“Erro ao analisar o pacote” ou “Não foi possível abrir o arquivo”",
          intro: "O arquivo foi baixado incompleto ou está sendo aberto dentro do chat do WhatsApp/Telegram.",
          steps: [
            "Não abra o <code>.apk</code> direto dentro do WhatsApp: abra o app <strong>Meus Arquivos / Gerenciador de Arquivos → Downloads</strong> e toque no arquivo por lá.",
            "Se o arquivo tiver menos de 20 MB, a internet caiu durante o download — apague e baixe novamente por <strong>lume-tv-be0.pages.dev</strong>."
          ]
        },
        {
          tag: "SAMSUNG",
          q: "Celular Samsung diz “App bloqueado pelo Bloqueador Automático”",
          intro: "Nos aparelhos Samsung com One UI 6+, o recurso de segurança bloqueia qualquer APK até ser liberado.",
          steps: [
            "Abra <strong>Configurações → Segurança e privacidade → Bloqueador automático</strong>.",
            "Desative temporariamente o <strong>Bloqueador automático</strong>.",
            "Instale o Lume TV normalmente e, se quiser, reative o bloqueador depois."
          ]
        },
        {
          tag: "PERMISSÃO",
          q: "A opção “Instalar apps desconhecidos” não aparece ou está cinza",
          intro: "Alguns Androids mudam o caminho ou bloqueiam sobreposição de tela.",
          steps: [
            "Vá em <strong>Configurações → Apps → Acesso especial → Instalar apps desconhecidos</strong>.",
            "Ative para o navegador usado (<strong>Chrome</strong>) e para o seu app de <strong>Arquivos</strong>.",
            "Desative bolhas flutuantes (como Messenger ou filtros de luz azul) na hora de tocar em Instalar."
          ]
        },
        {
          tag: "PLAYER",
          q: "O app instalou, mas um vídeo ou lista não carrega na rede móvel/Wi-Fi",
          intro: "Algumas operadoras bloqueiam DNS ou rotas externas.",
          steps: [
            "Dentro do Lume TV, vá em <strong>Ajustes → Testar conexão (Diagnóstico)</strong> para ver exatamente o que respondeu.",
            "Se o Wi-Fi da operadora estiver filtrando, ative o <strong>DNS Privado</strong> no Android (Configurações → Rede → DNS privado → <code>dns.google</code> ou <code>one.one.one.one</code>)."
          ]
        },
        {
          tag: "ÁUDIO / SOM",
          q: "O vídeo abre sem som (áudio mudo) ou só aparece a imagem",
          intro: "Alguns arquivos usam áudio multicanal (EAC3/AC3/DTS) ou o aparelho começa com a faixa silenciada.",
          steps: [
            "Atualize para a versão <strong>2.1.0</strong> (código 54): ela já inclui decodificador <strong>FFmpeg integrado</strong> e proteção anti-mudo automática logo que o vídeo inicia.",
            "Durante a reprodução, toque no ícone de <strong>Áudio</strong> e alterne entre as faixas disponíveis (priorize <strong>Português / AAC</strong>).",
            "Se ainda ficar sem som em fone Bluetooth, desconecte/reconecte o fone e reabra o filme — o app retoma do mesmo segundo."
          ]
        },
        {
          tag: "IDIOMA PT-BR",
          q: "Capas ou nomes dos filmes estão aparecendo em inglês",
          intro: "Na versão 2.1.0, capas e títulos em português vêm ativados por padrão.",
          steps: [
            "Abra <strong>Ajustes → Reprodução</strong> dentro do Lume TV e confira se <strong>Capas e títulos em português</strong> está <strong>Ativado</strong>.",
            "Se preferir voltar ao título original em inglês, basta desligar essa mesma opção e voltar para a tela inicial."
          ]
        },
        {
          tag: "YOUTUBE",
          q: "Onde fica o YouTube sem anúncios agora? Não aparece no meu perfil Kids",
          intro: "Na versão 2.1.0, o YouTube saiu do menu escondido e agora fica visível no topo.",
          steps: [
            "No celular Android, olhe a <strong>barra superior</strong> ao lado de <em>Minha lista</em> e toque em <strong>YouTube</strong>.",
            "Se o atalho não aparecer, verifique se você está usando o <strong>Perfil Infantil (Kids)</strong> — ele é ocultado de propósito para segurança das crianças. Troque para um perfil adulto para acessar."
          ]
        },
        {
          tag: "TERMOS",
          q: "Apareceu a tela de Termos de Uso e o botão “Aceitar e continuar” não clica",
          intro: "Ao atualizar para a nova versão, você precisa confirmar os 2 avisos antes de destravar o player.",
          steps: [
            "Toque nas <strong>duas caixinhas de confirmação</strong> na tela até ambas ficarem marcadas em amarelo/âmbar com ✓.",
            "Assim que as duas estiverem marcadas, o botão <strong>Aceitar e continuar</strong> acende na hora."
          ]
        },
        {
          tag: "RETOMADA",
          q: "Parei um filme no meio e ele não apareceu em Continuar Assistindo",
          intro: "A versão 2.1.0 salva seu progresso continuamente no disco e sincroniza com o painel.",
          steps: [
            "Sempre que for parar no meio, use o botão <strong>Voltar</strong> dentro do player antes de fechar o aplicativo direto pelos recentes.",
            "Ao abrir de novo (no celular, TV ou PC), o título aparece na fileira <strong>Continuar assistindo</strong> e retoma do minuto exato onde você parou."
          ]
        }
      ]
    },

    iphone: {
      methods: {
        sidestore: {
          summary: "<strong>Opção 1 · SideStore + LocalDevVPN (sem cabo toda semana):</strong> você configura 1 única vez no computador com o <strong>iloader</strong>. Depois disso, o SideStore renova o Lume TV pelo Wi-Fi direto no seu iPhone usando o <strong>LocalDevVPN</strong>.",
          steps: [
            {
              title: "1. Instale o LocalDevVPN e ligue o Modo Desenvolvedor",
              desc: "Na App Store do iPhone, baixe o app <strong>LocalDevVPN</strong>. Depois abra <strong>Ajustes → Privacidade e Segurança → Modo de Desenvolvedor</strong> e ative (o iPhone vai reiniciar).",
              mock: {
                head: "iPhone · Ajustes",
                rows: [
                  { label: "App Store: LocalDevVPN" },
                  { label: "Modo de Desenvolvedor", toggle: true, target: true }
                ],
                hint: "Reinicie o iPhone quando pedir para ativar o Modo de Desenvolvedor."
              }
            },
            {
              title: "2. Instale o SideStore 1 vez via computador (iloader)",
              desc: "No PC/Mac, baixe o <strong>iloader</strong> oficial (<code>github.com/nab138/iloader</code>), conecte o iPhone no cabo USB, entre com sua conta Apple e clique em <strong>Install SideStore</strong>.",
              mock: {
                head: "PC / Mac · iloader",
                rows: [
                  { label: "iPhone conectado via USB + Confiar neste computador" }
                ],
                actions: [
                  { label: "Install SideStore", type: "target" }
                ],
                hint: "O iloader instala o SideStore e já cria o arquivo de pareamento."
              }
            },
            {
              title: "3. Confie no seu certificado e conecte o LocalDevVPN",
              desc: "No iPhone, vá em <strong>Ajustes → Geral → VPN e Gerenciamento de Dispositivos</strong> → toque no seu e-mail Apple → <strong>Confiar</strong>. Depois abra o <strong>LocalDevVPN</strong> no Wi-Fi e toque em <strong>Connect</strong>.",
              mock: {
                head: "LocalDevVPN · Wi-Fi",
                rows: [
                  { label: "Ajustes → Geral → VPN e Gerenciamento → Confiar", target: true }
                ],
                actions: [
                  { label: "Connect (VPN Local Ativa)", type: "vpn" }
                ],
                hint: "O LocalDevVPN precisa ficar ligado sempre que abrir o SideStore."
              }
            },
            {
              title: "4. Adicione o Lume TV (.ipa) no SideStore e abra o app",
              desc: "Baixe o <code>Lume-TV-2.3.2-iPhone.ipa</code> aqui no site (salve em <strong>Arquivos</strong>). Com o LocalDevVPN conectado, abra <strong>SideStore → My Apps → +</strong>, escolha o <code>.ipa</code> e abra o Lume TV Player: escolha <strong>Sou novo aqui</strong> (24 h grátis) e entre com sua conta Google.",
              mock: {
                head: "SideStore · My Apps",
                rows: [
                  { label: "Lume-TV-2.3.2-iPhone.ipa" }
                ],
                actions: [
                  { label: "+ Adicionar IPA", type: "target" },
                  { label: "Refresh All", type: "link" }
                ],
                hint: "Renove clicando em “Refresh All” 1x por semana com LocalDevVPN ligado."
              }
            }
          ]
        },
        livecontainer: {
          summary: "<strong>Opção 2 · LiveContainer (ideal para quem já tem 3 apps):</strong> a conta Apple comum só deixa 3 apps instalados por fora da App Store. O <strong>LiveContainer</strong> roda o Lume TV dentro dele sem gastar uma vaga extra de aplicativo no iPhone!",
          steps: [
            {
              title: "1. Tenha o SideStore + LocalDevVPN funcionando",
              desc: "Siga os passos da Opção 1 para instalar o <strong>SideStore</strong> (via <code>iloader</code>), confiar no perfil em <em>Ajustes → Geral → VPN e Gerenciamento</em> e deixar o <strong>LocalDevVPN</strong> conectado no Wi-Fi.",
              mock: {
                head: "Pré-requisito · iPhone",
                rows: [
                  { label: "LocalDevVPN conectado no Wi-Fi", toggle: true, target: true },
                  { label: "SideStore instalado e confiável" }
                ],
                hint: "Com SideStore pronto, você instala o LiveContainer direto nele."
              }
            },
            {
              title: "2. Instale o LiveContainer dentro do SideStore",
              desc: "Baixe o <code>LiveContainer.ipa</code> oficial (GitHub <code>LiveContainer/LiveContainer</code>) no iPhone e instale ele tocando em <strong>SideStore → My Apps → +</strong>.",
              mock: {
                head: "SideStore → Instalar LiveContainer",
                rows: [
                  { label: "LiveContainer.ipa (ocupa só 1 vaga)" }
                ],
                actions: [
                  { label: "+ Instalar LiveContainer", type: "target" }
                ],
                hint: "Depois disso, você pode pôr vários IPAs dentro do LiveContainer."
              }
            },
            {
              title: "3. Importe o certificado do SideStore no LiveContainer",
              desc: "Abra o <strong>LiveContainer → Settings (Engrenagem)</strong> e toque em <strong>Import Certificate from SideStore</strong> para ele herdar o certificado automático sem pedir senha de novo.",
              mock: {
                head: "LiveContainer · Settings",
                rows: [
                  { label: "Import Certificate from SideStore", target: true },
                  { label: "Usar certificado compartilhado do SideStore" }
                ],
                hint: "Faça esse passo uma única vez após instalar o LiveContainer."
              }
            },
            {
              title: "4. Adicione o Lume TV (.ipa) e dê Play",
              desc: "Baixe <code>Lume-TV-2.3.2-iPhone.ipa</code> aqui no site, abra o <strong>LiveContainer → botão +</strong>, selecione o arquivo do Lume TV, toque nele para iniciar, escolha <strong>Sou novo aqui</strong> (24 h grátis) e entre com sua conta Google.",
              mock: {
                head: "LiveContainer · Apps",
                rows: [
                  { label: "Lume TV Player (v2.1.0)", target: true }
                ],
                actions: [
                  { label: "+ Importar IPA", type: "link" },
                  { label: "Abrir Lume TV", type: "target" }
                ],
                hint: "Quando atualizar o Lume TV, importe o novo .ipa aqui dentro."
              }
            }
          ]
        }
      },
      errorsTitle: "Erros mais comuns no iPhone (SideStore, LocalDevVPN & LiveContainer)",
      errors: [
        {
          tag: "SIDE-STORE",
          q: "“Could not connect to device” ou “Failed to refresh” no SideStore",
          intro: "Esse é o erro número 1 do SideStore: ele precisa do túnel VPN local ativo no Wi-Fi.",
          steps: [
            "Confira se você está conectado em uma rede <strong>Wi-Fi</strong> (não funciona apenas no 4G/5G).",
            "Abra o app <strong>LocalDevVPN</strong> e garanta que o botão está como <strong>Connected</strong> (ligado). Se já estiver ligado, desligue e ligue novamente.",
            "Se continuar falhando após atualizar o iOS, conecte o iPhone ao PC/Mac, abra o <strong>iloader</strong> e refaça o arquivo de pareamento (<em>Pairing File</em>)."
          ]
        },
        {
          tag: "CERTIFICADO",
          q: "Apareceu “Desenvolvedor Não Confiável” ao tocar no SideStore ou LiveContainer",
          intro: "O iOS exige que você autorize manualmente sua conta Apple na primeira vez.",
          steps: [
            "Abra <strong>Ajustes → Geral → VPN e Gerenciamento de Dispositivos</strong>.",
            "Em <em>App de Desenvolvedor</em>, toque no seu e-mail da conta Apple.",
            "Toque em <strong>Confiar em “seu-email”</strong> e confirme em <strong>Confiar</strong>."
          ]
        },
        {
          tag: "DESENVOLVEDOR",
          q: "“Modo de Desenvolvedor Necessário” (ou a opção não aparece nos Ajustes)",
          intro: "A opção só fica visível no iPhone depois de instalar o primeiro app pelo computador/iloader.",
          steps: [
            "Abra <strong>Ajustes → Privacidade e Segurança</strong>, role até o final da página e toque em <strong>Modo de Desenvolvedor</strong>.",
            "Ligue a chave, toque em <strong>Reiniciar</strong> e, quando o iPhone ligar de volta, confirme em <strong>Ativar</strong> digitando a senha da tela.",
            "Se a opção não existir ainda, instale o SideStore via <strong>iloader</strong> no PC/Mac primeiro que o menu aparece na hora."
          ]
        },
        {
          tag: "LIMITE 3 APPS",
          q: "“Maximum number of apps for free developer profile reached” (aviso da Apple) (limite de 3 apps)",
          intro: "Contas Apple comuns só permitem até 3 apps instalados por fora da loja ao mesmo tempo (o SideStore já conta como 1) e 10 App IDs por semana.",
          steps: [
            "Use a <strong>Opção 2: LiveContainer</strong>! Remova outros apps extras do SideStore deixando só o SideStore + LiveContainer, e rode o Lume TV dentro do LiveContainer.",
            "Se atingiu o limite de <em>10 App IDs semanais</em>, basta aguardar os dias expirarem (o SideStore mostra a contagem regressiva em <em>View App IDs</em>)."
          ]
        },
        {
          tag: "EXPIROU 7 DIAS",
          q: "“Lume TV não está mais disponível” ou fecha imediatamente ao abrir",
          intro: "Passaram 7 dias desde a última renovação do certificado da sua conta Apple.",
          steps: [
            "Conecte no Wi-Fi, abra o <strong>LocalDevVPN</strong> e toque em <strong>Connect</strong>.",
            "Abra o <strong>SideStore → My Apps</strong> e toque em <strong>Refresh All</strong> (ou no botão verde de dias ao lado do app).",
            "Se o próprio SideStore também expirou por passar de 7 dias sem abrir, basta reinstalar o SideStore 1x pelo <strong>iloader</strong> no PC/Mac (sem precisar apagar os dados)."
          ]
        },
        {
          tag: "LIVECONTAINER",
          q: "Erro de certificado / “Failed to sign” dentro do LiveContainer",
          intro: "O LiveContainer ainda não recebeu o certificado do SideStore ou o certificado foi renovado.",
          steps: [
            "Ligue o <strong>LocalDevVPN</strong>, abra o SideStore e clique em <strong>Refresh All</strong> no LiveContainer.",
            "Depois abra o <strong>LiveContainer → Settings → Import Certificate from SideStore</strong>.",
            "Se um IPA não abrir direto, toque e segure no Lume TV dentro do LiveContainer e teste alternar o modo de lançamento em <em>Settings → Launch Mode</em>."
          ]
        },
        {
          tag: "ANISETTE",
          q: "Erro de login Apple ID ou “Anisette server failed” no SideStore",
          intro: "O servidor Anisette padrão pode estar temporariamente instável.",
          steps: [
            "No SideStore, vá em <strong>Settings → Anisette Server</strong> e escolha outro servidor disponível na lista.",
            "Confira se data e hora do iPhone estão em <strong>Automático</strong> (Ajustes → Geral → Data e Hora)."
          ]
        },
        {
          tag: "ATUALIZAR",
          q: "Como atualizar o Lume TV no iPhone sem perder perfis nem histórico?",
          intro: "Você não precisa apagar o aplicativo antigo nem perder onde parou nos episódios.",
          steps: [
            "Baixe o novo <code>Lume-TV-2.3.2-iPhone.ipa</code> aqui pelo Safari e salve em <strong>Arquivos</strong>.",
            "No <strong>SideStore</strong> ou <strong>LiveContainer</strong>, toque em <strong>+ / Importar</strong> e selecione o novo <code>.ipa</code> por cima — seus dados ficam preservados.",
            "Na primeira abertura após atualizar, marque os 2 itens dos <strong>Termos de Uso</strong> para liberar o player."
          ]
        },
        {
          tag: "ÁUDIO / SOM",
          q: "Vídeo no iPhone abriu sem som ou com áudio baixo",
          intro: "Confira a chave lateral de silêncio do iPhone e as faixas do vídeo.",
          steps: [
            "Verifique se o botão físico lateral de <strong>Silencioso</strong> no iPhone está desligado e aumente o volume de mídia.",
            "A versão <strong>2.1.0</strong> já aplica verificação anti-mudo após iniciar o player e mantém o botão rápido de <strong>Áudio</strong> para trocar para PT-BR."
          ]
        },
        {
          tag: "PIP",
          q: "A tela flutuante (Picture-in-Picture / PiP) não abre ao sair do app",
          intro: "O modo PiP precisa estar ativado nos Ajustes gerais do iOS.",
          steps: [
            "Abra <strong>Ajustes do iPhone → Geral → Picture in Picture</strong> e ative <strong>Iniciar PiP automaticamente</strong>.",
            "Com o vídeo tocando em tela cheia no Lume TV, deslize para a tela inicial do iPhone que a minijanela continua tocando."
          ]
        },
        {
          tag: "YOUTUBE / PT-BR",
          q: "Onde fica o YouTube e como mudar capas em português no iPhone?",
          intro: "Tudo fica acessível com 1 toque sem precisar abrir submenus.",
          steps: [
            "O botão <strong>YouTube</strong> agora fica direto na barra superior ao lado de Minha lista (oculto apenas no Perfil Infantil).",
            "Para alternar capas/títulos entre português e inglês, abra <strong>Ajustes → Capas e títulos em português</strong>."
          ]
        }
      ]
    },

    firestick: {
      summary: "<strong>Amazon Fire TV Stick:</strong> não precisa de código numérico no <strong>Downloader</strong> — basta digitar <code>lume-tv-be0.pages.dev/fire.apk</code> na tela inicial dele e apertar <strong>Go</strong> para baixar sempre a última versão leve.",
      steps: [
        {
          title: "1. Libere as Opções para Desenvolvedores",
          desc: "Na TV, vá em <strong>Configurações → Minha Fire TV → Sobre</strong>. Selecione <strong>Fire TV Stick</strong> e aperte o botão central (OK) <strong>7 vezes seguidas</strong> até aparecer “Você já é um desenvolvedor”.",
          mock: {
            head: "Fire TV · Sobre",
            rows: [
              { label: "Fire TV Stick (aperte OK 7x seguidas)", target: true },
              { label: "Você já é um desenvolvedor!", toggle: true, target: false }
            ],
            hint: "Sem apertar 7 vezes em “Sobre”, o menu de desenvolvedor fica escondido."
          }
        },
        {
          title: "2. Instale o app Downloader e dê permissão",
          desc: "Na lupa da loja Amazon, baixe o app <strong>Downloader</strong> (ícone laranja). Depois volte em <strong>Configurações → Minha Fire TV → Opções para desenvolvedores → Instalar apps desconhecidos</strong> e mude o Downloader para <strong>ATIVADO</strong>.",
          mock: {
            head: "Opções para desenvolvedores",
            rows: [
              { label: "Instalar apps desconhecidos → Downloader", toggle: true, target: true }
            ],
            hint: "Deixe o Downloader como ATIVADO para ele poder abrir o APK."
          }
        },
        {
          title: "3. Baixe direto no Downloader (sem precisar de código)",
          desc: "Abra o <strong>Downloader</strong>, clique na caixinha branca (<em>Enter a URL or Search Term</em>), digite <code>lume-tv-be0.pages.dev/fire.apk</code> e aperte <strong>Go</strong>. <strong>Não precisa de código numérico</strong> — o download começa sozinho na última versão!",
          mock: {
            head: "Downloader · Tela Inicial",
            rows: [
              { label: "lume-tv-be0.pages.dev/fire.apk", target: true }
            ],
            actions: [
              { label: "Go", type: "target" }
            ],
            hint: "Digite exatamente esse endereço no lugar do código e aperte Go."
          }
        },
        {
          title: "4. Instale, apague o APK e abra o app",
          desc: "Clique em <strong>Instalar</strong> → <strong>Concluído</strong>. Na tela do Downloader, clique em <strong>Delete</strong> para liberar espaço da memória. Abra o Lume TV em <em>Seus Aplicativos</em> e escolha <strong>Sou novo aqui</strong> (24 h grátis) ou <strong>Já conheço</strong> e entre com sua conta Google: na TV aparece um QR para fazer pelo celular.",
          mock: {
            head: "Downloader · Limpeza",
            rows: [
              { label: "Lume TV instalado com sucesso!" }
            ],
            actions: [
              { label: "Delete (apagar instalador)", type: "target" },
              { label: "Abrir Lume TV", type: "link" }
            ],
            hint: "Apagar o .apk depois de instalar economiza memória no Fire Stick."
          }
        }
      ],
      errorsTitle: "Erros mais comuns no Amazon Fire TV Stick",
      errors: [
        {
          tag: "CÓDIGO DOWNLOADER",
          q: "Tem código numérico para colocar no Downloader? Como baixar por ele?",
          intro: "Você NÃO precisa de código numérico — no Downloader basta digitar o endereço curto oficial na mesma caixinha.",
          steps: [
            "Na loja da Amazon, baixe o app <strong>Downloader</strong> (ícone laranja) e ative <em>Configurações → Minha Fire TV → Opções para desenvolvedores → Instalar apps desconhecidos → Downloader (ATIVADO)</em>.",
            "Abra o <strong>Downloader</strong> na aba <strong>Home</strong> e selecione o campo branco <em>Enter a URL or Search Term</em>.",
            "No teclado na tela, digite exatamente: <code>lume-tv-be0.pages.dev/fire.apk</code> (não precisa pôr <code>https://</code>).",
            "Desça até o botão laranja <strong>Go</strong> e aperte <strong>OK</strong> — o download da versão mais recente começa automaticamente, sem depender de código que expira.",
            "Ao terminar, clique em <strong>Instalar → Concluído → Delete → Delete</strong> para limpar o instalador e abra o Lume TV: escolha <strong>Sou novo aqui</strong> (24 h grátis) e entre com sua conta Google (aparece um QR para fazer pelo celular)."
          ]
        },
        {
          tag: "OCULTO",
          q: "Não encontro “Opções para desenvolvedores” em Minha Fire TV",
          intro: "A Amazon esconde esse menu de fábrica nos Fire Sticks mais novos.",
          steps: [
            "Vá em <strong>Configurações → Minha Fire TV → Sobre</strong>.",
            "Deixe o foco no primeiro item (<strong>Fire TV Stick</strong>) e aperte o botão central do controle <strong>7 vezes seguidas</strong>.",
            "Aperte Voltar 1 vez e o menu <strong>Opções para desenvolvedores</strong> vai aparecer logo abaixo de Sobre."
          ]
        },
        {
          tag: "BLOQUEIO",
          q: "Downloader baixou, mas ao clicar em Instalar não acontece nada ou dá erro",
          intro: "Faltou ligar a permissão específica para o app Downloader.",
          steps: [
            "Vá em <strong>Configurações → Minha Fire TV → Opções para desenvolvedores → Instalar apps desconhecidos</strong>.",
            "Encontre o <strong>Downloader</strong> na lista e deixe como <strong>ATIVADO</strong>.",
            "Se já estiver ativado, reinicie o Fire Stick (segure <em>Play/Pause + Botão Central</em> por 5 segundos) e abra o Downloader em <em>Files</em> para instalar de novo."
          ]
        },
        {
          tag: "ESPAÇO / VERSÃO",
          q: "Apareceu “App não instalado” ou “Armazenamento insuficiente”",
          intro: "O Fire Stick tem pouca memória interna e rejeita APKs pesados ou se não houver espaço livre.",
          steps: [
            "Certifique-se de baixar a versão <strong>Fire Stick (25,9 MB · 32 bits)</strong> em vez da Universal (49,2 MB).",
            "Vá em <strong>Configurações → Aplicativos → Gerenciar aplicativos instalados</strong> e limpe o cache de apps grandes (ou desinstale apps que não usa) deixando pelo menos <strong>500 MB livres</strong>.",
            "Se havia uma versão muito antiga do Lume TV instalada, desinstale-a antes de instalar a nova."
          ]
        },
        {
          tag: "TELA INICIAL",
          q: "Instalei o Lume TV, mas ele não aparece na barra inicial da TV",
          intro: "Apps instalados por fora ficam na grade completa de Aplicativos até você fixar nos favoritos.",
          steps: [
            "Na tela inicial, vá até o ícone dos <strong>3 quadradinhos +</strong> (<em>Seus aplicativos e jogos</em>) e aperte OK.",
            "Desça até o final da lista e selecione o <strong>Lume TV</strong>.",
            "Aperte o botão de <strong>Menu (☰ três risquinhos)</strong> no controle e clique em <strong>Mover para a frente</strong>."
          ]
        },
        {
          tag: "DOWNLOADER",
          q: "O navegador do Downloader não carrega o botão ou trava na página",
          intro: "Você pode digitar o atalho direto do APK na tela inicial do Downloader.",
          steps: [
            "Na tela <strong>Home</strong> do Downloader, digite <code>https://lume-tv-be0.pages.dev/fire.apk</code> e pressione <strong>Go</strong> para baixar a versão leve oficial direto.",
            "Alternativa ainda mais rápida: baixe o APK no celular Android e envie sem cabo para o Fire Stick usando o app <strong>Send Files to TV</strong>."
          ]
        },
        {
          tag: "FIRE OS 6 / ANTIGO",
          q: "Fire Stick antigo deu “Erro ao analisar o pacote” ou não deixou instalar",
          intro: "Aparelhos antigos com Fire OS 6 (API 25) recusam APKs que exigem Android 8.0+.",
          steps: [
            "Use sempre o link atualizado da versão <strong>2.1.0 Fire Stick</strong> (ou <code>lume-tv-be0.pages.dev/fire.apk</code>), compilado com suporte mantido para <strong>API 25 (Fire OS 6+)</strong>.",
            "Libere pelo menos <strong>500 MB livres</strong> apagando APKs antigos em <em>Downloader › Files</em> antes de clicar em Instalar.",
            "Importante: apenas o modelo novo <em>Fire TV Stick 4K Select com Vega OS</em> não aceita APKs Android."
          ]
        },
        {
          tag: "ÁUDIO / SOM",
          q: "Filme ou série abre com imagem perfeita, mas sem som na TV",
          intro: "Várias TVs e barras de som antigas não aceitam áudio EAC3/Surround direto pelo HDMI.",
          steps: [
            "A versão <strong>2.1.0</strong> inclui decodificação <strong>FFmpeg por software</strong> (<code>EXTENSION_RENDERER_MODE_ON</code>) + proteção anti-mudo +2,5s ao iniciar.",
            "Se sua TV continuar muda, abra no Fire Stick: <strong>Configurações → Tela e sons → Áudio → Áudio surround → PCM</strong> (ou Estéreo).",
            "Dentro do player, aperte <strong>OK → Áudio</strong> e teste outra faixa (ex.: <strong>Português · AAC</strong>)."
          ]
        },
        {
          tag: "CONTROLE / TERMOS",
          q: "O controle remoto não chega no botão “Aceitar e continuar” nos Termos",
          intro: "O botão fica bloqueado até que as duas declarações sejam marcadas.",
          steps: [
            "Com as setas <strong>Cima / Baixo</strong> do controle do Fire Stick, selecione o primeiro bloco e aperte <strong>OK</strong> (fica destacado com ✓).",
            "Desça para o segundo bloco, aperte <strong>OK</strong>, e em seguida desça para apertar <strong>Aceitar e continuar</strong>."
          ]
        },
        {
          tag: "YOUTUBE / PT-BR",
          q: "Onde está o YouTube ou como voltar capas para inglês no Fire Stick?",
          intro: "As duas opções foram simplificadas na atualização 2.1.0.",
          steps: [
            "Suba com a seta até a <strong>barra superior</strong> e vá para a direita até <strong>YouTube</strong> (ele não aparece se você entrar no Perfil Kids).",
            "Para alternar entre capas/títulos traduzidos em PT-BR e idioma original, vá em <strong>Ajustes → Capas e títulos em português</strong>."
          ]
        },
        {
          tag: "RETOMADA",
          q: "Saí no meio do vídeo e não salvou onde parei",
          intro: "O player grava a posição periodicamente e ao voltar pelo controle.",
          steps: [
            "Em vez de desligar direto da tomada ou apertar Home, aperte <strong>Voltar</strong> uma vez no controle para fechar o player salvando o ponto exato.",
            "Na versão <strong>2.1.0</strong>, o ponto salvo é reaplicado automaticamente assim que o filme carrega."
          ]
        }
      ]
    },

    androidtv: {
      summary: "<strong>Android TV, Google TV &amp; TV Box:</strong> o jeito mais fácil é baixar pelo <strong>Downloader</strong> direto na TV/Box (use <code>/32.apk</code> para a versão <strong>32 bits Leve</strong> ou <code>/tv.apk</code> para a <strong>Universal 32 e 64 bits</strong>) ou enviar o arquivo do celular com o <strong>Send Files to TV</strong>.",
      steps: [
        {
          title: "1. Instale o Downloader (ou Send Files to TV) na Play Store da TV",
          desc: "Abra a <strong>Google Play Store</strong> na sua TV ou TV Box e instale o app <strong>Downloader by AFTVnews</strong> (ou <strong>Send Files to TV</strong> se quiser enviar o arquivo pelo celular).",
          mock: {
            head: "Google Play Store · TV / Box",
            rows: [
              { label: "Downloader by AFTVnews (Direto na TV)", target: true },
              { label: "Send Files to TV (Enviar do celular)" }
            ],
            hint: "Os dois funcionam perfeitamente em Android TV, Google TV e TV Box."
          }
        },
        {
          title: "2. Baixe a versão certa no Downloader (sem código) ou envie pelo celular",
          desc: "No <strong>Downloader</strong>: digite <code>lume-tv-be0.pages.dev/32.apk</code> para a versão <strong>32 bits Leve (~26 MB — recomendada para TV Box e Android TV 32 bits ou com pouco espaço)</strong> ou <code>lume-tv-be0.pages.dev/tv.apk</code> para a <strong>Universal (~49 MB — 32 e 64 bits)</strong> e aperte <strong>Go</strong>.",
          mock: {
            head: "Downloader · Escolha o link",
            rows: [
              { label: "lume-tv-be0.pages.dev/32.apk (32 bits Leve · ~26 MB)", target: true },
              { label: "lume-tv-be0.pages.dev/tv.apk (Universal 32/64 bits · ~49 MB)" }
            ],
            actions: [
              { label: "Go (Downloader)", type: "target" },
              { label: "Receive (Send Files)", type: "link" }
            ],
            hint: "Na dúvida ou se a TV Box for 32 bits / tiver 8 GB, use /32.apk."
          }
        },
        {
          title: "3. Permita “Instalar apps desconhecidos” na TV",
          desc: "Quando clicar para abrir o APK na TV, o sistema pede permissão. Vá em <strong>Configurações → Segurança e restrições → Fontes desconhecidas</strong> (ou <em>Acesso especial</em>) e ative para o app usado.",
          mock: {
            head: "Google TV · Segurança",
            rows: [
              { label: "Send Files to TV / Downloader", toggle: true, target: true }
            ],
            hint: "Permita uma única vez e volte para concluir a instalação."
          }
        },
        {
          title: "4. Fixe na tela inicial e abra o app",
          desc: "Instale o app, toque em <strong>Abrir</strong>, escolha <strong>Sou novo aqui</strong> (24 h grátis) e entre com sua conta Google (aparece um QR para fazer pelo celular). Na tela inicial do Google TV, toque no <strong>+</strong> de <em>Seus apps</em> se quiser fixar o Lume TV logo na primeira fileira.",
          mock: {
            head: "Android TV · Início",
            rows: [
              { label: "Lume TV Player aberto", target: true }
            ],
            hint: "Navegação 100% pronta para o controle remoto."
          }
        }
      ],
      errorsTitle: "Erros mais comuns em Android TV / Google TV / TV Box",
      errors: [
        {
          tag: "APP NÃO INSTALADO · 32 BITS",
          q: "Apareceu “O app não foi instalado” ou “Erro ao analisar o pacote” na TV ou TV Box",
          intro: "Na maioria das vezes isso acontece porque a TV ou TV Box roda Android 32 bits (não aceita o arquivo 64 bits / ARM64), faltou liberar permissão de instalação, o Play Protect bloqueou ou há pouco espaço interno livre.",
          steps: [
            "<strong>Baixe a versão correta aqui no site:</strong> na aba <strong>Android TV / TV Box</strong> (em Baixar), escolha a <strong>Versão 32 bits Leve (~26 MB)</strong> — ou, no app Downloader, digite <code>lume-tv-be0.pages.dev/32.apk</code>. Se preferir o arquivo maior que funciona em 32 e 64 bits juntos, use a <strong>Versão Universal (~49 MB)</strong> (<code>lume-tv-be0.pages.dev/tv.apk</code>). <strong>Não baixe a versão 64 bits / ARM64</strong>, pois ela só instala em celulares 64 bits.",
            "<strong>Libere a permissão na TV ou TV Box:</strong> abra <strong>Configurações → Apps → Acesso especial a apps → Instalar apps desconhecidos</strong> (em alguns aparelhos fica em <em>Configurações → Segurança e restrições → Fontes desconhecidas</em>) e ative para o <strong>Downloader</strong> ou gerenciador de arquivos usado.",
            "<strong>Verifique o Google Play Protect:</strong> se aparecer aviso de bloqueio durante a instalação, selecione <strong>Mais detalhes → Instalar assim mesmo</strong>. Se continuar bloqueando, abra a <strong>Play Store → sua foto → Play Protect → Engrenagem</strong>, desative temporariamente, instale o Lume TV e reative depois.",
            "<strong>Confira o espaço livre:</strong> TV Boxes com 8 GB enchem rápido. Vá em <strong>Configurações → Armazenamento</strong> e garanta pelo menos <strong>300 a 400 MB livres</strong> (no Downloader, apague arquivos <code>.apk</code> antigos).",
            "<strong>Desinstale versões muito antigas antes:</strong> se já houver um Lume TV antigo instalado, remova-o primeiro em <strong>Configurações → Apps → Lume TV → Desinstalar</strong> e instale o novo arquivo."
          ]
        },
        {
          tag: "CÓDIGO DOWNLOADER",
          q: "Tem código no Downloader para Android TV / Google TV / TV Box?",
          intro: "Não precisa de código numérico! A mesma caixinha do Downloader aceita os links curtos oficiais que sempre baixam a última versão.",
          steps: [
            "Baixe o app <strong>Downloader by AFTVnews</strong> na Google Play Store da sua TV ou TV Box.",
            "Na tela inicial (Home) do Downloader, clique no campo de texto e digite <code>lume-tv-be0.pages.dev/32.apk</code> (<strong>versão 32 bits Leve ~26 MB</strong>, recomendada para TV Box e aparelhos 32 bits ou com pouco espaço) ou <code>lume-tv-be0.pages.dev/tv.apk</code> (<strong>Universal 32 e 64 bits ~49 MB</strong>).",
            "Aperte <strong>Go</strong> com o controle remoto — o download da versão mais nova começa sozinho.",
            "Quando pedir permissão de segurança, libere <em>Instalar apps desconhecidos</em> para o Downloader, clique em <strong>Instalar → Concluído → Delete</strong> e abra o Lume TV Player: escolha <strong>Sou novo aqui</strong> (24 h grátis) e entre com sua conta Google."
          ]
        },
        {
          tag: "PERMISSÃO",
          q: "Google TV / TCL bloqueia a instalação e não abre a tela de permissão",
          intro: "Em algumas versões do Google TV (Android 12/14), o caminho fica em Acesso especial.",
          steps: [
            "Vá na engrenagem <strong>Configurações → Apps → Segurança e restrições → Fontes desconhecidas</strong> (ou <em>Acesso especial a apps → Instalar apps desconhecidos</em>).",
            "Ative para o <strong>Send Files to TV</strong>, <strong>Downloader</strong> ou gerenciador de arquivos (ex.: <em>Cx File Explorer</em>).",
            "Se não abrir pelo Send Files to TV, abra o APK usando o app <strong>Cx File Explorer</strong> ou <strong>File Commander</strong> da Play Store da TV."
          ]
        },
        {
          tag: "WIFI",
          q: "Send Files to TV não encontra minha TV na lista do celular",
          intro: "Os dois aparelhos precisam enxergar a mesma rede local.",
          steps: [
            "Confirme que o celular está no mesmo Wi-Fi da TV (não no 4G/5G e nem na rede “Convidados”).",
            "Garanta que o app está aberto na tela <strong>Receive</strong> na TV antes de clicar em <strong>Send</strong> no celular.",
            "Se o roteador isolar aparelhos, baixe direto pela TV usando o app <strong>Downloader</strong> em <code>lume-tv-be0.pages.dev</code>."
          ]
        },
        {
          tag: "ÍCONE",
          q: "O app instalou, mas não aparece na página inicial da Google TV",
          intro: "A Google TV oculta apps novos na aba Aplicativos.",
          steps: [
            "No menu do topo da TV, vá na aba <strong>Apps</strong> → role até <em>Seus apps → Ver tudo</em>.",
            "Segure o botão OK em cima do <strong>Lume TV</strong> e escolha <strong>Mover</strong> para trazê-lo para a frente."
          ]
        },
        {
          tag: "ÁUDIO / SOM",
          q: "Vídeo na Smart TV ou TV Box está sem som (áudio mudo)",
          intro: "Faixas AC3/EAC3/DTS agora são decodificadas internamente na versão 2.1.0.",
          steps: [
            "Atualize para a <strong>2.1.0</strong> (FFmpeg integrado + anti-mudo automático) e priorize faixas <strong>AAC / Português</strong> dentro do player.",
            "Nas configurações de som da TV/Box, mude a saída digital/HDMI de <em>Automático/Dolby</em> para <strong>PCM</strong> caso sua TV não suporte passthrough."
          ]
        },
        {
          tag: "TERMOS / CONTROLE",
          q: "Não consigo apertar “Aceitar e continuar” nos Termos com o controle",
          intro: "Marque as duas caixas obrigatórias primeiro usando o botão OK.",
          steps: [
            "Aperte <strong>OK</strong> na primeira frase, desça com a seta, aperte <strong>OK</strong> na segunda frase e só então desça para <strong>Aceitar e continuar</strong>."
          ]
        },
        {
          tag: "YOUTUBE / PT-BR",
          q: "Onde fica o YouTube sem anúncios e a troca de idioma das capas?",
          intro: "Na versão 2.1.0 tudo fica no topo e nos Ajustes.",
          steps: [
            "O botão <strong>YouTube</strong> fica agora direto na barra superior da Home (oculto no Perfil Infantil).",
            "Para desligar/ligar a tradução automática de pôsteres e nomes, abra <strong>Ajustes → Capas e títulos em português</strong>."
          ]
        }
      ]
    },

    windows: {
      summary: "<strong>Windows (7 sem SP1, 8, 10 e 11 — 32 e 64 bits):</strong> baixe o instalador em 1 clique <code>Instalar-Lume-TV-2.4.6.exe</code>. Ele atualiza por cima de versões antigas sem erros mantendo perfis e preferências.",
      steps: [
        {
          title: "1. Baixe e execute o Instalador Universal (.exe)",
          desc: "Na aba <strong>Windows</strong> acima, clique em <strong>Baixar Instalador Windows (.exe)</strong> e dê dois cliques em <code>Instalar-Lume-TV-2.4.6.exe</code> na pasta Downloads.",
          mock: {
            head: "Explorador de Arquivos · Downloads",
            rows: [
              { label: "Instalar-Lume-TV-2.4.6.exe (91,6 MB)", target: true }
            ],
            hint: "Dê dois cliques no instalador oficial (.exe)."
          }
        },
        {
          title: "2. Se aparecer a tela azul do Windows SmartScreen",
          desc: "Como o instalador é independente, o Windows mostra a tela <em>“O Windows protegeu o computador”</em> na primeira vez. Clique no texto <strong>Mais informações</strong> e depois no botão <strong>Executar assim mesmo</strong>.",
          mock: {
            head: "Windows Defender SmartScreen",
            smartscreen: true,
            rows: [
              { label: "O Windows protegeu o computador — Editor desconhecido" }
            ],
            actions: [
              { label: "Mais informações (1º clique aqui)", type: "link" },
              { label: "Executar assim mesmo (2º clique)", type: "target" }
            ],
            hint: "O botão “Executar assim mesmo” só aparece depois de clicar em “Mais informações”."
          }
        },
        {
          title: "3. Conclua o instalador em 1 clique",
          desc: "Siga o assistente clicando em <strong>Avançar / Instalar</strong>. No Windows 7/8/10/11 ele configura automaticamente os componentes necessários e cria o atalho na Área de Trabalho.",
          mock: {
            head: "Instalação · Lume TV",
            rows: [
              { label: "Configurando player, certificados e atalho..." }
            ],
            actions: [
              { label: "Instalar", type: "target" }
            ],
            hint: "Não precisa instalar VLC nem Java por fora — já vai tudo dentro."
          }
        },
        {
          title: "4. Permita no Firewall (se pedir) e abra o app",
          desc: "Na primeira abertura, se o Firewall do Windows perguntar, marque redes privadas e clique em <strong>Permitir acesso</strong>. Depois escolha <strong>Sou novo aqui</strong> (24 h grátis) ou <strong>Já conheço o Lume TV</strong> e entre com sua conta Google: aparece um QR para fazer pelo celular.",
          mock: {
            head: "Firewall do Windows Defender",
            rows: [
              { label: "LumeTV.exe solicita acesso à rede local" }
            ],
            actions: [
              { label: "Permitir acesso", type: "target" }
            ],
            hint: "Depois disso é só escolher o teste grátis de 24 horas e começar."
          }
        }
      ],
      errorsTitle: "Erros mais comuns no Windows (7 ao 11)",
      errors: [
        {
          tag: "SMARTSCREEN",
          q: "Tela azul: “O Windows protegeu o computador” (só aparece o botão Não executar)",
          intro: "Acontece com qualquer aplicativo novo que não tem o certificado comercial da Microsoft.",
          steps: [
            "Nessa própria janela azul, clique no link sublinhado <strong>Mais informações</strong> (logo abaixo do texto).",
            "Um segundo botão chamado <strong>Executar assim mesmo</strong> vai aparecer no rodapé — clique nele para iniciar a instalação normalmente."
          ]
        },
        {
          tag: "ANTIVÍRUS",
          q: "O Windows Defender ou antivírus apagou o instalador ou o LumeTV.exe",
          intro: "Alguns antivírus dão falso positivo em executáveis novos.",
          steps: [
            "Abra <strong>Segurança do Windows → Proteção contra vírus e ameaças → Histórico de proteção</strong>.",
            "Clique no item bloqueado recentemente, escolha <strong>Ações → Restaurar / Permitir no dispositivo</strong>.",
            "Se preferir, baixe a versão <strong>Portátil (.zip)</strong> e adicione a pasta extraída nas exclusões do antivírus."
          ]
        },
        {
          tag: "WINDOWS 7",
          q: "Erro de DLL no Windows 7 (api-ms-win-crt-runtime-l1-1-0.dll / ucrtbase.dll)",
          intro: "Ocorre no Windows 7 sem Service Pack 1 quando se tenta rodar versão antiga.",
          steps: [
            "Baixe a <strong>versão atual</strong> aqui do site: ela já embute as <strong>41 DLLs oficiais do Universal CRT</strong> ao lado do player para rodar até no Windows 7 sem SP1.",
            "Se você atualizou de uma versão antiga, execute o <strong>Instalador Universal atual (.exe)</strong> por cima — ele fecha processos antigos com segurança e mantém seus perfis intactos."
          ]
        },
        {
          tag: "PORTÁTIL ZIP",
          q: "Baixei a versão Portátil (.zip), abri de dentro do WinRAR/ZIP e deu erro",
          intro: "O Windows não deixa o player rodar corretamente de dentro de um arquivo compactado sem extrair.",
          steps: [
            "Clique com o botão direito no arquivo <code>.zip</code> e escolha <strong>Extrair tudo...</strong> para uma pasta normal (ex.: <code>C:\\LumeTV</code>).",
            "Entre na pasta extraída e abra o <code>LumeTV.exe</code> de lá."
          ]
        },
        {
          tag: "BLOQUEIO",
          q: "“O Windows não pode acessar o dispositivo, caminho ou arquivo especificado” / LumeTV.exe não abre",
          intro: "O Windows marca arquivos baixados da internet como bloqueados e pode impedir o LumeTV.exe de abrir.",
          steps: [
            "Clique com o botão direito no arquivo <code>.zip</code> → <strong>Propriedades</strong> → marque <strong>Desbloquear</strong> → <strong>OK</strong>.",
            "Extraia o <code>.zip</code> de novo para uma pasta normal e abra o <code>LumeTV.exe</code> de lá.",
            "Se o antivírus bloquear, permita o app em <strong>Segurança do Windows → Proteção contra vírus e ameaças → Histórico de proteção</strong>."
          ]
        },
        {
          tag: "TELA / VÍDEO",
          q: "Janela abriu branca ou o vídeo fechou no PC antigo sem placa de vídeo moderna",
          intro: "Drivers antigos de vídeo no Windows 7/8 podem rejeitar aceleração padrão.",
          steps: [
            "A versão <strong>2.2.0</strong> já detecta automaticamente Windows 7/8 e aplica fallbacks seguros contra tela preta.",
            "Se o PC estiver sem WebView2 no Windows 10/11, execute o <strong>Instalador Universal atual (.exe)</strong> que ele baixa e instala o runtime oficial automaticamente."
          ]
        },
        {
          tag: "REDE / FIREWALL",
          q: "O aplicativo abre, mas não conecta ou o player trava no carregamento",
          intro: "O Firewall do Windows ou antivírus bloqueou o motor local.",
          steps: [
            "Se você clicou em “Cancelar” no aviso do Firewall, vá em <strong>Painel de Controle → Firewall do Windows Defender → Permitir um aplicativo</strong> e marque <code>LumeTV.exe</code>.",
            "Em seguida abra <strong>Ajustes → Testar conexão</strong> dentro do próprio Lume TV."
          ]
        },
        {
          tag: "ATUALIZAR POR CIMA",
          q: "Erro ao instalar a versão nova por cima de uma versão antiga no Windows",
          intro: "Se uma versão antiga deixou o processo aberto em segundo plano, o Windows bloqueia a substituição do arquivo.",
          steps: [
            "No instalador atual, ele já fecha automaticamente processos antigos (<code>LumeTV.exe</code>, <code>mpv.exe</code>, <code>torrserver.exe</code>) antes de atualizar, preservando perfis e preferências.",
            "Se o instalador da versão anterior travar antes disso: aperte <code>Ctrl + Shift + Esc</code> para abrir o <strong>Gerenciador de Tarefas</strong>, finalize <strong>Lume TV</strong> / <strong>mpv</strong> / <strong>torrserver</strong> e rode <code>Instalar-Lume-TV-2.4.6.exe</code> por cima normalmente (não precisa desinstalar)."
          ]
        },
        {
          tag: "TELA CHEIA / PRETA",
          q: "Tela ficou preta depois de sair do modo Tela Cheia (Fullscreen) ou minimizado",
          intro: "Em alguns drivers de placa de vídeo Windows, alternar tela cheia pausava o redesenho da janela.",
          steps: [
            "Atualize para a <strong>versão atual</strong>, que corrige definitivamente a tela preta ao restaurar do Fullscreen.",
            "Se estiver em versão antiga presa agora, aperte <code>Alt + Enter</code> (ou <code>F11</code>) para alternar o modo da janela antes de fechar."
          ]
        },
        {
          tag: "ÁUDIO / SOM",
          q: "O vídeo toca no Windows, mas sai sem som (ou mudo no HDMI/Bluetooth)",
          intro: "A v2.2.0 adiciona cadeia automática WASAPI → WinMM → SDL e verificação anti-mudo.",
          steps: [
            "Atualize para a <strong>versão atual</strong>: se um driver falhar, o player alterna automaticamente para a próxima saída de áudio sem ficar mudo.",
            "Confira no canto do relógio do Windows (ícone de alto-falante) se o dispositivo de saída correto (TV HDMI ou fone) está selecionado antes de abrir o vídeo."
          ]
        },
        {
          tag: "32 vs 64 BITS",
          q: "Qual baixar no Windows: 64 bits ou 32 bits?",
          intro: "O instalador oficial detecta o seu sistema sozinho.",
          steps: [
            "Se usar o <strong>Instalador Universal (.exe)</strong>, ele detecta automaticamente se o Windows é 64 bits ou 32 bits (incluindo Windows 7 antigo sem SP1).",
            "Só escolha entre <code>Win64.zip</code> e <code>Win7-x86.zip</code> se você baixar a versão Portátil em ZIP."
          ]
        },
        {
          tag: "YOUTUBE / PT-BR",
          q: "Onde fica o YouTube sem anúncios e como mudar capas em português no PC?",
          intro: "Tudo fica visível direto no topo da interface.",
          steps: [
            "Clique em <strong>YouTube</strong> na barra superior da Home (oculto apenas no Perfil Infantil).",
            "Para desligar/ligar a tradução automática de capas e títulos, abra <strong>Ajustes → Capas e títulos em português</strong>."
          ]
        }
      ]
    }
  };

  let currentGuidePlatform = "android";
  let currentIosMethod = "sidestore";
  let currentErrorQuery = "";
  const PLATFORM_NAMES = {
    android: "Celular Android",
    iphone: "iPhone (iOS)",
    firestick: "Fire TV Stick",
    androidtv: "Android TV / Google TV / TV Box",
    windows: "Windows (7 ao 11)"
  };

  function renderErrorList(platform, queryText) {
    const data = INSTALL_GUIDES[platform];
    if (!data || !errorList) return;
    const rawQ = String(queryText || "").trim();
    const q = rawQ.toLowerCase();

    let entries = (data.errors || []).map((err) => ({ ...err, platformName: null }));
    let crossPlatform = false;
    if (q) {
      entries = entries.filter((err) =>
        `${err.tag} ${err.q} ${err.intro} ${(err.steps || []).join(" ")}`.toLowerCase().includes(q)
      );
      if (entries.length === 0) {
        const all = [];
        Object.keys(INSTALL_GUIDES).forEach((pk) => {
          (INSTALL_GUIDES[pk].errors || []).forEach((err) => {
            if (`${err.tag} ${err.q} ${err.intro} ${(err.steps || []).join(" ")}`.toLowerCase().includes(q)) {
              all.push({ ...err, platformName: PLATFORM_NAMES[pk] || pk });
            }
          });
        });
        if (all.length > 0) {
          entries = all;
          crossPlatform = true;
        }
      }
    }

    if (troubleshootTitle) {
      troubleshootTitle.textContent = crossPlatform
        ? `Resultados em todos os aparelhos para “${rawQ}”`
        : data.errorsTitle;
    }
    if (errorCountPill) {
      errorCountPill.textContent = entries.length === 1 ? "1 solução" : `${entries.length} soluções`;
    }

    if (entries.length === 0) {
      errorList.innerHTML = `<div class="err-empty">Nenhuma solução encontrada para <strong>${rawQ}</strong>. Tente termos como <em>som</em>, <em>atualizar</em>, <em>Fire OS 6</em>, <em>tela preta</em>, <em>YouTube</em> ou <em>termos</em>.</div>`;
      return;
    }

    errorList.innerHTML = entries
      .map(
        (err, idx) => `
          <div class="error-item ${idx === 0 ? "is-open" : ""}">
            <button type="button" class="error-q" aria-expanded="${idx === 0 ? "true" : "false"}">
              <span class="error-q-left">
                <span class="error-badge">${err.tag}</span>
                ${err.platformName ? `<span class="err-platform-tag">${err.platformName}</span>` : ""}
                <span>${err.q}</span>
              </span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="error-a" ${idx === 0 ? "" : "hidden"}>
              <p>${err.intro}</p>
              <ol>${err.steps.map((s) => `<li>${s}</li>`).join("")}</ol>
            </div>
          </div>
        `
      )
      .join("");

    errorList.querySelectorAll(".error-item").forEach((item) => {
      const btn = item.querySelector(".error-q");
      const ans = item.querySelector(".error-a");
      if (!btn || !ans) return;
      btn.addEventListener("click", () => {
        const willOpen = ans.hidden;
        ans.hidden = !willOpen;
        item.classList.toggle("is-open", willOpen);
        btn.setAttribute("aria-expanded", String(willOpen));
      });
    });
  }

  function renderGuide(platform, iosMethod) {
    const data = INSTALL_GUIDES[platform];
    if (!data) return;
    currentGuidePlatform = platform;
    if (iosMethod) currentIosMethod = iosMethod;

    document.querySelectorAll(".guide-tab").forEach((t) => {
      const active = t.dataset.guide === platform;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });

    const isIos = platform === "iphone";
    if (iphoneMethodTabs) {
      iphoneMethodTabs.hidden = !isIos;
      if (isIos) {
        iphoneMethodTabs.querySelectorAll(".guide-subtab").forEach((b) => {
          const active = b.dataset.iosMethod === currentIosMethod;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
      }
    }

    const activeView = isIos ? data.methods[currentIosMethod] : data;
    if (guideSummary) guideSummary.innerHTML = activeView.summary;

    if (guideStepsGrid) {
      guideStepsGrid.innerHTML = activeView.steps
        .map(
          (step, i) => `
          <article class="guide-step-card">
            <div>
              <span class="guide-step-num">PASSO 0${i + 1}</span>
              <h4>${step.title}</h4>
              <p>${step.desc}</p>
            </div>
            ${buildMockHtml(step.mock)}
          </article>
        `
        )
        .join("");
    }

    renderErrorList(platform, currentErrorQuery);
  }

  const errSearchInput = document.getElementById("errorSearchInput");
  const errSearchClear = document.getElementById("errorSearchClear");
  const errChips = document.querySelectorAll(".err-chip");
  function setErrorFilter(val) {
    currentErrorQuery = String(val || "");
    if (errSearchInput && errSearchInput.value !== currentErrorQuery) {
      errSearchInput.value = currentErrorQuery;
    }
    if (errSearchClear) errSearchClear.hidden = !currentErrorQuery.trim();
    const norm = currentErrorQuery.trim().toLowerCase();
    errChips.forEach((chip) => {
      chip.classList.toggle("is-active", norm !== "" && chip.dataset.errQuery.toLowerCase() === norm);
    });
    renderErrorList(currentGuidePlatform, currentErrorQuery);
  }
  if (errSearchInput) {
    errSearchInput.addEventListener("input", (e) => setErrorFilter(e.target.value));
  }
  if (errSearchClear) {
    errSearchClear.addEventListener("click", () => setErrorFilter(""));
  }
  errChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const next = chip.classList.contains("is-active") ? "" : chip.dataset.errQuery;
      setErrorFilter(next);
    });
  });

  // Demo interativa PT-BR na seção #novidades
  const ptDemoToggle = document.getElementById("ptDemoToggle");
  if (ptDemoToggle) {
    ptDemoToggle.addEventListener("click", () => {
      const nextOn = !ptDemoToggle.classList.contains("is-on");
      ptDemoToggle.classList.toggle("is-on", nextOn);
      ptDemoToggle.setAttribute("aria-pressed", String(nextOn));
      ptDemoToggle.textContent = nextOn ? "PT-BR Ativado" : "Original (EN)";
      const c1 = document.getElementById("ptDemoChip1");
      const t1 = document.getElementById("ptDemoTitle1");
      const s1 = document.getElementById("ptDemoSub1");
      const c2 = document.getElementById("ptDemoChip2");
      const t2 = document.getElementById("ptDemoTitle2");
      const s2 = document.getElementById("ptDemoSub2");
      if (c1) c1.textContent = nextOn ? "BR" : "EN";
      if (t1) t1.textContent = nextOn ? "Vingadores: Ultimato" : "Avengers: Endgame";
      if (s1) s1.textContent = nextOn ? "Pôster & título em português" : "Pôster & título original";
      if (c2) c2.textContent = nextOn ? "BR" : "EN";
      if (t2) t2.textContent = nextOn ? "O Espetacular Homem-Aranha" : "The Amazing Spider-Man";
      if (s2) s2.textContent = nextOn ? "Séries, filmes e animes" : "Catálogo no idioma original";
    });
  }

  // Cartões clicáveis de dispositivos pulam para Download + selecionam aba
  document.querySelectorAll("[data-jump-platform]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.jumpPlatform;
      if (target) selectPlatform(target);
      const sec = document.getElementById("baixar");
      if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // 3. Toast de notificação
  const toastEl = document.getElementById("toast");
  const toastText = document.getElementById("toastText");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl || !toastText) return;
    toastText.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  // 5. Menu Mobile
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const open = !mobileDrawer.hidden;
      mobileDrawer.hidden = open;
      menuToggle.setAttribute("aria-expanded", String(!open));
    });
    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.hidden = true;
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 6. Guia Interativo YouTube (Celular vs TV)
  const ytStep2Title = document.getElementById("ytStep2Title");
  const ytStep2Desc = document.getElementById("ytStep2Desc");
  const miniUiTrigger = document.getElementById("miniUiTrigger");
  document.querySelectorAll("[data-yt-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.ytMode;
      document.querySelectorAll("[data-yt-mode]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      if (mode === "tv") {
        if (ytStep2Title) ytStep2Title.textContent = "Navegue na barra superior até YouTube";
        if (ytStep2Desc) ytStep2Desc.textContent = "No Fire Stick ou Android TV, use a seta para cima até o menu do topo e selecione YouTube.";
        if (miniUiTrigger) miniUiTrigger.textContent = "▶ Barra Superior · YouTube";
      } else {
        if (ytStep2Title) ytStep2Title.textContent = "Olhe a barra superior no topo";
        if (ytStep2Desc) ytStep2Desc.textContent = "No celular Android e no iPhone, o botão YouTube fica logo ao lado de Minha lista.";
        if (miniUiTrigger) miniUiTrigger.textContent = "▶ YouTube";
      }
    });
  });

  // 7. Central de Download & QR Code Dinâmico
  const dlBadge = document.getElementById("dlBadge");
  const dlSize = document.getElementById("dlSize");
  const dlTitle = document.getElementById("dlTitle");
  const dlDesc = document.getElementById("dlDesc");
  const dlMainBtn = document.getElementById("dlMainBtn");
  const dlMainBtnLabel = document.getElementById("dlMainBtnLabel");
  const dlVariants = document.getElementById("dlVariants");
  const dlSteps = document.getElementById("dlSteps");
  const dlQrImg = document.getElementById("dlQrImg");
  const dlQrTitle = document.getElementById("dlQrTitle");
  const dlQrSub = document.getElementById("dlQrSub");
  const qrSwitch = document.getElementById("qrSwitch");

  function selectPlatform(key) {
    const data = DOWNLOADS[key];
    if (!data) return;
    activeDownloadPlatform = key;
    document.querySelectorAll(".dl-tab").forEach((t) => {
      const active = t.dataset.platform === key;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });

    if (dlBadge) dlBadge.textContent = data.badge;
    if (dlSize) dlSize.textContent = data.size;
    if (dlTitle) dlTitle.textContent = data.title;
    if (dlDesc) dlDesc.textContent = data.desc;
    if (dlMainBtn) dlMainBtn.href = data.mainUrl;
    if (dlMainBtnLabel) dlMainBtnLabel.textContent = data.mainLabel;

    if (dlVariants) {
      dlVariants.innerHTML = "";
      data.variants.forEach((v) => {
        const a = document.createElement("a");
        a.className = "variant-link";
        a.href = v.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = `↓ ${v.label}`;
        dlVariants.appendChild(a);
      });
    }

    const dlArchNote = document.getElementById("dlArchNote");
    if (dlArchNote) dlArchNote.hidden = !["android", "androidtv", "firestick"].includes(key);

    const dlWinNote = document.getElementById("dlWinNote");
    if (dlWinNote) dlWinNote.hidden = key !== "windows";

    // Alternativa: versão anterior (se a atual der problema, a pessoa volta para ela e espera a correção)
    const prevBox = document.getElementById("dlPrev");
    if (prevBox) {
      const p = data.previous;
      prevBox.hidden = !(p && p.url);
      if (p && p.url) {
        const pv = document.getElementById("dlPrevVersion");
        const pb = document.getElementById("dlPrevBtn");
        const pl = document.getElementById("dlPrevLabel");
        const pn = document.getElementById("dlPrevNote");
        if (pv) pv.textContent = p.version;
        if (pb) pb.href = p.url;
        if (pl) pl.textContent = `Baixar versão anterior ${p.version}`;
        if (pn) pn.innerHTML = p.note || "";
      }
    }

    if (dlSteps) {
      dlSteps.innerHTML = data.steps.map((s) => `<li>${s}</li>`).join("");
    }

    if (dlQrImg) dlQrImg.src = data.qr;
    if (dlQrTitle) dlQrTitle.textContent = data.qrTitle;
    if (dlQrSub) dlQrSub.textContent = data.qrSub;
    if (qrSwitch) qrSwitch.style.display = data.showQrSwitch ? "flex" : "none";

    // Mantém o guia visual sincronizado com a plataforma escolhida na área de download
    renderGuide(key, currentIosMethod);
  }

  document.querySelectorAll(".dl-tab").forEach((tab) => {
    tab.addEventListener("click", () => selectPlatform(tab.dataset.platform));
  });

  document.querySelectorAll(".qr-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".qr-pill").forEach((p) => p.classList.remove("is-active"));
      pill.classList.add("is-active");
      if (dlQrImg) dlQrImg.src = pill.dataset.qr;
      if (dlQrTitle) dlQrTitle.textContent = pill.dataset.qrTitle;
      if (dlQrSub) dlQrSub.textContent = pill.dataset.qrSub;
    });
  });

  // 8. Guia Visual Passo a Passo + Solução de Erros
  const iphoneMethodTabs = document.getElementById("iphoneMethodTabs");
  const guideSummary = document.getElementById("guideSummary");
  const guideStepsGrid = document.getElementById("guideStepsGrid");
  const troubleshootTitle = document.getElementById("troubleshootTitle");
  const errorCountPill = document.getElementById("errorCountPill");
  const errorList = document.getElementById("errorList");

  function buildMockHtml(mock) {
    if (!mock) return "";
    const rowsHtml = (mock.rows || [])
      .map((r) => {
        const toggleHtml = r.toggle !== undefined ? `<span class="mock-toggle ${r.toggle ? "is-on" : ""}" aria-hidden="true"></span>` : "";
        return `<div class="mock-row ${r.target ? "is-target" : ""}"><span>${r.label}</span>${toggleHtml}</div>`;
      })
      .join("");
    const actionsHtml = (mock.actions || []).length
      ? `<div class="mock-actions">${mock.actions
          .map((a) => {
            let cls = "mock-btn";
            if (a.type === "target") cls += " is-target";
            else if (a.type === "link") cls += " is-link-target";
            else if (a.type === "vpn") cls += " is-vpn-on";
            return `<span class="${cls}">${a.label}</span>`;
          })
          .join("")}</div>`
      : "";
    const hintHtml = mock.hint ? `<div class="mock-hint">👆 ${mock.hint}</div>` : "";

    return `
      <div class="ui-mock ${mock.smartscreen ? "mock-smartscreen" : ""}" aria-hidden="true">
        <div class="mock-head">
          <span>${mock.head}</span>
          <span class="mock-dots"><i></i><i></i><i></i></span>
        </div>
        <div class="mock-body">
          ${rowsHtml}
          ${actionsHtml}
          ${hintHtml}
        </div>
      </div>
    `;
  }


  document.querySelectorAll(".guide-tab").forEach((tab) => {
    tab.addEventListener("click", () => renderGuide(tab.dataset.guide, currentIosMethod));
  });

  document.querySelectorAll(".guide-subtab").forEach((sub) => {
    sub.addEventListener("click", () => renderGuide("iphone", sub.dataset.iosMethod));
  });

  selectPlatform("android");

  // 8.6 Sincronização automática das últimas releases do GitHub (/api/releases + fallback GitHub REST)
  function applyReleaseManifest(manifest) {
    if (!manifest || !manifest.assets) return;
    const mv = String(manifest.mobileVersion || "2.3.4");
    const wv = String(manifest.windowsVersion || "2.4.6");
    const a = manifest.assets;
    const iv = String(manifest.iosVersion || (String(a.iphone?.file || "").match(/\d+\.\d+\.\d+/) || [])[0] || "2.3.2");

    if (a.androidUniversal) {
      DOWNLOADS.android.badge = `● Versão ${mv}`;
      DOWNLOADS.android.size = `APK Universal (32 e 64 bits) · ${a.androidUniversal.sizeMb} MB`;
      DOWNLOADS.android.mainUrl = a.androidUniversal.url;
      DOWNLOADS.androidtv.badge = `● Versão ${mv}`;
      DOWNLOADS.androidtv.size = `APK Universal (32 e 64 bits) · ${a.androidUniversal.sizeMb} MB`;
      DOWNLOADS.androidtv.mainUrl = a.androidUniversal.url;
      DOWNLOADS.androidtv.qrTitle = `QR Code · Android TV / TV Box (${a.androidUniversal.sizeMb} MB)`;
      const androidVars = [];
      if (a.fireStick) {
        androidVars.push({
          label: `Versão 32 bits Leve (${a.fireStick.sizeMb} MB) · celulares antigos e TV Box 32 bits`,
          url: a.fireStick.url
        });
      }
      if (a.androidArm64) {
        androidVars.push({
          label: `Versão 64 bits Leve / ARM64 (${a.androidArm64.sizeMb} MB) · só celulares novos`,
          url: a.androidArm64.url
        });
      }
      if (androidVars.length) DOWNLOADS.android.variants = androidVars;
    }
    if (a.fireStick) {
      DOWNLOADS.firestick.badge = `● Versão ${mv}`;
      DOWNLOADS.firestick.size = `APK 32 bits Leve · ${a.fireStick.sizeMb} MB`;
      DOWNLOADS.firestick.mainUrl = a.fireStick.url;
      DOWNLOADS.firestick.qrTitle = `QR Code · 32 bits Leve (${a.fireStick.sizeMb} MB)`;
      DOWNLOADS.androidtv.variants = [{
        label: `Versão 32 bits Leve (${a.fireStick.sizeMb} MB) · TV Box e Android TV 32 bits`,
        url: a.fireStick.url
      }];
      if (a.androidUniversal) {
        DOWNLOADS.firestick.variants = [{
          label: `Versão Universal — 32 e 64 bits (${a.androidUniversal.sizeMb} MB)`,
          url: a.androidUniversal.url
        }];
      }
    }
    if (a.windowsInstaller) {
      DOWNLOADS.windows.badge = `● Versão ${wv}`;
      DOWNLOADS.windows.size = `Instalador Universal · ${a.windowsInstaller.sizeMb} MB`;
      DOWNLOADS.windows.mainUrl = a.windowsInstaller.url;
      const wFile = a.windowsInstaller.file || `Instalar-Lume-TV-${wv}.exe`;
      DOWNLOADS.windows.steps[0] = `Baixe e execute o arquivo <code>${wFile}</code>.`;
      const wVars = [];
      if (a.windowsPortable64) wVars.push({ label: `Portátil x64 (${a.windowsPortable64.sizeMb} MB)`, url: a.windowsPortable64.url });
      if (a.windowsPortable32) wVars.push({ label: `Portátil Win7 32-bit (${a.windowsPortable32.sizeMb} MB)`, url: a.windowsPortable32.url });
      if (wVars.length) DOWNLOADS.windows.variants = wVars;
    }
    if (a.iphone) {
      DOWNLOADS.iphone.badge = `● Versão ${iv}`;
      DOWNLOADS.iphone.size = `Pacote iOS (.ipa) · ${a.iphone.sizeMb} MB`;
      DOWNLOADS.iphone.mainUrl = a.iphone.url;
      DOWNLOADS.iphone.steps[0] = `Baixe o arquivo oficial <code>${a.iphone.file || `Lume-TV-${iv}-iPhone.ipa`}</code> pelo Safari e salve em <strong>Arquivos</strong>.`;
    }

    document.querySelectorAll("[data-mobile-version]").forEach((el) => { el.textContent = mv; });
    document.querySelectorAll("[data-windows-version]").forEach((el) => { el.textContent = wv; });
    document.querySelectorAll("[data-ios-version]").forEach((el) => { el.textContent = iv; });
    const pill = document.getElementById("dlSyncPill");
    if (pill) pill.textContent = `✓ GitHub v${mv} · Win v${wv}`;
    selectPlatform(activeDownloadPlatform);
  }

  (async () => {
    try {
      const res = await fetch("/api/releases", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (data && data.assets) {
          applyReleaseManifest(data);
          // a função do site esbarrou no limite do GitHub e devolveu o reserva: tenta direto pelo navegador
          if (data.source === "github") return;
        }
      }
    } catch (_) {}

    try {
      const ghRes = await fetch("https://api.github.com/repos/Drill23/lume-tv-atualizacoes/releases?per_page=15");
      if (!ghRes.ok) return;
      const list = await ghRes.json();
      if (!Array.isArray(list)) return;
      const mRel = list.find((r) => !r.draft && !r.prerelease && /^v(\d+\.\d+\.\d+)$/.test(String(r.tag_name || "")));
      const wRel = list.find((r) => !r.draft && !r.prerelease && /^windows-v(\d+\.\d+\.\d+)$/.test(String(r.tag_name || "")));
      const mb = (bytes, fb) => (Number.isFinite(bytes) && bytes > 0) ? (bytes / (1024 * 1024)).toFixed(1).replace(".", ",") : fb;
      const pick = (rel, re) => (Array.isArray(rel?.assets) ? rel.assets.find((x) => re.test(String(x?.name || ""))) : null);
      const mv = mRel ? String(mRel.tag_name).replace(/^v/, "") : "2.3.4";
      const wv = wRel ? String(wRel.tag_name).replace(/^windows-v/, "") : "2.4.6";
      const aUni = pick(mRel, /^Lume-TV-(?:\d+\.\d+\.\d+-)?Android\.apk$/i);
      const aArm = pick(mRel, /^Lume-TV-(?:\d+\.\d+\.\d+-)?ARM64\.apk$/i);
      const aFs = pick(mRel, /^Lume-TV-(?:\d+\.\d+\.\d+-)?FireStick\.apk$/i);
      const aIos = pick(mRel, /^Lume-TV-(?:\d+\.\d+\.\d+-)?iPhone\.ipa$/i);
      const wExe = pick(wRel, /^Instalar-Lume-TV-.*\.exe$/i);
      const wZip64 = pick(wRel, /^LumeTV-.*-Win64\.zip$/i);
      const wZip32 = pick(wRel, /^LumeTV-.*-Win7-x86\.zip$/i);
      applyReleaseManifest({
        mobileVersion: mv,
        windowsVersion: wv,
        assets: {
          androidUniversal: { url: aUni?.browser_download_url || DOWNLOADS.android.mainUrl, sizeMb: mb(aUni?.size, "49,3") },
          androidArm64: { url: aArm?.browser_download_url || DOWNLOADS.android.variants[1]?.url || "https://github.com/Drill23/lume-tv-atualizacoes/releases/download/v2.3.4/Lume-TV-ARM64.apk", sizeMb: mb(aArm?.size, "25,4") },
          fireStick: { url: aFs?.browser_download_url || DOWNLOADS.firestick.mainUrl, sizeMb: mb(aFs?.size, "25,9") },
          iphone: { url: aIos?.browser_download_url || DOWNLOADS.iphone.mainUrl, file: aIos?.name, sizeMb: mb(aIos?.size, "46,4") },
          windowsInstaller: { url: wExe?.browser_download_url || DOWNLOADS.windows.mainUrl, file: wExe?.name || `Instalar-Lume-TV-${wv}.exe`, sizeMb: mb(wExe?.size, "95,2") },
          windowsPortable64: { url: wZip64?.browser_download_url || DOWNLOADS.windows.variants[0].url, sizeMb: mb(wZip64?.size, "63,9") },
          windowsPortable32: { url: wZip32?.browser_download_url || DOWNLOADS.windows.variants[1].url, sizeMb: mb(wZip32?.size, "59,8") }
        }
      });
    } catch (_) {}
  })();

  // 8.7 Progresso de leitura, navbar dinâmica e foco inteligente (TV D-Pad + teclado)
  const navbarEl = document.getElementById("navbar");
  const scrollBar = document.getElementById("scrollProgress");
  let scrollTicking = false;
  const updateScrollFx = () => {
    scrollTicking = false;
    const y = window.scrollY || window.pageYOffset || 0;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (scrollBar) scrollBar.style.setProperty("--scroll-p", Math.min(1, Math.max(0, y / max)).toFixed(4));
    if (navbarEl) navbarEl.classList.toggle("is-scrolled", y > 24);
  };
  window.addEventListener("scroll", () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(updateScrollFx);
    }
  }, { passive: true });
  updateScrollFx();

  document.addEventListener("focusin", (e) => {
    const el = e.target;
    if (!(el instanceof Element)) return;
    if (typeof el.matches === "function" && el.matches(":focus-visible")) {
      el.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
    }
    const card = el.closest(".spotlight-card");
    if (card) {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${Math.round(r.width * 0.5)}px`);
      card.style.setProperty("--my", `${Math.round(r.height * 0.35)}px`);
    }
  });

  // 9. Brilho reativo no Hero (Notebook + iPhone) ao mover e aproximar do centro dos ícones Play
  const heroStage = document.querySelector(".hero-stage");
  const heroDeviceRender = document.querySelector(".hero-device-render");
  const reducedMotionQuery = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
  if (heroStage && heroDeviceRender && !(reducedMotionQuery && reducedMotionQuery.matches)) {
    const updateHeroGlow = (e) => {
      const rect = heroDeviceRender.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));

      // Centros relativos do botão Play no notebook (52%, 47%) e no iPhone (77%, 58%)
      const dNotebook = Math.hypot((nx - 0.52) * 1.15, ny - 0.47);
      const dIphone = Math.hypot((nx - 0.77) * 1.15, ny - 0.58);
      const d = Math.min(dNotebook, dIphone);
      const prox = Math.pow(Math.max(0, 1 - d / 0.32), 1.6);

      heroStage.classList.add("is-hovering");
      heroStage.style.setProperty("--hx", `${(nx * 100).toFixed(2)}%`);
      heroStage.style.setProperty("--hy", `${(ny * 100).toFixed(2)}%`);
      heroStage.style.setProperty("--hover", "1");
      heroStage.style.setProperty("--prox", prox.toFixed(3));
    };

    const resetHeroGlow = () => {
      heroStage.classList.remove("is-hovering");
      heroStage.style.setProperty("--hx", "52%");
      heroStage.style.setProperty("--hy", "47%");
      heroStage.style.setProperty("--hover", "0");
      heroStage.style.setProperty("--prox", "0");
    };

    heroDeviceRender.addEventListener("pointerenter", updateHeroGlow);
    heroDeviceRender.addEventListener("pointermove", updateHeroGlow);
    heroDeviceRender.addEventListener("pointerleave", resetHeroGlow);
  }

  // 9.1 Spotlight especular nos cards Bento e áreas do player
  document.querySelectorAll(".spotlight-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });

  // 10. FAQ Accordion
  document.querySelectorAll(".faq-item").forEach((item) => {
    const btn = item.querySelector(".faq-q");
    const ans = item.querySelector(".faq-a");
    if (!btn || !ans) return;
    btn.addEventListener("click", () => {
      const willOpen = ans.hidden;
      ans.hidden = !willOpen;
      item.classList.toggle("is-open", willOpen);
      btn.setAttribute("aria-expanded", String(willOpen));
    });
  });

  // 11. Reveal on Scroll (com atraso progressivo em grupos)
  const reveals = document.querySelectorAll(".reveal");
  document.querySelectorAll(".v2-showcase-grid, .player-areas-grid, .devices-grid, .bento-grid").forEach((grid) => {
    Array.from(grid.querySelectorAll(".reveal")).forEach((el, idx) => {
      el.style.setProperty("--stagger", String(idx % 6));
    });
  });

  // Destaca item ativo da navbar e ativa luz sutil acompanhando o ponteiro
  const navSectionLinks = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
  if ("IntersectionObserver" in window && navSectionLinks.length) {
    const secIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            const id = "#" + en.target.id;
            navSectionLinks.forEach((a) => a.classList.toggle("is-current", a.getAttribute("href") === id));
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    navSectionLinks.forEach((a) => {
      const target = document.querySelector(a.getAttribute("href"));
      if (target) secIo.observe(target);
    });
  }

  const ambientPointer = document.getElementById("ambientPointer");
  if (ambientPointer && window.matchMedia && window.matchMedia("(pointer: fine)").matches) {
    let px = "50%", py = "25%", rafPtr = 0;
    window.addEventListener("pointermove", (e) => {
      px = `${e.clientX}px`;
      py = `${e.clientY}px`;
      if (!rafPtr) {
        rafPtr = requestAnimationFrame(() => {
          rafPtr = 0;
          ambientPointer.style.setProperty("--cx", px);
          ambientPointer.style.setProperty("--cy", py);
        });
      }
    }, { passive: true });
  }
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // 12. Animação leve Cinema Prism no canvas de fundo (anéis orbitais + partículas suaves)
  const canvas = document.getElementById("prismCanvas");
  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (canvas && !reducedMotion) {
    const ctx = canvas.getContext("2d");
    let w = 0;
    let h = 0;
    let angle = 0;
    const sparks = Array.from({ length: 18 }, (_, i) => ({
      x: ((i * 73) % 100) / 100,
      y: ((i * 41) % 100) / 100,
      r: 0.9 + (i % 3) * 0.55,
      sp: 0.00018 + (i % 4) * 0.00009,
      a: 0.14 + (i % 3) * 0.08
    }));

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    function frame() {
      if (!ctx) return;
      ctx.clearRect(0, 0, w, h);
      const cx = w * 0.72;
      const cy = h * 0.24;
      const r = Math.min(w, h) * 0.34;

      angle += 0.0025;
      ctx.save();
      ctx.translate(cx, cy);

      // Anel orbital âmbar-coral
      ctx.rotate(angle);
      const g1 = ctx.createLinearGradient(-r, -r, r, r);
      g1.addColorStop(0, "rgba(255, 181, 71, 0.24)");
      g1.addColorStop(0.5, "rgba(255, 107, 107, 0.10)");
      g1.addColorStop(1, "rgba(255, 181, 71, 0)");
      ctx.strokeStyle = g1;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 1.45);
      ctx.stroke();

      // Anel contrarrotativo interno
      ctx.rotate(-angle * 2.1);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.09)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.72, 0.4, Math.PI * 1.6);
      ctx.stroke();
      ctx.restore();

      // Poeira luminosa discreta Cinema Prism
      for (const s of sparks) {
        s.y -= s.sp;
        if (s.y < -0.02) s.y = 1.02;
        ctx.fillStyle = `rgba(255, 200, 118, ${s.a})`;
        ctx.beginPath();
        ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
})();

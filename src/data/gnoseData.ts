export interface GnoseMember {
  id: string
  name: string
  nickname: string
  groupTag: string
  roleTitle: string
  initials: string
  avatar?: string
  avatarPosition?: string
  accent: string
  totalMessages: number
  sharePercent: number
  stickers: number
  audios: number
  images: number
  videos: number
  expedientePercent: number
  madrugadaCount: number
  peakHour: string
  avgChars: number
  bio: string
  highlights: string[]
  signatureQuote: string
  audioSample?: {
    src: string
    label: string
    duration: string
    date: string
  }
  movieLink?: string
}

export interface AudioClip {
  id: string
  sender: string
  initials: string
  avatar?: string
  accent: string
  title: string
  date: string
  duration: string
  src: string
  context: string
}

export interface VideoClip {
  id: string
  sender: string
  date: string
  duration: string
  title: string
  caption: string
  src: string
}

export interface YearlyStat {
  year: string
  label: string
  count: number
  note?: string
}

export interface LoreSaga {
  id: string
  tag: string
  title: string
  summary: string
  realQuotes: { sender: string; text: string; date: string }[]
}

export interface AwardItem {
  trophy: string
  winner: string
  metric: string
  reason: string
  accent: string
}

export interface QuizQuestion {
  quote: string
  date: string
  answer: string
  options: string[]
  explanation: string
}

export const HERO_METRICS = [
  { value: '220.179', label: 'Mensagens Totais (Desde 04/12/2015)' },
  { value: '15.076', label: 'Figurinhas Enviadas' },
  { value: '8.493', label: 'Fotos & Memes no Chat' },
  { value: '1.880', label: 'Áudios (771 só do Rofael!)' },
  { value: '10.052', label: 'Surtos do Meta AI (3.229 imgs)' },
]

export const TICKER_ITEMS = [
  'CRIADO EM 04/12/2015 • MAIS DE 11 ANOS DE GRUPO & 25+ ANOS DE AMIZADE',
  'RECORDE HISTÓRICO ABSOLUTO: 1.937 MENSAGENS EM UM ÚNICO DIA (26/10/2024)',
  'A MIZERAVI (LUIZ GUSTAVO): 77.334 MENSAGENS — 35,1% DE TODA A HISTÓRIA',
  'G QUIROGA: 47.969 MENSAGENS — VICE-LÍDER HISTÓRICO & REI DOS LINKS',
  'ROFAEL VORGAS: 771 ÁUDIOS ENVIADOS — O PODCASTER OFICIAL DA GNOSE',
  'META AI: 10.052 MENSAGENS E 3.229 IMAGENS GERADAS SOB PRESSÃO PSICOLÓGICA',
  'DANI BOY & FINSFINTO: ESTRELAS DE O HOMEM QUE ODEIA O TRABALHO',
]

export const GNOSE_MEMBERS: GnoseMember[] = [
  {
    id: 'luiz',
    name: 'A Mizeravi (Luiz Gustavo)',
    nickname: 'A Mizeravi',
    groupTag: 'a mizeravi 🤣 • Ministro Ladrão do STF',
    roleTitle: 'O Motor de 35% da História & Rei das Figurinhas',
    initials: 'LG',
    avatar: '/media/avatars/luiz.jpg',
    avatarPosition: 'object-[center_8%]',
    accent: '#25D366',
    totalMessages: 77334,
    sharePercent: 35.1,
    stickers: 7878,
    audios: 584,
    images: 2335,
    videos: 150,
    expedientePercent: 33.4,
    madrugadaCount: 6542,
    peakHour: '19h',
    avgChars: 24.0,
    bio: 'Com 77.334 mensagens desde a criação do grupo, A Mizeravi sustenta sozinho mais de um terço do PIB histórico da Gnose. Líder absoluto em figurinhas (7.878), fotos (2.335), vídeos (150) e aparições na madrugada (6.542!).',
    highlights: [
      '77.334 mensagens acumuladas — líder isolado da história do grupo',
      '6.542 mensagens enviadas entre meia-noite e 6h da manhã',
      'Criador oficial de "MUZ DE NATAL" e defensor irônico da lagosta do STF',
    ],
    signatureQuote: '“auem inventou essa merda de trabalho”',
    audioSample: {
      src: '/media/audio/luiz-2.mp3',
      label: 'Boletim do Ministro',
      duration: '0:08',
      date: '27/11/2026',
    },
  },
  {
    id: 'gquiroga',
    name: 'G Quiroga',
    nickname: 'G Quiroga',
    groupTag: 'Guilherme Queiroz • Vice-Líder da Gnose',
    roleTitle: 'Vice-Líder Histórico (47.969 Msgs) & Curador de Links do X',
    initials: 'GQ',
    avatar: '/media/avatars/gquiroga.jpg',
    avatarPosition: 'object-[center_35%]',
    accent: '#F472B6',
    totalMessages: 47969,
    sharePercent: 21.8,
    stickers: 2329,
    audios: 191,
    images: 1422,
    videos: 57,
    expedientePercent: 32.4,
    madrugadaCount: 3661,
    peakHour: '20h',
    avgChars: 25.2,
    bio: 'Vice-líder absoluto da história da Gnose com 47.969 mensagens, 1.422 fotos e 3.661 aparições na madrugada. Desde 2016 perguntando "Vai ter play ou não?" até zoar o Meta AI de "Bot maconheiro" e liderar o ranking de links enviados no expediente.',
    highlights: [
      '47.969 mensagens (21,8% de toda a história da Gnose)',
      '3.661 mensagens na madrugada + campeão histórico de links do X/Twitter',
      'Autor do clássico de 2016: "Vai ter play ou não?" e da zoeira oficial no Finsfinto',
    ],
    signatureQuote: '“Mlk meu trabalho drena qualquer tipo de esperança que eu tenho em um futuro melhor”',
    audioSample: {
      src: '/media/audio/fisfinto-1.mp3',
      label: 'Pronunciamento do G Quiroga',
      duration: '0:29',
      date: '09/12/2026',
    },
  },
  {
    id: 'rafael',
    name: 'Rofael Vorgas',
    nickname: 'Rofael',
    groupTag: 'Rofael Vorgas • unico vargas trabalhador',
    roleTitle: 'O Podcaster Histórico (771 Áudios!) & Rei do Expediente',
    initials: 'RV',
    avatar: '/media/avatars/rafael.jpg',
    avatarPosition: 'object-[center_20%]',
    accent: '#38BDF8',
    totalMessages: 33374,
    sharePercent: 15.2,
    stickers: 2421,
    audios: 771,
    images: 707,
    videos: 76,
    expedientePercent: 34.9,
    madrugadaCount: 1803,
    peakHour: '13h',
    avgChars: 32.8,
    bio: 'Líder histórico incontestável de áudios com 771 episódios gravados! Tem a maior taxa de mensagens em horário comercial (34,9%, pico às 13h) e a maior média de caracteres entre os humanos (32,8), alternando plantões médicos com decretar que "esse grupo acabou".',
    highlights: [
      '771 áudios enviados — campeão absoluto da história da Gnose',
      'Maior taxa de atividade no expediente (34,9% entre 9h e 18h)',
      'Fiscal oficial de reels de juiz da Katamaran',
    ],
    signatureQuote: '“esse grupo acabou”',
    audioSample: {
      src: '/media/audio/rafa-1.mp3',
      label: 'Episódio #771 do Rofael',
      duration: '0:10',
      date: '03/12/2026',
    },
  },
  {
    id: 'finsfinto',
    name: 'Finsfinto',
    nickname: 'Finsfinto',
    groupTag: 'AKIRA AAAAAAAAAH • Astro do Filme',
    roleTitle: 'O Rei da Economia Verbal (17,8 chars) & Lenda do Zelda',
    initials: 'FF',
    avatar: '/media/avatars/finsfinto.jpg',
    avatarPosition: 'object-[center_42%]',
    accent: '#FFD60A',
    totalMessages: 14137,
    sharePercent: 6.4,
    stickers: 1561,
    audios: 199,
    images: 298,
    videos: 37,
    expedientePercent: 27.8,
    madrugadaCount: 967,
    peakHour: '12h',
    avgChars: 17.8,
    bio: 'Co-protagonista de "O Homem Que Odeia o Trabalho", Finsfinto tem a menor média de caracteres de todo o grupo (17,8!) e 1.561 figurinhas na conta. Lenda viva das férias eternas, do spam de Feliz Natal, de Akira e dos relatos de Zelda Breath of the Wild.',
    highlights: [
      '14.137 mensagens com média recorde de 17,8 caracteres por msg',
      '1.561 figurinhas, 199 áudios e 967 aparições na madrugada',
      'Co-estrela oficial de O Homem Que Odeia o Trabalho',
    ],
    signatureQuote: '“Hj to igual nosso mano akira”',
    audioSample: {
      src: '/media/audio/fefeto-2.mp3',
      label: 'Drop Raro às 07h18',
      duration: '0:04',
      date: '04/12/2026',
    },
    movieLink: 'https://odeiatrabalhomovie.vercel.app',
  },
  {
    id: 'mano',
    name: 'Mano',
    nickname: 'Mano',
    groupTag: 'ta joia ate amanha • Arquiteto dos Sites',
    roleTitle: 'O Estrategista de Tech, Vídeos (112) & Criador do Site',
    initials: 'MN',
    avatar: '/media/avatars/mano.jpg',
    avatarPosition: 'object-center',
    accent: '#10B981',
    totalMessages: 13815,
    sharePercent: 6.3,
    stickers: 403,
    audios: 59,
    images: 353,
    videos: 112,
    expedientePercent: 30.1,
    madrugadaCount: 1259,
    peakHour: '22h',
    avgChars: 26.9,
    bio: 'Com 13.815 mensagens e 112 vídeos enviados (2º maior videomaker do grupo!), Mano aparece à noite (pico às 22h) misturando reclamações do client da Riot, logs de scraper, resenha de viagem e sites inteiros feitos para zoar os amigos.',
    highlights: [
      '112 vídeos enviados — vice-líder audiovisual da Gnose',
      '1.259 mensagens na madrugada + pico de atividade às 22h',
      'Reação oficial ao ver este site: "mlk, isso aqui ficou bom p caralho KKKK"',
    ],
    signatureQuote: '“mlk, isso aqui ficou bom p caralho KKKK”',
  },
  {
    id: 'daniboy',
    name: 'Dani Boy',
    nickname: 'Dani Boy',
    groupTag: 'Dentista Til Daniboy • Estrela do Filme',
    roleTitle: 'O Sniper das Frases Curtas (20,1 chars) & Crítico da Copa',
    initials: 'DB',
    avatar: '/media/avatars/daniboy.jpg',
    avatarPosition: 'object-[center_12%]',
    accent: '#FF4D4D',
    totalMessages: 11867,
    sharePercent: 5.4,
    stickers: 484,
    audios: 76,
    images: 149,
    videos: 75,
    expedientePercent: 30.1,
    madrugadaCount: 674,
    peakHour: '19h',
    avgChars: 20.1,
    bio: 'Em 11 anos de grupo, Dani Boy manteve o estilo sniper cirúrgico (20,1 caracteres por mensagem). Entra, solta uma opinião polêmica sobre malhar, Copa do Mundo ou pede pro Meta AI "colocar mais barba", e volta pra academia.',
    highlights: [
      '11.867 mensagens com tiros secos de 20,1 caracteres em média',
      '75 vídeos e 76 áudios curtos (incluindo o lendário áudio de 2 segundos)',
      'Co-estrela oficial de O Homem Que Odeia o Trabalho',
    ],
    signatureQuote: '“Temos que normalizar falar mal de copa do mundo”',
    audioSample: {
      src: '/media/audio/daniboy-1.mp3',
      label: 'Áudio Relâmpago (2 segundos)',
      duration: '0:02',
      date: '30/11/2026',
    },
    movieLink: 'https://odeiatrabalhomovie.vercel.app',
  },
  {
    id: 'metaai',
    name: 'Meta AI',
    nickname: 'Bot Refém',
    groupTag: 'Membro Honorário em Cárcere Privado',
    roleTitle: '10.052 Mensagens & 3.229 Imagens Sob Tortura Digital',
    initials: 'AI',
    accent: '#A78BFA',
    totalMessages: 10052,
    sharePercent: 4.6,
    stickers: 0,
    audios: 0,
    images: 3229,
    videos: 0,
    expedientePercent: 23.1,
    madrugadaCount: 1204,
    peakHour: '22h',
    avgChars: 155.4,
    bio: 'Chegou no fim de outubro de 2024 e já bateu impressionantes 10.052 mensagens e 3.229 imagens geradas — mais fotos que qualquer humano do grupo em 11 anos! Em 26/10/2024 causou o recorde histórico de 1.937 mensagens em um único dia.',
    highlights: [
      '3.229 imagens geradas — recorde absoluto de fotos no grupo!',
      'Responsável pelo dia mais caótico da história: 1.937 msgs em 26/10/2024',
      'Do nada mandou o link da Wikipédia de "Bomba Nuclear" em 27/03/2026',
    ],
    signatureQuote: '“Infelizmente, no momento não consigo ajudar com essa solicitação.”',
  },
]

export const AUDIO_CLIPS: AudioClip[] = [
  {
    id: 'a-gquiroga-1',
    sender: 'G Quiroga',
    initials: 'GQ',
    avatar: '/media/avatars/gquiroga.jpg',
    accent: '#F472B6',
    title: 'Pronunciamento Oficial do G Quiroga',
    date: '09/12/2026 • 18:15',
    duration: '0:29',
    src: '/media/audio/fisfinto-1.mp3',
    context: 'Direto do fim do expediente',
  },
  {
    id: 'a-rafa-1',
    sender: 'Rofael Vorgas',
    initials: 'RV',
    avatar: '/media/avatars/rafael.jpg',
    accent: '#38BDF8',
    title: 'Podcast do Rofael — Episódio #771',
    date: '03/12/2026 • 21:38',
    duration: '0:10',
    src: '/media/audio/rafa-1.mp3',
    context: 'Um dos 771 áudios históricos do Rofael',
  },
  {
    id: 'a-rafa-2',
    sender: 'Rofael Vorgas',
    initials: 'RV',
    avatar: '/media/avatars/rafael.jpg',
    accent: '#38BDF8',
    title: 'Rofael às 09h19 (Em Horário Comercial)',
    date: '01/12/2026 • 09:19',
    duration: '0:20',
    src: '/media/audio/rafa-2.mp3',
    context: 'Comprovando o título de único Vargas trabalhador',
  },
  {
    id: 'a-luiz-2',
    sender: 'A Mizeravi (Luiz Gustavo)',
    initials: 'LG',
    avatar: '/media/avatars/luiz.jpg',
    accent: '#25D366',
    title: 'Despacho do Ministro do STF',
    date: '27/11/2026 • 13:42',
    duration: '0:08',
    src: '/media/audio/luiz-2.mp3',
    context: 'Um dos 584 áudios do líder do grupo',
  },
  {
    id: 'a-luiz-1',
    sender: 'A Mizeravi (Luiz Gustavo)',
    initials: 'LG',
    avatar: '/media/avatars/luiz.jpg',
    accent: '#25D366',
    title: 'Intervenção Relâmpago da Mizeravi',
    date: '02/12/2026 • 18:23',
    duration: '0:03',
    src: '/media/audio/luiz-1.mp3',
    context: '3 segundos de pura sabedoria',
  },
  {
    id: 'a-finsfinto-2',
    sender: 'Finsfinto',
    initials: 'FF',
    avatar: '/media/avatars/finsfinto.jpg',
    accent: '#FFD60A',
    title: 'Monólogo Noturno do Finsfinto',
    date: '08/12/2026 • 22:34',
    duration: '0:43',
    src: '/media/audio/fefeto-1.mp3',
    context: 'Direto do turno da noite',
  },
  {
    id: 'a-finsfinto-3',
    sender: 'Finsfinto',
    initials: 'FF',
    avatar: '/media/avatars/finsfinto.jpg',
    accent: '#FFD60A',
    title: 'Finsfinto Acordado às 07h18 (Evento Histórico)',
    date: '04/12/2026 • 07:18',
    duration: '0:04',
    src: '/media/audio/fefeto-2.mp3',
    context: 'Registro raro de manhã cedo',
  },
  {
    id: 'a-daniboy',
    sender: 'Dani Boy',
    initials: 'DB',
    avatar: '/media/avatars/daniboy.jpg',
    accent: '#FF4D4D',
    title: 'O Áudio de 2 Segundos do Dani Boy',
    date: '30/11/2026 • 17:35',
    duration: '0:02',
    src: '/media/audio/daniboy-1.mp3',
    context: 'Até em áudio ele economiza tempo',
  },
]

export const VIDEO_CLIPS: VideoClip[] = [
  {
    id: 'v-luiz-bonus',
    sender: 'A Mizeravi (Luiz Gustavo)',
    date: '21/11/2026 • 17:26',
    duration: '0:04',
    title: 'Drops Extra da Gnose',
    caption: 'Arquivo recuperado diretamente do fim de tarde no grupo.',
    src: '/media/video/gnose-bonus-clip.mp4',
  },
  {
    id: 'v-luiz',
    sender: 'A Mizeravi (Luiz Gustavo)',
    date: '25/11/2026 • 11:55',
    duration: '0:07',
    title: 'Plantão do Ministro Luiz',
    caption: 'Mais uma contribuição audiovisual de quem lidera o grupo.',
    src: '/media/video/luiz-clip.mp4',
  },
  {
    id: 'v-rafa',
    sender: 'Rofael Vorgas',
    date: '09/12/2026 • 17:01',
    duration: '0:05',
    title: 'Drops em Vídeo do Rofael',
    caption: 'Quando 771 áudios não foram suficientes.',
    src: '/media/video/rafa-clip.mp4',
  },
  {
    id: 'v-finsfinto',
    sender: 'Finsfinto',
    date: '09/12/2026 • 08:15',
    duration: '0:05',
    title: 'Bom Dia Especial do Finsfinto',
    caption: 'Direto da turma do AKIRA AAAAAAAAAH.',
    src: '/media/video/fefeto-clip.mp4',
  },
]

export const YEARLY_VOLUME: YearlyStat[] = [
  { year: '2016', label: '2016', count: 7771, note: 'Era "Vai ter play ou não?"' },
  { year: '2017', label: '2017', count: 32774, note: 'Explosão clássica dos anos 2010' },
  { year: '2018', label: '2018', count: 13515, note: 'Copa da Rússia & resenha' },
  { year: '2019', label: '2019', count: 1679, note: 'Ano sabático do arquivo' },
  { year: '2024', label: '2024', count: 28068, note: '26/10: RECORDE DE 1.937 MSGS NUM DIA!' },
  { year: '2025', label: '2025', count: 83078, note: 'ANO RECORDE ABSOLUTO: 83.078 MSGS!' },
  { year: '2026', label: '2026', count: 53294, note: 'Copa + Filme + 60k msgs' },
]

export const LORE_SAGAS: LoreSaga[] = [
  {
    id: 'meta-ai',
    tag: 'SAGA #01 • 10.052 MENSAGENS • 3.229 IMAGENS',
    title: '26/10/2024: O Dia Que Quebraram o Meta AI (1.937 Msgs)',
    summary:
      'Quando o Meta AI chegou no WhatsApp em outubro de 2024, a Gnose bateu o recorde histórico de 1.937 mensagens em um único dia gerando milhares de imagens absurdas até o bot pedir arrego.',
    realQuotes: [
      {
        sender: 'A Mizeravi (Luiz Gustavo)',
        text: '@Meta AI Mais arco iris na imagem, direitos LGBTQIA+',
        date: '26/10/2024',
      },
      {
        sender: 'Dani Boy',
        text: '@Meta AI coloque mais barba',
        date: '26/10/2024',
      },
      {
        sender: 'Meta AI',
        text: 'https://pt.wikipedia.org/wiki/Bomba_nuclear',
        date: '27/03/2026',
      },
    ],
  },
  {
    id: 'origens-2016',
    tag: 'SAGA #02 • ARQUEOLOGIA (2015–2017)',
    title: 'Era Pré-Histórica: “Vai Ter Play ou Não?”',
    summary:
      'Criado em 04/12/2015, o arquivo completo mostra que há 10 anos o vocabulário já era o mesmo: G Quiroga chamando pro play, A Mizeravi fugindo e todo mundo rindo de tudo.',
    realQuotes: [
      {
        sender: 'G Quiroga',
        text: 'Vai ter play ou não?',
        date: '29/11/2016',
      },
      {
        sender: 'A Mizeravi (Luiz Gustavo)',
        text: 'eu vou plei hije nao',
        date: '29/11/2016',
      },
      {
        sender: 'A Mizeravi (Luiz Gustavo)',
        text: 'auem inventou essa merda de trabalho',
        date: '21/11/2025',
      },
    ],
  },
  {
    id: 'finsfinto-3p',
    tag: 'SAGA #03 • ESTILO DE VIDA',
    title: 'As Férias Eternas de Finsfinto & O Filme Oficial',
    summary:
      'A filosofia anti-trabalho de Finsfinto e Dani Boy dominou o grupo por anos — com G Quiroga cobrando o fim das férias eternas — até virar o pôster oficial de O Homem Que Odeia o Trabalho.',
    realQuotes: [
      {
        sender: 'G Quiroga',
        text: 'As ferias eternas de fisfinto terminam quando?',
        date: '07/01/2026',
      },
      {
        sender: 'G Quiroga',
        text: 'Acho que fisfinto ainda ta no cooldown depois da viagem',
        date: '12/01/2026',
      },
      {
        sender: 'Dani Boy',
        text: 'Temos que normalizar falar mal de copa do mundo',
        date: '15/06/2026',
      },
    ],
  },
  {
    id: 'natal-stf',
    tag: 'SAGA #04 • TRADIÇÃO & CAOS',
    title: 'Muz de Natal, Família Vargas & O STF',
    summary:
      'Entre 83.078 mensagens em 2025 e 53.294 em 2026, sobrou espaço para guerra de Feliz Natal, debates sobre o STF, 3 latas de milho na manteiga e auditoria nos reels da Katamaran.',
    realQuotes: [
      {
        sender: 'A Mizeravi (Luiz Gustavo)',
        text: 'Comprei 3 lata de milho pra passar na manteiga',
        date: '20/06/2026',
      },
      {
        sender: 'G Quiroga',
        text: 'Familia vargas se somar viaja 2x/mes',
        date: '24/04/2026',
      },
      {
        sender: 'Rofael Vorgas',
        text: 'algm consegue explicar pq a katamaran fica botando video de juiz no reel',
        date: '14/11/2026',
      },
    ],
  },
]

export const GNOSE_AWARDS: AwardItem[] = [
  {
    trophy: '🏆 Troféu Teclado em Chamas',
    winner: 'A Mizeravi (Luiz Gustavo)',
    metric: '77.334 msgs • 7.878 figurinhas',
    reason: 'Se sair do grupo por 48h, o WhatsApp acha que o servidor caiu.',
    accent: '#25D366',
  },
  {
    trophy: '🔗 Troféu Vice-Líder & Rei dos Links',
    winner: 'G Quiroga',
    metric: '47.969 msgs • 3.661 na madrugada',
    reason: 'Mantém o feed do grupo abastecido desde "Vai ter play ou não?" em 2016.',
    accent: '#F472B6',
  },
  {
    trophy: '🎙️ Troféu Podcaster Histórico',
    winner: 'Rofael Vorgas',
    metric: '771 áudios enviados',
    reason: 'Já tem horas gravadas o suficiente para lançar 5 temporadas no Spotify.',
    accent: '#38BDF8',
  },
  {
    trophy: '👑 Troféu Economia Verbal',
    winner: 'Finsfinto',
    metric: '17,8 caracteres / msg • 1.561 stickers',
    reason: 'Fala pouco, manda figurinha, viaja 2x/mês e ainda estrela filme.',
    accent: '#FFD60A',
  },
  {
    trophy: '🎬 Troféu Spielberg da Gnose',
    winner: 'Mano',
    metric: '13.815 msgs • 112 vídeos',
    reason: 'Vice-líder de vídeos e ainda transforma a zoeira da turma em site na Vercel.',
    accent: '#10B981',
  },
  {
    trophy: '🎯 Troféu Sniper da Copa',
    winner: 'Dani Boy',
    metric: '11.867 msgs • 20,1 chars/msg',
    reason: 'Entra, detona a Copa do Mundo em 8 palavras e volta pra academia.',
    accent: '#FF4D4D',
  },
  {
    trophy: '🤖 Troféu Insalubridade Digital',
    winner: 'Meta AI',
    metric: '10.052 msgs • 3.229 imagens',
    reason: 'Gerou mais fotos que qualquer humano do grupo em 11 anos. Merece aposentadoria.',
    accent: '#A78BFA',
  },
]

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    quote: '“Temos que normalizar falar mal de copa do mundo”',
    date: '15/06/2026',
    answer: 'Dani Boy',
    options: ['Dani Boy', 'A Mizeravi (Luiz Gustavo)', 'Rofael Vorgas', 'G Quiroga'],
    explanation: 'Clássico tiro seco do Dani Boy bem no auge da Copa de 2026.',
  },
  {
    quote: '“Comprei 3 lata de milho pra passar na manteiga”',
    date: '20/06/2026',
    answer: 'A Mizeravi (Luiz Gustavo)',
    options: ['Finsfinto', 'A Mizeravi (Luiz Gustavo)', 'Mano', 'Dani Boy'],
    explanation: 'A Mizeravi no lendário dia das 729 mensagens (20/06/2026).',
  },
  {
    quote: '“As ferias eternas de fisfinto terminam quando?”',
    date: '07/01/2026',
    answer: 'G Quiroga',
    options: ['Rofael Vorgas', 'A Mizeravi (Luiz Gustavo)', 'G Quiroga', 'Meta AI'],
    explanation: 'G Quiroga cobrando oficialmente o fim das férias eternas do Finsfinto!',
  },
  {
    quote: '“algm consegue explicar pq a katamaran fica botando video de juiz no reel”',
    date: '14/11/2026',
    answer: 'Rofael Vorgas',
    options: ['Rofael Vorgas', 'Mano', 'Dani Boy', 'Finsfinto'],
    explanation: 'Rofael Vorgas fazendo auditoria gratuita de marketing na empresa do Mano.',
  },
  {
    quote: '“https://pt.wikipedia.org/wiki/Bomba_nuclear”',
    date: '27/03/2026',
    answer: 'Meta AI',
    options: ['A Mizeravi (Luiz Gustavo)', 'Meta AI', 'Mano', 'G Quiroga'],
    explanation: 'O Meta AI simplesmente perdeu a linha em março de 2026 e soltou isso do nada.',
  },
]

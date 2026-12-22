const address = 'Alameda Santos, 211, conjunto 1601 — São Paulo, SP'

export const site = {
  name: 'Thaís Quiropraxia',
  title: 'Thaís Bonfim Clemente | Quiropraxia em São Paulo',
  description:
    'Atendimento individual em quiropraxia com Thaís Bonfim Clemente, na Alameda Santos ou em domicílio em São Paulo. A primeira sessão inclui avaliação e tratamento.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://thaisquiropraxia.com.br',
  isLive: process.env.NEXT_PUBLIC_SITE_IS_LIVE === 'true',
  contact: {
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? '5511992969736',
    instagram:
      process.env.NEXT_PUBLIC_INSTAGRAM_URL ||
      'https://www.instagram.com/thais_quiropraxia/',
    dance: 'https://www.instagram.com/pauloethaisgafieira/',
    email: process.env.NEXT_PUBLIC_EMAIL || '',
    address,
    hours: '',
  },
  assets: {
    logo: '/images/logo-thais.jpeg',
    hero: '/images/ajuste-toracico.jpeg',
    techniques: '/images/ajuste-toracico-frente.jpeg',
    about: '/images/ajuste-cervical.jpeg',
  },
  hero: {
    name: 'Thaís Bonfim Clemente | ABQ-0695',
    // role: 'ABQ - 0695',
    title: 'Sua coluna cuidada com calma,',
    emphasis: 'para você não viver travando de novo.',
    text: 'Atendo você individualmente, no consultório ou na sua casa em São Paulo. Avalio seu corpo inteiro, trato a dor de agora e construo com você uma rotina de cuidado.',
    message:
      'Olá, Thaís! Quero agendar minha primeira sessão. Quais horários estão disponíveis?',
  },
  situations: [
    'Você acorda com o pescoço travado ou com dor nas costas ou na lombar.',
    'A dor melhora por alguns dias e depois volta do mesmo jeito.',
    'Depois de horas na posição sentada, dirigindo ou em pé, você sente o peso do dia no corpo.',
    'Já tentou remédio, massagem ou um ajuste rápido e o alívio durou pouco.',
    'Quer voltar a treinar, dançar e se movimentar sem medo de travar.',
  ],
  approach:
    'Se você chega em crise, entendo a vontade de destravar logo. Já na primeira sessão, cuido do que está doendo e avalio sua coluna, sua postura e como você se movimenta. A partir daí, decidimos como continuar.',
  services: [
    {
      icon: 'heart',
      title: 'Primeira sessão',
      description:
        'Reservamos de 1h a 1h30 para conversar sobre sua rotina, fazer uma avaliação completa e iniciar o tratamento.',
    },
    {
      icon: 'move',
      title: 'Plano de cuidado',
      description:
        'Explico o que observei na avaliação e proponho uma frequência de sessões. Combinamos os próximos passos de acordo com suas necessidades.',
    },
    {
      icon: 'leaf',
      title: 'Acompanhamento',
      description:
        'Nas sessões de 1 hora, conversamos sobre como você se sentiu desde a última visita e ajustamos o cuidado conforme seu corpo responde.',
    },
  ],
  techniques: [
    [
      'Ajustes articulares',
      'Trabalho a mobilidade da coluna e das articulações.',
    ],
    [
      'Liberação miofascial',
      'Trabalho as áreas de tensão e sobrecarga muscular.',
    ],
    [
      'Ventosaterapia',
      'Uso as ventosas como recurso complementar para dor e tensão muscular.',
    ],
    ['Acupuntura', 'Posso incluir a acupuntura como apoio no cuidado da dor.'],
    [
      'Orientação de movimento',
      'Combinamos mudanças simples de postura e rotina para você praticar em casa.',
    ],
  ],
  about: {
    title: 'Prazer, sou Thaís Bonfim Clemente.',
    intro:
      'Sou quiropraxista há 14 anos e bacharel em Quiropraxia pela Universidade Anhembi Morumbi, em São Paulo.',
    paragraphs: [
      'Tenho pós-graduação em Quiropraxia Esportiva, com certificação internacional ICCSP, e em Acupuntura, além de formação nas técnicas SOT (Sacro Occipital Technique) e Activator Methods.',
      'Minha relação com o movimento começou na dança. Sou bailarina formada pela Escola Municipal de Bailados de São Paulo e possuo licenciatura em Dança pela Faculdade Angel Vianna. Minha trajetória reúne experiências no balé clássico, na dança contemporânea, no sapateado, no Pilates, no Gyrotonic e em estudos de consciência corporal. Atualmente, também me dedico à dança de salão, com ênfase no samba de gafieira.',
      'Essa experiência orienta meu olhar na quiropraxia. Observo como seu corpo se organiza, onde compensa e em que movimentos trava. Quero ajudar você a entender seu corpo e a cuidar dele também entre as crises.',
    ],
  },
  attendance: [
    {
      id: 'consultorio',
      title: 'No consultório',
      icon: 'building',
      description: address,
      detail: 'Estacionamento no local.',
    },
    {
      id: 'domicilio',
      title: 'Em domicílio',
      icon: 'home',
      description:
        'Atendo na sua casa em São Paulo. Levo minha maca e todo o material para a sessão.',
      detail: 'Consulte a disponibilidade para sua região pelo WhatsApp.',
    },
  ],
  faq: [
    [
      'Dói?',
      'Conduzo a sessão com cuidado, respeitando seus limites. Se algum movimento incomodar, me avise para que eu possa adaptar o atendimento.',
    ],
    [
      'Em uma sessão resolve?',
      'Algumas pessoas sentem alívio já na primeira sessão. Se a dor costuma voltar, avaliamos como o acompanhamento pode se encaixar na sua rotina.',
    ],
    [
      'Preciso levar exames?',
      'Se você já tiver exames, principalmente da coluna, leve-os à primeira sessão. Eles me ajudam na avaliação.',
    ],
    [
      'Você atende em casa mesmo?',
      'Sim, em São Paulo. Levo a maca e os materiais. Pelo WhatsApp, combinamos a região e o horário.',
    ],
    [
      'Quanto custa?',
      'Me chame no WhatsApp para consultar os valores. Depois da primeira avaliação, definimos o plano de acompanhamento conforme suas necessidades.',
    ],
    [
      'E se eu precisar remarcar?',
      'Me avise pelo WhatsApp assim que possível para conversarmos sobre as condições de remarcação e encontrarmos outro horário.',
    ],
  ],
  booking: {
    title: 'Vamos cuidar da sua coluna de verdade?',
    text: 'Você pode começar antes da próxima crise. Escolha o local de atendimento de sua preferência e me chame no WhatsApp para combinarmos sua primeira sessão.',
  },
} as const

export const navigation = [
  { label: 'O que eu faço', href: '#o-que-faco' },
  { label: 'Quem eu sou', href: '#quem-sou' },
  { label: 'Atendimento', href: '#atendimento' },
  { label: 'Dúvidas', href: '#duvidas' },
  { label: 'Contato', href: '#contato' },
] as const
export type AttendanceId = (typeof site.attendance)[number]['id']

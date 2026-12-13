/* ============================================================
   CONTEÚDO DO SITE — editável pelo painel (/painel.html)
   Este arquivo é a fonte de dados carregada por todas as páginas.
   Depois de editar pelo painel, substitua ESTE arquivo pelo
   arquivo baixado (data.js) e publique novamente.
   ============================================================ */

window.SITE_DATA = {
  /* ---------- Dados comerciais ---------- */
  profile: {
    name: "Daniel Attias",
    fullName: "Daniel Attias de Oliveira",
    role: "Assistência técnica e soluções em informática",
    // CONFIGURAR: número no formato internacional, somente dígitos.
    whatsapp: "5569999560541",
    whatsappDisplay: "(69) 99956-0541",
    email: "", // CONFIGURAR (opcional)
    city: "Porto Velho",
    state: "RO",
    // CONFIGURAR: área de atendimento real.
    serviceArea: "Porto Velho e região",
    // CONFIGURAR: horário real de atendimento.
    hours: "Segunda a sábado · 8h às 18h",
    // CONFIGURAR: endereço ou ponto de referência (opcional).
    address: "",
    instagram: "@daniel_attias_",
    instagramUrl: "https://instagram.com/daniel_attias_",
    github: "attiasdan",
    githubUrl: "https://github.com/attiasdan",
    // Aviso opcional no topo do site (deixe vazio para ocultar).
    notice: ""
  },

  /* ---------- Serviços ---------- */
  services: [
    {
      id: "manutencao",
      name: "Manutenção de computadores e notebooks",
      short: "Limpeza interna, revisão de componentes, correção de superaquecimento e troca de peças.",
      price: null,
      available: true
    },
    {
      id: "formatacao",
      name: "Formatação de computadores",
      short: "Backup do que for possível, sistema limpo, drivers e programas essenciais instalados.",
      price: null,
      available: true
    },
    {
      id: "sistema-operacional",
      name: "Instalação e configuração de sistemas operacionais",
      short: "Windows ou Linux instalados e configurados de acordo com o seu uso.",
      price: null,
      available: true
    },
    {
      id: "virus",
      name: "Remoção de vírus e programas maliciosos",
      short: "Varredura completa, remoção de ameaças e ajustes para o computador voltar a funcionar com segurança.",
      price: null,
      available: true
    },
    {
      id: "backup",
      name: "Backup e recuperação de arquivos",
      short: "Cópia de segurança dos seus dados e tentativa de recuperação quando o disco permite.",
      price: null,
      available: true
    },
    {
      id: "remoto",
      name: "Suporte técnico remoto",
      short: "Atendimento à distância com sua autorização, para configurações e orientações.",
      price: null,
      available: true
    },
    {
      id: "otimizacao",
      name: "Configuração e otimização de computadores",
      short: "Ajustes de desempenho, limpeza de programas e indicação de upgrades quando faz sentido.",
      price: null,
      available: true
    },
    {
      id: "treinamento",
      name: "Treinamentos de informática",
      short: "Aulas práticas para quem quer usar o computador com mais segurança e autonomia.",
      price: null,
      available: true
    },
    {
      id: "consultoria",
      name: "Consultoria e orientação tecnológica",
      short: "Orientação antes de comprar um equipamento ou de mudar a estrutura do seu escritório.",
      price: null,
      available: true
    }
  ],

  /* ---------- Pacotes (valores sempre sob orçamento) ---------- */
  packages: [
    {
      name: "Diagnóstico e limpeza",
      description: "Para o computador que esquenta, faz barulho ou está instável.",
      items: ["Avaliação do equipamento", "Limpeza interna", "Revisão de conexões", "Orientação do que precisa ser feito"]
    },
    {
      name: "Formatação com backup",
      description: "Para quando o sistema não responde mais como deveria.",
      items: ["Backup do que for possível", "Sistema recém-instalado", "Drivers e programas essenciais", "Configuração inicial"]
    },
    {
      name: "Acompanhamento contínuo",
      description: "Para quem precisa de suporte frequente no dia a dia.",
      items: ["Atendimento remoto agendado", "Suporte a dúvidas", "Configuração de programas", "Orientação preventiva"]
    }
  ],

  /* ---------- Galeria de trabalhos reais ---------- */
  gallery: [
    {
      id: "desktop-aberto",
      image: "assets/img/oficio/desktop-aberto.webp",
      thumb: "assets/img/oficio/desktop-aberto-thumb.webp",
      title: "Revisão em desktop",
      description: "Equipamento aberto para conferência do armazenamento, dos cabos e da limpeza interna.",
      category: "manutencao",
      alt: "Interior de um computador desktop aberto, com HD, placa e cabos à vista"
    },
    {
      id: "erro-de-boot",
      image: "assets/img/oficio/erro-de-boot.webp",
      thumb: "assets/img/oficio/erro-de-boot-thumb.webp",
      title: "Diagnóstico de erro de inicialização",
      description: "Erro de Boot Configuration Data (0xc0000098) avaliado antes de qualquer reinstalação.",
      category: "diagnostico",
      alt: "Monitor exibindo a mensagem de erro de inicialização do Windows 0xc0000098"
    },
    {
      id: "notebooks-bancada",
      image: "assets/img/oficio/notebooks-bancada.webp",
      thumb: "assets/img/oficio/notebooks-bancada-thumb.webp",
      title: "Notebooks na bancada",
      description: "Dois equipamentos recebidos para avaliação e manutenção corretiva.",
      category: "manutencao",
      alt: "Dois notebooks abertos sobre uma mesa de atendimento técnico"
    },
    {
      id: "diagnostico-usb",
      image: "assets/img/oficio/diagnostico-usb.webp",
      thumb: "assets/img/oficio/diagnostico-usb-thumb.webp",
      title: "Diagnóstico com mídia de inicialização",
      description: "Uso de ferramenta de diagnóstico para testar o equipamento e recuperar o acesso aos arquivos.",
      category: "diagnostico",
      alt: "Tela de instalação de ferramenta de diagnóstico iniciada por pendrive"
    },
    {
      id: "bios-secure-boot",
      image: "assets/img/oficio/bios-secure-boot.webp",
      thumb: "assets/img/oficio/bios-secure-boot-thumb.webp",
      title: "Ajuste de BIOS",
      description: "Configuração das opções de inicialização durante a instalação do sistema.",
      category: "diagnostico",
      alt: "Tela de configuração de BIOS perguntando sobre Secure Boot"
    },
    {
      id: "notebook-desmontado",
      image: "assets/img/oficio/notebook-desmontado.webp",
      thumb: "assets/img/oficio/notebook-desmontado-thumb.webp",
      title: "Notebook desmontado para limpeza",
      description: "Desmontagem para acessar o sistema de refrigeração e os componentes internos.",
      category: "manutencao",
      alt: "Notebook aberto sobre uma cadeira, com a tampa inferior removida"
    },
    {
      id: "limpeza-cooler",
      image: "assets/img/oficio/limpeza-cooler.webp",
      thumb: "assets/img/oficio/limpeza-cooler-thumb.webp",
      title: "Limpeza de cooler e dissipador",
      description: "Remoção da sujeira acumulada para melhorar a ventilação e reduzir o superaquecimento.",
      category: "manutencao",
      alt: "Cooler e dissipador de um computador com acúmulo de poeira"
    },
    {
      id: "memorias-ram",
      image: "assets/img/oficio/memorias-ram.webp",
      thumb: "assets/img/oficio/memorias-ram-thumb.webp",
      title: "Verificação de memórias",
      description: "Pentes de memória conferidos durante a manutenção do equipamento.",
      category: "upgrade",
      alt: "Pentes de memória RAM instalados na placa-mãe de um computador"
    },
    {
      id: "placa-mae",
      image: "assets/img/oficio/placa-mae.webp",
      thumb: "assets/img/oficio/placa-mae-thumb.webp",
      title: "Inspeção de placa-mãe",
      description: "Conferência de componentes e conexões em um computador de mesa.",
      category: "manutencao",
      alt: "Vista superior da placa-mãe de um computador com cooler e cabos"
    },
    {
      id: "painel-traseiro",
      image: "assets/img/oficio/painel-traseiro.webp",
      thumb: "assets/img/oficio/painel-traseiro-thumb.webp",
      title: "Conferência de portas e cabos",
      description: "Verificação das conexões traseiras do gabinete durante o atendimento.",
      category: "manutencao",
      alt: "Parte traseira de um gabinete com portas USB, vídeo e rede"
    },
    {
      id: "upgrade-memoria",
      image: "assets/img/oficio/upgrade-memoria.webp",
      thumb: "assets/img/oficio/upgrade-memoria-thumb.webp",
      title: "Bancada de upgrade de memória",
      description: "Pentes separados para teste e ampliação da memória do computador.",
      category: "upgrade",
      alt: "Notebook e pentes de memória organizados sobre uma mesa de manutenção"
    },
    {
      id: "cabos-fonte",
      image: "assets/img/oficio/cabos-fonte.webp",
      thumb: "assets/img/oficio/cabos-fonte-thumb.webp",
      title: "Organização de cabos internos",
      description: "Cabeamento revisado após o serviço de manutenção.",
      category: "manutencao",
      alt: "Cabos coloridos da fonte conectados à placa-mãe"
    },
    {
      id: "aula-laboratorio",
      image: "assets/img/oficio/aula-laboratorio.webp",
      thumb: "assets/img/oficio/aula-laboratorio-thumb.webp",
      title: "Aula no laboratório de informática",
      description: "Atividade prática de planilhas com estudantes, conduzida pelo professor Daniel Attias.",
      category: "aulas",
      alt: "Lousa de sala de aula com o tema da disciplina de informática e atividade prática"
    },
    {
      id: "divadm",
      image: "portfolio/full/divadm.webp",
      thumb: "portfolio/thumbs/divadm.webp",
      title: "Painel de links úteis (web)",
      description: "Interface interna criada para acesso rápido a sistemas do setor administrativo.",
      category: "sistemas",
      alt: "Tela de painel web com botões de acesso a sistemas internos"
    },
    {
      id: "geradm",
      image: "portfolio/full/geradm.webp",
      thumb: "portfolio/thumbs/geradm.webp",
      title: "Painel de gestão (web)",
      description: "Interface de acesso a sistemas internos de gestão administrativa.",
      category: "sistemas",
      alt: "Tela de sistema web de gestão com atalhos de acesso"
    },
    {
      id: "ubs",
      image: "portfolio/full/ubs.webp",
      thumb: "portfolio/thumbs/ubs.webp",
      title: "Painel de acesso rápido — e-SUS e sisFarma",
      description: "Tela de atalhos e anotações para o dia a dia de uma unidade de saúde.",
      category: "sistemas",
      alt: "Painel web com botões do e-SUS e do sisFarma e um campo de anotações"
    },
    {
      id: "folder-roedores",
      image: "portfolio/full/folder-roedores.webp",
      thumb: "portfolio/thumbs/folder-roedores.webp",
      title: "Material educativo sobre roedores",
      description: "Folder de prevenção produzido para uma campanha de saúde pública.",
      category: "sistemas",
      alt: "Folder educativo sobre prevenção de roedores com ilustrações"
    },
    {
      id: "post-windows",
      image: "portfolio/full/post-5.webp",
      thumb: "portfolio/thumbs/post-5.webp",
      title: "Conteúdo educativo de informática",
      description: "Peça de divulgação sobre a estrutura de janelas do Windows.",
      category: "sistemas",
      alt: "Arte educativa sobre a estrutura de janelas do sistema Windows"
    }
  ]
};

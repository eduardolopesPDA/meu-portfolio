import type { Project } from '../types'

// Imagens opcionais: coloque em /public/projects e use image: '/projects/arquivo.webp'
export const PROJECTS: Project[] = [
  {
    id: 'jornal-fala',
    string: 'E2',
    title: 'Jornal Fala',
    description:
      'Projeto freelancer feito em colaboração com estudantes de Jornalismo da UFRRJ (Seropédica): o site do jornal universitário, com reportagens, autores, fotos e vídeos, e publicação feita por um painel de conteúdo, sem mexer em código.',
    problem:
      'Dar ao projeto uma publicação digital leve e confortável no celular, onde o editor cadastra e publica matérias no painel e cada publicação reconstrói o site automaticamente.',
    technologies: ['Astro', 'React', 'TypeScript', 'Tailwind', 'Sanity', 'Vercel'],
    github: 'https://github.com/eduardolopesPDA/jornal-fala',
    demo: 'https://jornalfala.com.br/',
  },
  {
    id: 'metallica-fan-page',
    string: 'A2',
    title: 'Metallica 1983–1991',
    description:
      'Site de fã sobre os cinco primeiros álbuns do Metallica: uma home com linha do tempo e uma página para cada disco, cada uma com visual, efeitos e som próprios.',
    problem:
      'Estudo de design e animação: manter a mesma estrutura em cinco páginas e ainda assim fazer cada uma parecer um disco diferente, com efeitos em canvas, áudio sintetizado e narrativa em capítulos.',
    technologies: ['Astro', 'JavaScript', 'GSAP', 'Canvas', 'Web Audio API'],
    github: 'https://github.com/eduardolopesPDA/Metallica-Fan-Page',
    demo: 'https://metallica-fan-site.vercel.app/',
  },
  {
    id: 'cn-toon-vault',
    string: 'D3',
    title: 'CN Toon Vault',
    description:
      'Marketplace de NFTs temático do Cartoon Network, com catálogo, carrinho, cupons, checkout com carteira e atualizações em tempo real, além de uma versão como extensão de navegador.',
    problem:
      'Solução de um desafio front-end: construir um fluxo de compra completo sem back-end, simulando a API com MSW e cobrindo cenários de falha (rede lenta, erro de servidor, transação recusada) com testes unitários, E2E e Lighthouse.',
    technologies: ['React', 'TypeScript', 'Vite', 'TanStack', 'Tailwind', 'MSW', 'Playwright', 'Vitest'],
    github: 'https://github.com/eduardolopesPDA/desafio-frontend',
  },
  {
    id: 'reuse',
    string: 'G3',
    title: 'ReUse+',
    description:
      'Plataforma colaborativa, feita em equipe, que conecta pessoas para doar, trocar ou encontrar itens usados em bom estado.',
    problem:
      'Itens ainda utilizáveis são descartados todos os dias enquanto muita gente não tem acesso a eles. O ReUse+ aproxima doadores e quem precisa de forma segura e sustentável.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'Node.js', 'Express'],
    github: 'https://github.com/Millena-Monteiro/ReUse-Frontend',
  },
  {
    id: 'biblioteca-unifecaf',
    string: 'B3',
    title: 'Biblioteca UniFECAF',
    description:
      'Interface da Biblioteca Digital da UniFECAF, criada a partir de um protótipo de baixa fidelidade, com busca no acervo, categorias, livros em destaque e serviços.',
    problem:
      'Facilitar o acesso dos estudantes a livros e materiais acadêmicos com uma página responsiva, fiel à identidade da faculdade e feita só com HTML e CSS.',
    technologies: ['HTML', 'CSS', 'GitHub Actions'],
    github: 'https://github.com/eduardolopesPDA/Biblioteca-Unifecaf',
    demo: 'https://biblioteca-unifecaf.vercel.app',
  },
  {
    id: 'portfolio-musical',
    string: 'E4',
    title: 'Este portfólio',
    description:
      'Portfólio interativo em que cada corda de uma guitarra 3D abre um projeto, com som de corda sintetizado em tempo real.',
    problem: 'Mostrar quem eu sou unindo as duas coisas que mais gosto: código e música.',
    technologies: ['React', 'TypeScript', 'Three.js', 'Web Audio API', 'Tailwind'],
    github: 'https://github.com/eduardolopesPDA/meu-portfolio',
  },
]

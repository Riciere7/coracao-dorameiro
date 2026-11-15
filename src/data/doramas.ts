import type { Dorama } from '../types';

export const SAMPLE_STREAMS = {
  hls1: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
  hls2: 'https://bitdash-a.akamaihd.net/content/sintel/hls/playlist.m3u8',
  mp4_1: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
};

export const MOCK_DORAMAS: Dorama[] = [
  // 1. Mini Dorama Vertical (Dublado) - Estilo Doramei
  {
    id: 'prisao-mortal',
    title: 'Prisão Mortal: A Diretora É Meu Brinquedo',
    originalTitle: 'Deadly Prison (Dublado em Português)',
    synopsis: 'Ele foi traído e enviado para a prisão mais brutal da cidade. Mas ninguém imaginava que ele guardava um segredo mortal que faria até a temida diretora se curvar diante dele.',
    country: 'China',
    year: 2024,
    matchScore: 99,
    ageRating: '16+',
    genres: ['Vingança', 'Mini Dorama', 'Ação', 'Drama'],
    posterUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=500&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1600&auto=format&fit=crop&q=80',
    episodesCount: 75,
    isTop10: true,
    top10Rank: 1,
    isTrending: true,
    isDubbed: true,
    hasSubtitles: true,
    isVertical: true,
    viewsCount: '4.8M',
    episodes: [
      {
        id: 'pm-ep1',
        number: 1,
        title: 'Episódio 1: A Queda e a Cela Escura',
        duration: '2 min',
        thumbnail: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=500&auto=format&fit=crop&q=80',
        videoUrl: 'https://www.youtube.com/watch?v=0yL9L6a4K0s',
        videoType: 'youtube',
        youtubeId: '0yL9L6a4K0s',
        isFree: true,
        synopsis: 'Ele entra na prisão cercado por inimigos, mas revela seu primeiro truque.'
      },
      {
        id: 'pm-ep2',
        number: 2,
        title: 'Episódio 2: O Olhar da Diretora',
        duration: '2 min',
        thumbnail: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&auto=format&fit=crop&q=80',
        videoUrl: SAMPLE_STREAMS.hls1,
        videoType: 'hls',
        isFree: false,
        synopsis: 'A diretora percebe que ele não é um prisioneiro qualquer.'
      },
      {
        id: 'pm-ep3',
        number: 3,
        title: 'Episódio 3: O Primeiro Confronto VIP',
        duration: '2 min',
        thumbnail: 'https://images.unsplash.com/photo-1470240731273-7821a6eeb6bd?w=500&auto=format&fit=crop&q=80',
        videoUrl: SAMPLE_STREAMS.hls2,
        videoType: 'hls',
        isFree: false,
        synopsis: 'A virada que deixa todos na penitenciária em choque.'
      }
    ]
  },

  // 2. Mini Dorama Vertical (Romance & Herdeira) - Estilo Doramei
  {
    id: 'a-herdeira-e-seu-travesseiro',
    title: 'A Herdeira e Seu Travesseiro',
    originalTitle: 'The Heiress and Her Pillow (Dublado)',
    synopsis: 'Para fugir de um casamento arranjado, a herdeira milionária contrata um humilde motorista como marido de fachada. O que ela não sabia é que ele é o verdadeiro dono do império rival.',
    country: 'China',
    year: 2024,
    matchScore: 98,
    ageRating: '14+',
    genres: ['Romance', 'Mini Dorama', 'Comédia', 'Vingança'],
    posterUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=1600&auto=format&fit=crop&q=80',
    episodesCount: 80,
    isTop10: true,
    top10Rank: 2,
    isTrending: true,
    isDubbed: true,
    hasSubtitles: true,
    isVertical: true,
    viewsCount: '3.6M',
    episodes: [
      {
        id: 'hsp-ep1',
        number: 1,
        title: 'Episódio 1: O Contrato Falso',
        duration: '2 min',
        thumbnail: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80',
        videoUrl: 'https://www.youtube.com/watch?v=J_1Jk-89Foc',
        videoType: 'youtube',
        youtubeId: 'J_1Jk-89Foc',
        isFree: true,
        synopsis: 'A herdeira joga o contrato na mesa sem imaginar a verdadeira identidade dele.'
      },
      {
        id: 'hsp-ep2',
        number: 2,
        title: 'Episódio 2: A Festa dos Invejosos',
        duration: '2 min',
        thumbnail: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=500&auto=format&fit=crop&q=80',
        videoUrl: SAMPLE_STREAMS.hls1,
        videoType: 'hls',
        isFree: false,
        synopsis: 'Todos tentam humilhar o falso motorista, até os seguranças VIP chegarem.'
      }
    ]
  },

  // 3. Sucesso WeTV / C-Drama Oficial
  {
    id: 'amor-oculto',
    title: 'Amor Oculto (Oficial WeTV)',
    originalTitle: 'Hidden Love (偷偷藏不住)',
    synopsis: 'Sang Zhi se apaixona pelo melhor amigo de seu irmão mais velho quando ainda é jovem. Transmitido pelo canal oficial com legendas oficiais em Português!',
    country: 'China',
    year: 2023,
    matchScore: 98,
    ageRating: '12+',
    genres: ['Romance', 'Comédia', 'Drama'],
    posterUrl: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=500&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=1600&auto=format&fit=crop&q=80',
    episodesCount: 25,
    isTop10: true,
    top10Rank: 3,
    isTrending: true,
    isDubbed: false,
    hasSubtitles: true,
    isVertical: false,
    viewsCount: '2.4M',
    episodes: [
      {
        id: 'hl-ep1',
        number: 1,
        title: 'Episódio 1: O Reencontro Oficial (YouTube)',
        duration: '45 min',
        thumbnail: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=500&auto=format&fit=crop&q=80',
        videoUrl: 'https://www.youtube.com/watch?v=0yL9L6a4K0s',
        videoType: 'youtube',
        youtubeId: '0yL9L6a4K0s',
        isFree: true,
        synopsis: 'Transmissão oficial do canal produtor com legendas em português automáticas.'
      },
      {
        id: 'hl-ep2',
        number: 2,
        title: 'Episódio 2: Sentimentos Silenciosos',
        duration: '46 min',
        thumbnail: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=500&auto=format&fit=crop&q=80',
        videoUrl: SAMPLE_STREAMS.hls1,
        videoType: 'hls',
        isFree: false,
        synopsis: 'Duan Jiaxu demonstra seu lado protetor, despertando admiração profunda.'
      }
    ]
  },

  // 4. K-Drama Famoso
  {
    id: 'pousando-no-amor',
    title: 'Pousando no Amor',
    originalTitle: 'Crash Landing on You (사랑의 불시착)',
    synopsis: 'Um acidente de parapente leva uma herdeira sul-coreana a cair na Coreia do Norte e na vida de um oficial que decide ajudá-la a se esconder.',
    country: 'Coreia do Sul',
    year: 2020,
    matchScore: 99,
    ageRating: '14+',
    genres: ['Romance', 'Comédia', 'Drama'],
    posterUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=500&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1600&auto=format&fit=crop&q=80',
    episodesCount: 16,
    isTop10: true,
    top10Rank: 4,
    isTrending: true,
    isDubbed: true,
    hasSubtitles: true,
    isVertical: false,
    viewsCount: '1.8M',
    episodes: [
      {
        id: 'cloy-ep1',
        number: 1,
        title: 'Episódio 1: O Encontro Acidental',
        duration: '70 min',
        thumbnail: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=500&auto=format&fit=crop&q=80',
        videoUrl: SAMPLE_STREAMS.hls1,
        videoType: 'hls',
        isFree: true,
        synopsis: 'Durante um voo de parapente, uma tempestade arrasta Yoon Se-ri para a fronteira proibida.'
      },
      {
        id: 'cloy-ep2',
        number: 2,
        title: 'Episódio 2: Um Segredo Perigoso',
        duration: '73 min',
        thumbnail: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&auto=format&fit=crop&q=80',
        videoUrl: SAMPLE_STREAMS.hls2,
        videoType: 'hls',
        isFree: false,
        synopsis: 'Capitão Ri tenta manter a presença de Se-ri em segredo dos moradores locais.'
      }
    ]
  },

  // 5. C-Drama Épico iQIYI
  {
    id: 'o-amor-entre-fada-e-demonio',
    title: 'Amor Entre Fada e Demônio (iQIYI Oficial)',
    originalTitle: 'Love Between Fairy and Devil (苍兰诀)',
    synopsis: 'Uma fada celestial inocente liberta o temido Senhor da Lua. Grande sucesso oficial iQIYI com visual épico e legendas em português.',
    country: 'China',
    year: 2022,
    matchScore: 98,
    ageRating: '14+',
    genres: ['Fantasia', 'Romance', 'Histórico'],
    posterUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1514539079130-25950c84af65?w=1600&auto=format&fit=crop&q=80',
    episodesCount: 36,
    isTop10: true,
    top10Rank: 5,
    isTrending: true,
    isDubbed: false,
    hasSubtitles: true,
    isVertical: false,
    viewsCount: '3.9M',
    episodes: [
      {
        id: 'lbfd-ep1',
        number: 1,
        title: 'Episódio 1: A Prisão da Torre Haotian',
        duration: '45 min',
        thumbnail: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&auto=format&fit=crop&q=80',
        videoUrl: 'https://www.youtube.com/watch?v=J_1Jk-89Foc',
        videoType: 'youtube',
        youtubeId: 'J_1Jk-89Foc',
        isFree: true,
        synopsis: 'Xiao Lanhua cai na torre proibida e troca de corpo com o Lorde da Lua.'
      }
    ]
  },

  // 6. Mini Dorama Vertical - Renascimento & Vingança
  {
    id: 'a-imperatriz-me-perdeu',
    title: 'A Imperatriz Me Perdeu (Dublado)',
    originalTitle: 'The Empress Lost Me (Mini Dorama)',
    synopsis: 'Ele se sacrificou por ela durante 10 anos para torná-la imperatriz, mas foi descartado friamente no dia da coroação. Ao renascer, ele decide apoiar a princesa rival.',
    country: 'China',
    year: 2024,
    matchScore: 97,
    ageRating: '14+',
    genres: ['Vingança', 'Renascimento', 'Mini Dorama', 'Drama'],
    posterUrl: 'https://images.unsplash.com/photo-1514539079130-25950c84af65?w=500&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1600&auto=format&fit=crop&q=80',
    episodesCount: 65,
    isTop10: false,
    isTrending: true,
    isDubbed: true,
    hasSubtitles: true,
    isVertical: true,
    viewsCount: '2.9M',
    episodes: [
      {
        id: 'aim-ep1',
        number: 1,
        title: 'Episódio 1: O Dia da Traição',
        duration: '2 min',
        thumbnail: 'https://images.unsplash.com/photo-1514539079130-25950c84af65?w=500&auto=format&fit=crop&q=80',
        videoUrl: 'https://www.youtube.com/watch?v=0yL9L6a4K0s',
        videoType: 'youtube',
        youtubeId: '0yL9L6a4K0s',
        isFree: true,
        synopsis: 'A imperatriz manda expulsá-lo, sem saber que seu poder vinha dele.'
      }
    ]
  }
];

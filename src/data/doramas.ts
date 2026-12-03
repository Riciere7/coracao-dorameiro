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

  // 7. Queen of Tears - K-Drama hit Netflix 2024
  {
    id: 'queen-of-tears',
    title: 'Queen of Tears',
    originalTitle: '눈물의 여왕 (Queen of Tears)',
    synopsis: 'Um casal de milionários à beira do divórcio descobre que ainda se ama quando ela recebe um diagnóstico fatal. O maior hit da Netflix Coreia em 2024, com romance intenso e reviravoltas chocantes.',
    country: 'Coreia do Sul',
    year: 2024,
    matchScore: 99,
    ageRating: '14+',
    genres: ['Romance', 'Drama', 'Comédia'],
    posterUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1600&auto=format&fit=crop&q=80',
    episodesCount: 16,
    isTop10: true,
    top10Rank: 6,
    isTrending: true,
    isDubbed: true,
    hasSubtitles: true,
    isVertical: false,
    viewsCount: '9.2M',
    episodes: [
      {
        id: 'qot-ep1',
        number: 1,
        title: 'Episódio 1: Casados, mas Estranhos',
        duration: '73 min',
        thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=80',
        videoUrl: 'https://www.youtube.com/watch?v=J_1Jk-89Foc',
        videoType: 'youtube',
        youtubeId: 'J_1Jk-89Foc',
        isFree: true,
        synopsis: 'Hong Hae-in e Baek Hyun-woo vivem sob o mesmo teto como completos estranhos. Mas tudo muda com um diagnóstico devastador.'
      },
      {
        id: 'qot-ep2',
        number: 2,
        title: 'Episódio 2: O Diagnóstico',
        duration: '71 min',
        thumbnail: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=500&auto=format&fit=crop&q=80',
        videoUrl: SAMPLE_STREAMS.hls1,
        videoType: 'hls',
        isFree: false,
        synopsis: 'Hae-in recebe um diagnóstico que muda tudo, e Hyun-woo decide ficar ao seu lado.'
      },
      {
        id: 'qot-ep3',
        number: 3,
        title: 'Episódio 3: A Viagem à Alemanha',
        duration: '68 min',
        thumbnail: 'https://images.unsplash.com/photo-1517760444937-f6397edcbbcd?w=500&auto=format&fit=crop&q=80',
        videoUrl: SAMPLE_STREAMS.hls2,
        videoType: 'hls',
        isFree: false,
        synopsis: 'O casal parte para a Alemanha em busca de tratamento, e velhas memórias ressurgem.'
      }
    ]
  },

  // 8. Lovely Runner - K-Drama hit 2024
  {
    id: 'lovely-runner',
    title: 'Lovely Runner',
    originalTitle: '선재 업고 튀어 (Lovely Runner)',
    synopsis: 'Uma fã apaixonada viaja no tempo para salvar a vida do ídolo que a inspirou a viver. Com reviravoltas emocionantes e uma química irresistível entre os protagonistas.',
    country: 'Coreia do Sul',
    year: 2024,
    matchScore: 98,
    ageRating: '12+',
    genres: ['Romance', 'Fantasia', 'Viagem no Tempo'],
    posterUrl: 'https://images.unsplash.com/photo-1517760444937-f6397edcbbcd?w=500&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1600&auto=format&fit=crop&q=80',
    episodesCount: 16,
    isTop10: true,
    top10Rank: 7,
    isTrending: true,
    isDubbed: true,
    hasSubtitles: true,
    isVertical: false,
    viewsCount: '7.4M',
    episodes: [
      {
        id: 'lr-ep1',
        number: 1,
        title: 'Episódio 1: O Ídolo que Salvou Minha Vida',
        duration: '70 min',
        thumbnail: 'https://images.unsplash.com/photo-1517760444937-f6397edcbbcd?w=500&auto=format&fit=crop&q=80',
        videoUrl: 'https://www.youtube.com/watch?v=0yL9L6a4K0s',
        videoType: 'youtube',
        youtubeId: '0yL9L6a4K0s',
        isFree: true,
        synopsis: 'Im Sol descobre que pode voltar no tempo e decide usar esse poder para salvar Ryu Sun-jae.'
      },
      {
        id: 'lr-ep2',
        number: 2,
        title: 'Episódio 2: Encontro no Passado',
        duration: '68 min',
        thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=80',
        videoUrl: SAMPLE_STREAMS.hls1,
        videoType: 'hls',
        isFree: false,
        synopsis: 'Sol acorda em 2008 e encontra um Sun-jae jovem que ainda não se tornou famoso.'
      }
    ]
  },

  // 9. Marry My Husband - K-Drama 2024
  {
    id: 'marry-my-husband',
    title: 'Casa com Meu Marido',
    originalTitle: '내 남편과 결혼해줘 (Marry My Husband)',
    synopsis: 'Traída pelo marido e pela melhor amiga, ela renasce 10 anos no passado com um único objetivo: fazer a traidora viver a vida miserável que era para ser a dela.',
    country: 'Coreia do Sul',
    year: 2024,
    matchScore: 97,
    ageRating: '14+',
    genres: ['Romance', 'Vingança', 'Renascimento', 'Drama'],
    posterUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1600&auto=format&fit=crop&q=80',
    episodesCount: 16,
    isTop10: true,
    top10Rank: 8,
    isTrending: true,
    isDubbed: true,
    hasSubtitles: true,
    isVertical: false,
    viewsCount: '6.8M',
    episodes: [
      {
        id: 'mmh-ep1',
        number: 1,
        title: 'Episódio 1: A Traição e o Renascimento',
        duration: '65 min',
        thumbnail: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=80',
        videoUrl: 'https://www.youtube.com/watch?v=J_1Jk-89Foc',
        videoType: 'youtube',
        youtubeId: 'J_1Jk-89Foc',
        isFree: true,
        synopsis: 'Ji-won descobre a traição e morre, mas acorda 10 anos mais nova com a memória do futuro.'
      },
      {
        id: 'mmh-ep2',
        number: 2,
        title: 'Episódio 2: O Plano da Vingança',
        duration: '63 min',
        thumbnail: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=500&auto=format&fit=crop&q=80',
        videoUrl: SAMPLE_STREAMS.hls1,
        videoType: 'hls',
        isFree: false,
        synopsis: 'Ji-won começa a executar seu plano: fazer Min-hwan e Soo-min ficarem juntos — e destruí-los.'
      }
    ]
  },

  // 10. Blossoms in Adversity - C-Drama 2024
  {
    id: 'blossoms-in-adversity',
    title: 'Flores na Adversidade',
    originalTitle: '花间令 (Blossoms in Adversity)',
    synopsis: 'Após a ruína de sua família, uma jovem aristrocrata luta para reconstruir o clã ao lado de um general misterioso que esconde um passado ligado ao seu. Um épico histórico chinês de tirar o fôlego.',
    country: 'China',
    year: 2024,
    matchScore: 96,
    ageRating: '12+',
    genres: ['Histórico', 'Romance', 'Drama', 'Fantasia'],
    posterUrl: 'https://images.unsplash.com/photo-1490750967868-88df5691cc33?w=500&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=1600&auto=format&fit=crop&q=80',
    episodesCount: 40,
    isTop10: true,
    top10Rank: 9,
    isTrending: true,
    isDubbed: false,
    hasSubtitles: true,
    isVertical: false,
    viewsCount: '5.1M',
    episodes: [
      {
        id: 'bia-ep1',
        number: 1,
        title: 'Episódio 1: A Queda do Clã Hua',
        duration: '45 min',
        thumbnail: 'https://images.unsplash.com/photo-1490750967868-88df5691cc33?w=500&auto=format&fit=crop&q=80',
        videoUrl: 'https://www.youtube.com/watch?v=0yL9L6a4K0s',
        videoType: 'youtube',
        youtubeId: '0yL9L6a4K0s',
        isFree: true,
        synopsis: 'Hua Zhi vê sua família ser destruída por intrigas palacianas e jura reconstruir tudo.'
      },
      {
        id: 'bia-ep2',
        number: 2,
        title: 'Episódio 2: O General das Sombras',
        duration: '44 min',
        thumbnail: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=500&auto=format&fit=crop&q=80',
        videoUrl: SAMPLE_STREAMS.hls1,
        videoType: 'hls',
        isFree: false,
        synopsis: 'Hua Zhi cruza o caminho do enigmático General Gu Yan, cujos motivos são incertos.'
      }
    ]
  },

  // 11. My Demon - K-Drama 2023
  {
    id: 'my-demon',
    title: 'Meu Demônio',
    originalTitle: '마이 데몬 (My Demon)',
    synopsis: 'Uma herdeira prepotente e um demônio que perdeu seus poderes são forçados a se casar para sobreviver. Romance sobrenatural com humor delicioso e reviravoltas que prendem do começo ao fim.',
    country: 'Coreia do Sul',
    year: 2023,
    matchScore: 97,
    ageRating: '14+',
    genres: ['Romance', 'Fantasia', 'Sobrenatural', 'Comédia'],
    posterUrl: 'https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?w=500&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1470770903676-69b98201ea1c?w=1600&auto=format&fit=crop&q=80',
    episodesCount: 16,
    isTop10: true,
    top10Rank: 10,
    isTrending: true,
    isDubbed: true,
    hasSubtitles: true,
    isVertical: false,
    viewsCount: '5.8M',
    episodes: [
      {
        id: 'md-ep1',
        number: 1,
        title: 'Episódio 1: O Contrato com o Demônio',
        duration: '67 min',
        thumbnail: 'https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?w=500&auto=format&fit=crop&q=80',
        videoUrl: 'https://www.youtube.com/watch?v=J_1Jk-89Foc',
        videoType: 'youtube',
        youtubeId: 'J_1Jk-89Foc',
        isFree: true,
        synopsis: 'O demônio Do Do-hee perde seus poderes ao tocar a tatuagem de Do Hee-na, e um contrato improvável começa.'
      },
      {
        id: 'md-ep2',
        number: 2,
        title: 'Episódio 2: Convivência Forçada',
        duration: '65 min',
        thumbnail: 'https://images.unsplash.com/photo-1470770903676-69b98201ea1c?w=500&auto=format&fit=crop&q=80',
        videoUrl: SAMPLE_STREAMS.hls2,
        videoType: 'hls',
        isFree: false,
        synopsis: 'Os dois se mudam para a mesma casa e a tensão entre eles começa a crescer de forma inesperada.'
      }
    ]
  },

  // 12. Doctor Slump - K-Drama 2024
  {
    id: 'doctor-slump',
    title: 'Médico em Crise',
    originalTitle: '닥터 슬럼프 (Doctor Slump)',
    synopsis: 'Dois ex-rivais do colégio — ambos no auge de suas carreiras — sofrem colapsos simultâneos e acabam como vizinhos num condomínio de recuperação. Comédia romântica deliciosa sobre recomeços.',
    country: 'Coreia do Sul',
    year: 2024,
    matchScore: 95,
    ageRating: '12+',
    genres: ['Romance', 'Comédia', 'Drama', 'Slice of Life'],
    posterUrl: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=500&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1600&auto=format&fit=crop&q=80',
    episodesCount: 16,
    isTop10: false,
    isTrending: true,
    isDubbed: true,
    hasSubtitles: true,
    isVertical: false,
    viewsCount: '4.3M',
    episodes: [
      {
        id: 'ds-ep1',
        number: 1,
        title: 'Episódio 1: Duas Quedas, Um Destino',
        duration: '72 min',
        thumbnail: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=500&auto=format&fit=crop&q=80',
        videoUrl: 'https://www.youtube.com/watch?v=0yL9L6a4K0s',
        videoType: 'youtube',
        youtubeId: '0yL9L6a4K0s',
        isFree: true,
        synopsis: 'Nam Ha-neul e Park Hyun-kyung colapsam no mesmo dia e se reencontram como vizinhos em ruínas.'
      },
      {
        id: 'ds-ep2',
        number: 2,
        title: 'Episódio 2: Rivais em Pijama',
        duration: '70 min',
        thumbnail: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=500&auto=format&fit=crop&q=80',
        videoUrl: SAMPLE_STREAMS.hls1,
        videoType: 'hls',
        isFree: false,
        synopsis: 'Os dois ex-rivais tentam ignorar a presença um do outro, mas o condomínio é pequeno demais.'
      }
    ]
  },

  // 13. When the Stars Gossip - K-Drama 2025
  {
    id: 'when-the-stars-gossip',
    title: 'Quando as Estrelas Falam',
    originalTitle: '별들에게 물어봐 (When the Stars Gossip)',
    synopsis: 'Uma ginecologista determinada e um astronauta frio são forçados a trabalhar juntos na primeira estação espacial coreana. Romance de ficção científica com visuais deslumbrantes.',
    country: 'Coreia do Sul',
    year: 2025,
    matchScore: 94,
    ageRating: '12+',
    genres: ['Romance', 'Ficção Científica', 'Drama', 'Comédia'],
    posterUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1470770903676-69b98201ea1c?w=1600&auto=format&fit=crop&q=80',
    episodesCount: 12,
    isTop10: false,
    isTrending: true,
    isDubbed: false,
    hasSubtitles: true,
    isVertical: false,
    viewsCount: '3.1M',
    episodes: [
      {
        id: 'wtsg-ep1',
        number: 1,
        title: 'Episódio 1: Missão Espacial, Colega Indesejado',
        duration: '65 min',
        thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&auto=format&fit=crop&q=80',
        videoUrl: 'https://www.youtube.com/watch?v=J_1Jk-89Foc',
        videoType: 'youtube',
        youtubeId: 'J_1Jk-89Foc',
        isFree: true,
        synopsis: 'Eve ra descobre que seu parceiro de missão é o astronauta mais difícil de lidar da agência.'
      },
      {
        id: 'wtsg-ep2',
        number: 2,
        title: 'Episódio 2: Gravidade Zero, Tensão Alta',
        duration: '63 min',
        thumbnail: 'https://images.unsplash.com/photo-1470770903676-69b98201ea1c?w=500&auto=format&fit=crop&q=80',
        videoUrl: SAMPLE_STREAMS.hls1,
        videoType: 'hls',
        isFree: false,
        synopsis: 'No espaço, não há como fugir. A tensão entre os dois começa a virar algo diferente.'
      }
    ]
  },

  // 14. Fox in the Screen - C-Drama 2025
  {
    id: 'fox-in-the-screen',
    title: 'A Raposa da Tela',
    originalTitle: '狐妖小红娘之月红篇 (Fox in the Screen)',
    synopsis: 'Uma raposa espírito aprisionada numa tela de TV é libertada por um jovem desenvolvedor de games. Fantasia moderna e encantadora com toques de humor e romance inesperado.',
    country: 'China',
    year: 2025,
    matchScore: 93,
    ageRating: '12+',
    genres: ['Fantasia', 'Romance', 'Comédia', 'Sobrenatural'],
    posterUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1490750967868-88df5691cc33?w=1600&auto=format&fit=crop&q=80',
    episodesCount: 24,
    isTop10: false,
    isTrending: true,
    isDubbed: false,
    hasSubtitles: true,
    isVertical: false,
    viewsCount: '2.7M',
    episodes: [
      {
        id: 'fits-ep1',
        number: 1,
        title: 'Episódio 1: A Raposa Presa na Tela',
        duration: '42 min',
        thumbnail: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80',
        videoUrl: 'https://www.youtube.com/watch?v=0yL9L6a4K0s',
        videoType: 'youtube',
        youtubeId: '0yL9L6a4K0s',
        isFree: true,
        synopsis: 'Tu Shan Hong aprece na televisão do desenvolvedor Chen Xiangyu e começa a interagir com o mundo moderno.'
      },
      {
        id: 'fits-ep2',
        number: 2,
        title: 'Episódio 2: Convivência com um Espírito',
        duration: '41 min',
        thumbnail: 'https://images.unsplash.com/photo-1490750967868-88df5691cc33?w=500&auto=format&fit=crop&q=80',
        videoUrl: SAMPLE_STREAMS.hls1,
        videoType: 'hls',
        isFree: false,
        synopsis: 'Chen Xiangyu tenta esconder sua nova companheira incomum dos amigos e familiares.'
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

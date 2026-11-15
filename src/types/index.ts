export type Country = 'Coreia do Sul' | 'China' | 'Japão' | 'Tailândia';

export type Genre = 
  | 'Romance' 
  | 'Comédia' 
  | 'Drama' 
  | 'Fantasia' 
  | 'Histórico' 
  | 'Ação' 
  | 'Mistério' 
  | 'BL/GL'
  | 'Vingança'
  | 'Mini Dorama'
  | 'Renascimento'
  | 'Família';

export type VideoSourceType = 'hls' | 'mp4' | 'youtube';

export interface Episode {
  id: string;
  number: number;
  title: string;
  duration: string;
  thumbnail: string;
  videoUrl: string;
  videoType?: VideoSourceType;
  youtubeId?: string;
  isFree: boolean; // Ep 1 (ou prévias) grátis, Ep 2+ VIP
  synopsis: string;
}

export interface Dorama {
  id: string;
  title: string;
  originalTitle: string;
  synopsis: string;
  country: Country;
  year: number;
  matchScore: number;
  ageRating: string;
  genres: Genre[];
  posterUrl: string;
  bannerUrl: string;
  episodesCount: number;
  episodes: Episode[];
  isTop10?: boolean;
  top10Rank?: number;
  isTrending?: boolean;
  isDubbed: boolean;
  hasSubtitles: boolean;
  isVertical?: boolean; // Mini dorama formato 9:16 (estilo Doramei / ReelShort)
  viewsCount: string;
}

export interface UserSubscription {
  isVip: boolean;
  planName: string;
  price: number;
  expiresAt?: string;
  paymentMethod?: 'pix' | 'credit_card' | 'pinpay';
}

export interface PinpayConfig {
  checkoutUrl: string;
  apiToken: string;
  webhookSecret: string;
}

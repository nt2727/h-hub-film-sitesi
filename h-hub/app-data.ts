
import { Movie } from './definitions';

const SAMPLE_VIDEOS = [
  "https://assets.mixkit.co/videos/preview/mixkit-stars-in-the-night-sky-shining-brightly-39748-large.mp4",
  "https://assets.mixkit.co/videos/preview/mixkit-cyberpunk-city-street-at-night-with-neon-lights-40142-large.mp4"
];

export const MOCK_MOVIES: Movie[] = [
  {
    id: '1',
    title: 'Spider-Man: Across the Universe',
    description: 'Miles Morales, çoklu evrenin derinliklerine savrulurken evrenin varlığını korumaya çalışan bir Örümcek Ekibi ile karşılaşır.',
    imageUrl: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?auto=format&fit=crop&q=80&w=800',
    videoUrl: SAMPLE_VIDEOS[1],
    genre: 'Aksiyon',
    rating: 8.9,
    year: 2023,
    isForKids: true,
    director: 'Joaquim Dos Santos',
    cast: ['Shameik Moore', 'Hailee Steinfeld'],
    duration: '2s 20dk'
  },
  {
    id: '2',
    title: 'Interstellar',
    description: 'Bir grup kaşif, insanlığın hayatta kalmasını sağlamak için bir solucan deliğinden geçerek uzayın derinliklerine yolculuk yapar.',
    imageUrl: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&q=80&w=800',
    videoUrl: SAMPLE_VIDEOS[0],
    genre: 'Bilim Kurgu',
    rating: 8.7,
    year: 2014,
    isForKids: false,
    director: 'Christopher Nolan',
    cast: ['Matthew McConaughey', 'Anne Hathaway'],
    duration: '2s 49dk'
  },
  {
    id: '3',
    title: 'Minions: The Rise of Gru',
    description: 'On iki yaşındaki bir çocuğun dünyanın en büyük süper kötüsü olma hayalinin anlatılmamış hikayesi.',
    imageUrl: 'https://images.unsplash.com/photo-1593085512500-5d55148d6f0d?auto=format&fit=crop&q=80&w=800',
    genre: 'Animasyon',
    rating: 6.6,
    year: 2022,
    isForKids: true,
    duration: '1s 27dk'
  }
];

export const MOCK_SERIES: Movie[] = [
  {
    id: 's1',
    title: 'The Last of Us',
    description: 'Küresel bir pandeminin medeniyeti yok etmesinin ardından, sertleşmiş bir hayatta kalan, 14 yaşındaki bir kızın sorumluluğunu alır.',
    imageUrl: 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?auto=format&fit=crop&q=80&w=800',
    genre: 'Dram',
    rating: 8.8,
    year: 2023,
    isForKids: false,
    duration: '1 Sezon'
  },
  {
    id: 's2',
    title: 'Bluey',
    description: 'Bir Blue Heeler yavrusu ve ailesinin bitmek bilmeyen enerjisi.',
    imageUrl: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=800',
    genre: 'Animasyon',
    rating: 9.6,
    year: 2018,
    isForKids: true,
    duration: '3 Sezon'
  }
];

export const TRANSLATIONS = {
  tr: {
    nav_home: 'Ana Sayfa', nav_movies: 'Filmler', nav_series: 'Diziler', nav_mylist: 'Listem', nav_popular: 'Popüler',
    kids_mode_active: 'ÇOCUK MODU AKTİF', filter_title: 'FİLTRELE', filter_all: 'Tümü', filter_action: 'Aksiyon',
    filter_sci_fi: 'B. Kurgu', filter_animation: 'Animasyon', filter_drama: 'Dram',
    ai_review_title: 'Gemini Analizi', ai_pros: 'Neyi Seveceksin?', ai_cons: 'Dikkat Et', ai_verdict: 'Karar',
    community_feed: 'Topluluk Akışı', watch_now: 'Hemen İzle', more_info: 'Detaylı Bilgi',
    ai_search_title: 'AI Akıllı Öneriler', ai_search_placeholder: 'Nasıl bir film arıyorsunuz?',
    ai_search_button: 'Öner', ai_search_clear: 'Temizle',
    settings_title: 'AYARLAR', settings_tab_profile: 'Profil', settings_tab_appearance: 'Görünüm',
    settings_tab_playback: 'Oynatma', settings_tab_security: 'Güvenlik', settings_theme_mode: 'Tema Modu',
    settings_lang_mode: 'Dil', settings_saved: 'Kaydedildi',
    sidebar_search: 'Ara', sidebar_home: 'Ana Sayfa', sidebar_community: 'Topluluk',
    sidebar_mylist: 'Listem', sidebar_later: 'Daha Sonra', sidebar_store: 'Mağaza', sidebar_settings: 'Ayarlar',
    popular_movies: 'Popüler Filmler'
  },
  en: {
    nav_home: 'Home', nav_movies: 'Movies', nav_series: 'Series', nav_mylist: 'My List', nav_popular: 'Popular',
    kids_mode_active: 'KIDS MODE ACTIVE', filter_title: 'FILTER', filter_all: 'All', filter_action: 'Action',
    filter_sci_fi: 'Sci-Fi', filter_animation: 'Animation', filter_drama: 'Drama',
    ai_review_title: 'Gemini Insight', ai_pros: 'What You\'ll Love', ai_cons: 'Keep in Mind', ai_verdict: 'The Verdict',
    community_feed: 'Community Feed', watch_now: 'Watch Now', more_info: 'More Info',
    ai_search_title: 'AI Smart Recommendations', ai_search_placeholder: 'What are you looking for?',
    ai_search_button: 'Suggest', ai_search_clear: 'Clear',
    settings_title: 'SETTINGS', settings_tab_profile: 'Profile', settings_tab_appearance: 'Appearance',
    settings_tab_playback: 'Playback', settings_tab_security: 'Security', settings_theme_mode: 'Theme Mode',
    settings_lang_mode: 'Language', settings_saved: 'Saved',
    sidebar_search: 'Search', sidebar_home: 'Home', sidebar_community: 'Community',
    sidebar_mylist: 'My List', sidebar_later: 'Watch Later', sidebar_store: 'Store', sidebar_settings: 'Settings',
    popular_movies: 'Popular Movies'
  }
};

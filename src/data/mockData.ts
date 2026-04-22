export interface Movie {
  id: string;
  title: string;
  year: number;
  rating: number;
  duration: string;
  genres: string[];
  synopsis: string;
  poster: string;
  backdrop: string;
  languages: string[];
  hd: boolean;
  pg: string;
  actors: { name: string; avatar: string }[];
}

export interface Series {
  id: string;
  title: string;
  year: number;
  rating: number;
  seasons: number;
  genres: string[];
  synopsis: string;
  poster: string;
  backdrop: string;
  languages: string[];
  hd: boolean;
  pg: string;
  episodes: { season: number; number: number; title: string; languages: string[] }[];
  actors: { name: string; avatar: string }[];
}

export interface Channel {
  id: string;
  number: string;
  name: string;
  category: string;
  logo: string;
  country: string;
}

export interface RadioStation {
  id: string;
  number: string;
  name: string;
  genre: string;
  logo: string;
}

export const movies: Movie[] = [
  {
    id: 'm1', title: 'Avatar: The Way of Water', year: 2022, rating: 7.6, duration: '3h 12m',
    genres: ['Ciencia Ficcion', 'Aventura', 'Accion'],
    synopsis: 'Jake Sully vive con su nueva familia en el planeta Pandora. Cuando una amenaza familiar regresa, Jake debe trabajar con Neytiri y el ejercito de la tribu para proteger su hogar.',
    poster: '/images/poster-avatar2.jpg', backdrop: '/images/hero-banner.jpg',
    languages: ['ES', 'EN'], hd: true, pg: 'PG-13',
    actors: [
      { name: 'Sam Worthington', avatar: '' },
      { name: 'Zoe Saldana', avatar: '' },
      { name: 'Sigourney Weaver', avatar: '' },
      { name: 'Kate Winslet', avatar: '' },
      { name: 'Cliff Curtis', avatar: '' },
      { name: 'Edie Falco', avatar: '' },
    ]
  },
  {
    id: 'm2', title: 'The Wild Robot', year: 2024, rating: 8.2, duration: '1h 42m',
    genres: ['Animacion', 'Aventura', 'Familiar'],
    synopsis: 'Un robot llamado Roz naufraga en una isla deshabitada y debe aprender a adaptarse al duro entorno, gradualmente construyendo relaciones con los animales de la isla.',
    poster: '/images/poster-wild-robot.jpg', backdrop: '/images/hero-got.jpg',
    languages: ['ES', 'EN'], hd: true, pg: 'PG',
    actors: [
      { name: 'Lupita Nyongo', avatar: '' },
      { name: 'Pedro Pascal', avatar: '' },
      { name: 'Kit Connor', avatar: '' },
      { name: 'Bill Nighy', avatar: '' },
    ]
  },
  {
    id: 'm3', title: 'Lost Woods', year: 2016, rating: 8.7, duration: '2h 30m',
    genres: ['Terror', 'Ciencia Ficcion', 'Drama'],
    synopsis: 'Cuando un nino desaparece, su madre, el jefe de policia y sus amigos deben confrontar fuerzas terrorificas para recuperarlo.',
    poster: '/images/poster-stranger-things.jpg', backdrop: '/images/login-bg.jpg',
    languages: ['ES', 'EN'], hd: true, pg: 'TV-14',
    actors: [
      { name: 'Millie Bobby Brown', avatar: '' },
      { name: 'Finn Wolfhard', avatar: '' },
      { name: 'Noah Schnapp', avatar: '' },
      { name: 'Caleb McLaughlin', avatar: '' },
      { name: 'Gaten Matarazzo', avatar: '' },
    ]
  },
  {
    id: 'm4', title: 'The Alchemist', year: 2008, rating: 9.5, duration: '5 temporadas',
    genres: ['Crimen', 'Drama', 'Suspenso'],
    synopsis: 'Un profesor de quimica de secundaria diagnosticado con cancer pulmonar inoperable se convierte en fabricante de metanfetaminas para asegurar el futuro de su familia.',
    poster: '/images/poster-breaking-bad.jpg', backdrop: '/images/hero-banner.jpg',
    languages: ['ES', 'EN'], hd: true, pg: 'TV-MA',
    actors: [
      { name: 'Bryan Cranston', avatar: '' },
      { name: 'Aaron Paul', avatar: '' },
      { name: 'Anna Gunn', avatar: '' },
      { name: 'Dean Norris', avatar: '' },
    ]
  },
  {
    id: 'm5', title: 'Avatar', year: 2009, rating: 7.9, duration: '2h 42m',
    genres: ['Ciencia Ficcion', 'Accion', 'Aventura'],
    synopsis: 'Un marine paraplejico es enviado a Pandora en una mision especial y se debate entre seguir sus ordenes y proteger el mundo que siente como su hogar.',
    poster: '/images/poster-avatar.jpg', backdrop: '/images/hero-banner.jpg',
    languages: ['ES', 'EN'], hd: true, pg: 'PG-13',
    actors: [
      { name: 'Sam Worthington', avatar: '' },
      { name: 'Zoe Saldana', avatar: '' },
      { name: 'Sigourney Weaver', avatar: '' },
      { name: 'Stephen Lang', avatar: '' },
    ]
  },
  {
    id: 'm6', title: 'Bluey: La Pelicula', year: 2025, rating: 8.5, duration: '1h 25m',
    genres: ['Animacion', 'Familiar', 'Comedia'],
    synopsis: 'Bluey y su familia emprenden una gran aventura llena de juegos, imaginacion y diversion.',
    poster: '/images/poster-bluey.jpg', backdrop: '/images/hero-got.jpg',
    languages: ['ES', 'EN'], hd: true, pg: 'G',
    actors: [
      { name: 'David McCormack', avatar: '' },
      { name: 'Melanie Zanetti', avatar: '' },
    ]
  },
  {
    id: 'm7', title: 'Elite Juegos', year: 2018, rating: 7.2, duration: '8 temporadas',
    genres: ['Drama', 'Crimen', 'Misterio'],
    synopsis: 'Tres jovenes de clase obrera reciben becas para asistir a una exclusiva escuela privada en Espana, donde chocan con los estudiantes ricos y acaban envueltos en un asesinato.',
    poster: '/images/poster-elite.jpg', backdrop: '/images/login-bg.jpg',
    languages: ['ES'], hd: true, pg: 'TV-MA',
    actors: [
      { name: 'Itzan Escamilla', avatar: '' },
      { name: 'Miguel Bernardeau', avatar: '' },
      { name: 'Aron Piper', avatar: '' },
      { name: 'Omar Ayuso', avatar: '' },
    ]
  },
];

export const series: Series[] = [
  {
    id: 's1', title: 'Elite Juegos', year: 2018, rating: 7.2, seasons: 8,
    genres: ['Drama', 'Crimen', 'Misterio'],
    synopsis: 'Tres jovenes de clase obrera reciben becas para una exclusiva escuela privada en Espana, donde chocan con los estudiantes ricos.',
    poster: '/images/poster-elite.jpg', backdrop: '/images/login-bg.jpg',
    languages: ['ES'], hd: true, pg: 'TV-MA',
    episodes: [
      { season: 1, number: 1, title: 'Bienvenidos', languages: ['ES', 'EN'] },
      { season: 1, number: 2, title: 'Deseo', languages: ['ES'] },
      { season: 1, number: 3, title: 'El asesinato', languages: ['ES', 'EN'] },
      { season: 1, number: 4, title: 'La fiesta', languages: ['ES'] },
      { season: 1, number: 5, title: 'Secreto revelado', languages: ['ES', 'EN'] },
    ],
    actors: [
      { name: 'Itzan Escamilla', avatar: '' },
      { name: 'Miguel Bernardeau', avatar: '' },
    ]
  },
  {
    id: 's2', title: 'Lost Woods', year: 2016, rating: 8.7, seasons: 4,
    genres: ['Terror', 'Ciencia Ficcion', 'Drama'],
    synopsis: 'Cuando un nino desaparece, su madre y sus amigos deben confrontar fuerzas sobrenaturales para recuperarlo.',
    poster: '/images/poster-stranger-things.jpg', backdrop: '/images/login-bg.jpg',
    languages: ['ES', 'EN'], hd: true, pg: 'TV-14',
    episodes: [
      { season: 1, number: 1, title: 'La desaparicion de Will', languages: ['ES', 'EN'] },
      { season: 1, number: 2, title: 'La chica rara', languages: ['ES', 'EN'] },
      { season: 1, number: 3, title: 'Luces de Navidad', languages: ['ES', 'EN'] },
    ],
    actors: [
      { name: 'Millie Bobby Brown', avatar: '' },
      { name: 'Finn Wolfhard', avatar: '' },
    ]
  },
  {
    id: 's3', title: 'The Alchemist', year: 2008, rating: 9.5, seasons: 5,
    genres: ['Crimen', 'Drama', 'Suspenso'],
    synopsis: 'Un profesor de quimica con cancer se convierte en fabricante de drogas para asegurar el futuro de su familia.',
    poster: '/images/poster-breaking-bad.jpg', backdrop: '/images/hero-banner.jpg',
    languages: ['ES', 'EN'], hd: true, pg: 'TV-MA',
    episodes: [
      { season: 1, number: 1, title: 'Pilot', languages: ['ES', 'EN'] },
      { season: 1, number: 2, title: "Cat's in the Bag...", languages: ['ES', 'EN'] },
      { season: 1, number: 3, title: '...And the Bag\'s in the River', languages: ['ES', 'EN'] },
    ],
    actors: [
      { name: 'Bryan Cranston', avatar: '' },
      { name: 'Aaron Paul', avatar: '' },
    ]
  },
];

export const channels: Channel[] = [
  { id: 'c1', number: '0001', name: 'Univision', category: 'Argentina', logo: '', country: 'AR' },
  { id: 'c2', number: '0002', name: 'TV Publica', category: 'Argentina', logo: '', country: 'AR' },
  { id: 'c3', number: '0003', name: 'El Trece', category: 'Argentina', logo: '', country: 'AR' },
  { id: 'c4', number: '0004', name: 'Telefe', category: 'Argentina', logo: '', country: 'AR' },
  { id: 'c5', number: '0005', name: 'America TV', category: 'Argentina', logo: '', country: 'AR' },
  { id: 'c6', number: '0006', name: 'C5N', category: 'Argentina', logo: '', country: 'AR' },
  { id: 'c7', number: '0007', name: 'TN', category: 'Argentina', logo: '', country: 'AR' },
  { id: 'c8', number: '0008', name: 'Cronica TV', category: 'Argentina', logo: '', country: 'AR' },
  { id: 'c9', number: '0009', name: 'TyC Sports', category: 'Argentina', logo: '', country: 'AR' },
  { id: 'c10', number: '0010', name: 'ESPN', category: 'Deportes', logo: '', country: 'US' },
  { id: 'c11', number: '0011', name: 'Fox Sports', category: 'Deportes', logo: '', country: 'US' },
  { id: 'c12', number: '0012', name: 'HBO', category: 'Peliculas', logo: '', country: 'US' },
  { id: 'c13', number: '0013', name: 'Cinemax', category: 'Peliculas', logo: '', country: 'US' },
  { id: 'c14', number: '0014', name: 'Discovery', category: 'Documentales', logo: '', country: 'US' },
  { id: 'c15', number: '0015', name: 'National Geographic', category: 'Documentales', logo: '', country: 'US' },
];

export const radioStations: RadioStation[] = [
  { id: 'r1', number: '0001', name: 'La Tremenda Corte', genre: 'Comedia', logo: '' },
  { id: 'r2', number: '0002', name: 'La Mega 97.9', genre: 'Musica', logo: '' },
  { id: 'r3', number: '0003', name: 'Los 40 Principales', genre: 'Pop', logo: '' },
  { id: 'r4', number: '0004', name: 'Radio Disney', genre: 'Kids', logo: '' },
  { id: 'r5', number: '0005', name: 'FM Rock & Pop', genre: 'Rock', logo: '' },
  { id: 'r6', number: '0006', name: 'La 100', genre: 'Pop', logo: '' },
];

export const movieCategories = [
  'Preferencia', 'Recien Agregado', 'Estreno', 'Oscar', 
  '300 Mejores R. Tomatoes', 'Cine de Fe', 
  'Clasicos Walt Disney', 'Marvel & DC Comics', 'Recomendadas I.A',
  'Peliculas Espanolas', 'Peliculas Latinoamericanas', 'Peliculas Argentinas',
  'Cine Mexicano', 'Cine Colombiano', 'Anime'
];

export const seriesCategories = [
  'Preferencia', 'Recien Agregado', 'Recomendadas',
  'Series Argentinas', 'Series Colombianas', 'Series Espanolas',
  'Netflix', 'Anime', 'Series Coreanas', 'Series Mexicanas'
];

export const channelCategories = [
  'Todos', 'Favoritos', '-PPV-', '24/7',
  'Argentina', 'Bolivia', 'Brasil', 'Canada', 'Chile', 'Colombia',
  'Costa Rica', 'Cuba', 'Deportes', 'Disney', 'Documentales',
  'Ecuador', 'El Salvador', 'Guatemala', 'Honduras', 'Infantil',
  'Mariachi', 'Mexico', 'Musica', 'Nicaragua', 'Noticias',
  'Panama', 'Paraguay', 'Peliculas', 'Peru', 'Pluto TV',
  'Premium', 'Puerto Rico', 'Punta Cana', 'Republica Dominicana',
  'TDT', 'Uruguay', 'Venezuela'
];

export const docCategories = [
  'National Geographic', 'History Channel', 'BBC', 'Discovery',
  'Nat Geo Wild', 'Animal Planet', 'Science Channel', 'Smithsonian'
];

export const concertCategories = [
  'Pop', 'Rock', 'Salsa', 'Bachata', 'Reggaeton', 
  'Hip Hop', 'Christian', 'Electronica', 'Jazz', 'Clasica'
];

export const navItems = [
  { id: 'movies', label: 'Peliculas', labelEn: 'Movies', icon: 'Film' },
  { id: 'series', label: 'Series', labelEn: 'Series', icon: 'Tv' },
  { id: 'liveTv', label: 'Canales TV', labelEn: 'Live TV', icon: 'RadioTower' },
  { id: 'radio', label: 'Radio', labelEn: 'Radio', icon: 'Radio' },
  { id: 'documentaries', label: 'Documentales', labelEn: 'Documentaries', icon: 'BookOpen' },
  { id: 'concerts', label: 'Conciertos', labelEn: 'Concerts', icon: 'Music' },
  { id: 'settings', label: 'Ajustes', labelEn: 'Settings', icon: 'Settings' },
  { id: 'exit', label: 'Salir', labelEn: 'Exit', icon: 'LogOut' },
];

import { MysticalPackage, Module, Announcement, Student } from '../types/mystical';

export const packages: MysticalPackage[] = [
  {
    id: 'awakening',
    name: 'L\'Éveil',
    price: 29.99,
    description: 'Découvrez les fondamentaux de la spiritualité africaine',
    features: [
      'Accès à 5 modules introductifs',
      'Communauté d\'apprentissage',
      'Ressources en PDF',
      'Support email'
    ],
    modules: 5,
    color: '#D4A574'
  },
  {
    id: 'illumination',
    name: 'L\'Illumination',
    price: 59.99,
    description: 'Approfondissez votre compréhension des sciences anciennes',
    features: [
      'Accès à 15 modules avancés',
      'Sessions mensuelles avec les maîtres',
      'Certification interactive',
      'Ressources illimitées',
      'Groupe privé'
    ],
    modules: 15,
    color: '#8B5E3C'
  },
  {
    id: 'transcendence',
    name: 'La Transcendance',
    price: 99.99,
    description: 'Maîtrisez les pratiques ancestrales transformantes',
    features: [
      'Accès complet à tous les modules',
      'Mentoring personnalisé',
      'Retraites mensuelles virtuelles',
      'Certification avancée',
      'Accès aux archives complètes',
      'Priorité support 24/7'
    ],
    modules: 30,
    color: '#2F4F4F'
  },
  {
    id: 'mastery',
    name: 'La Maîtrise',
    price: 199.99,
    description: 'Devenez praticien et enseignant de la sagesse ancestrale',
    features: [
      'Accès illimité à tout contenu',
      'Programme de certification complète',
      'Mentorat individuel permanent',
      'Retraites exclusives trimestrielles',
      'Droit d\'enseigner le matériel',
      'Communauté d\'élites',
      'Support prioritaire VIP'
    ],
    modules: 50,
    color: '#1A1A1A'
  }
];

export const modules: Module[] = [
  {
    id: 'module-1',
    title: 'Les Fondamentaux de la Cosmologie Bantoue',
    description: 'Comprendre la vision du monde des ancêtres',
    duration: '4 semaines',
    packageIds: ['awakening', 'illumination', 'transcendence', 'mastery'],
    lessons: [
      { id: 'lesson-1', title: 'Introduction à l\'Ubuntu', content: 'Explorer le concept fondamental de l\'Ubuntu', duration: '45 min' },
      { id: 'lesson-2', title: 'L\'Harmonie Cosmique', content: 'Découvrir l\'interconnexion universelle', duration: '50 min' }
    ]
  },
  {
    id: 'module-2',
    title: 'L\'Énergie Vitale et le Flux',
    description: 'Maîtriser les énergies invisibles',
    duration: '3 semaines',
    packageIds: ['illumination', 'transcendence', 'mastery'],
    lessons: [
      { id: 'lesson-3', title: 'Reconnaissance de l\'Énergie', content: 'Sentir et reconnaître les différentes énergies', duration: '60 min' },
      { id: 'lesson-4', title: 'Circulation du Flux', content: 'Techniques pour diriger l\'énergie', duration: '55 min' }
    ]
  },
  {
    id: 'module-3',
    title: 'Rituel et Cérémonie Sacrée',
    description: 'Les secrets des pratiques anciennes',
    duration: '6 semaines',
    packageIds: ['transcendence', 'mastery'],
    lessons: [
      { id: 'lesson-5', title: 'Préparation Sacrée', content: 'Comment se préparer rituellement', duration: '40 min' },
      { id: 'lesson-6', title: 'Cérémonies de Transformation', content: 'Rituals puissants de transformation', duration: '75 min' }
    ]
  },
  {
    id: 'module-4',
    title: 'Enseignement et Leadership Spirituel',
    description: 'Devenir un guide pour d\'autres',
    duration: '8 semaines',
    packageIds: ['mastery'],
    lessons: [
      { id: 'lesson-7', title: 'Le Rôle du Maître', content: 'Responsabilités du leader spirituel', duration: '90 min' },
      { id: 'lesson-8', title: 'Transmission du Savoir', content: 'Comment transmettre efficacement', duration: '80 min' }
    ]
  }
];

export const announcements: Announcement[] = [
  {
    id: 'ann-1',
    title: 'Bienvenue dans Notre Communauté',
    content: 'Nous sommes honorés de vous accueillir dans cette école de sagesse ancestrale. Votre voyage spirituel commence maintenant.',
    date: new Date('2024-01-15'),
    packageIds: ['awakening', 'illumination', 'transcendence', 'mastery']
  },
  {
    id: 'ann-2',
    title: 'Session Spéciale avec les Anciens',
    content: 'Rejoignez nos maîtres pour une session exclusive sur les sciences ancestrales. Dates : chaque jeudi à 19h UTC.',
    date: new Date('2024-01-18'),
    packageIds: ['illumination', 'transcendence', 'mastery']
  },
  {
    id: 'ann-3',
    title: 'Retraite de Transcendance',
    content: 'Immergez-vous dans une expérience profonde de transformation spirituelle. 7 jours intensifs de pratique et méditation.',
    date: new Date('2024-01-20'),
    packageIds: ['transcendence', 'mastery']
  }
];

export const mockStudents: Student[] = [
  {
    id: '1',
    name: 'Amara Diallo',
    email: 'amara@example.com',
    country: 'Sénégal',
    photo: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
    packageId: 'illumination',
    enrolledAt: new Date('2024-01-10'),
    paymentStatus: 'completed'
  },
  {
    id: '2',
    name: 'Kwasi Mensah',
    email: 'kwasi@example.com',
    country: 'Ghana',
    photo: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=400',
    packageId: 'transcendence',
    enrolledAt: new Date('2024-01-05'),
    paymentStatus: 'completed'
  }
];

export type PortfolioCategory = 'electric' | 'apa-canal';
export type PortfolioFilter = 'toate' | PortfolioCategory;
export type CountyFilter = 'Toate' | 'Iași' | 'Vaslui' | 'Bacău';

export interface UtilityService {
  id: string;
  name: string;
  voltageOrSpec: string;
  summary: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
}

export interface PortfolioProject {
  id: string;
  index: string;
  title: string;
  location: string;
  county: Exclude<CountyFilter, 'Toate'>;
  category: PortfolioCategory;
}

export interface CareerOpening {
  id: string;
  title: string;
  accreditation: string;
  summary: string;
  highlights: string[];
}

export const COMPANY_INFO = {
  brand: 'LUCIMAR',
  legalName: 'LUCIMAR S.R.L.',
  foundedYear: 1996,
  city: 'Iași',
  address: 'România, Iași, Bdul Chimiei 85B, 700361',
  shortAddress: 'Bdul Chimiei 85B, 700361, Iași',
  email: 'lucimar_ro@yahoo.com',
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Bulevardul+Chimiei+85B+Iasi',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Bulevardul+Chimiei+85B,+Ia%C8%99i&output=embed',
  headline: 'Infrastructură durabilă pentru comunități.',
  subheadline:
    'Construim viitorul prin rețele edilitare sigure: electricitate de medie tensiune (20kV), apă, canalizare și gaze naturale. Execuție autorizată ANRE și certificată ISO în regiunea Moldovei.',
  aboutLead:
    'La LUCIMAR, transformăm planurile de infrastructură utilitară în rețele perfect sigure și durabile. Cu o prezență remarcabilă în regiune, suntem un garant al calității tehnice în execuția rețelelor electrice de medie tensiune, precum și a sistemelor edilitare de alimentare cu apă sau canalizare.',
  aboutClosing:
    'Fiecare proiect finalizat reflectă angajamentul nostru de a respecta mediul înconjurător și standardele tehnice severe.',
};

export const CERTIFICATIONS = [
  {
    id: 'anre',
    code: 'Atestat ANRE',
    issuer: 'Autoritatea Națională de Reglementare în Domeniul Energiei',
    scope: 'Proiectare și execuție rețele electrice de distribuție și sisteme de gaze naturale.',
  },
  {
    id: 'iso-9001',
    code: 'ISO 9001',
    issuer: 'SRAC Cert România',
    scope: 'Sistem de management al calității certificat pentru lucrări edilitare și instalații.',
  },
  {
    id: 'iso-14001',
    code: 'ISO 14001',
    issuer: 'SRAC Cert România',
    scope: 'Sistem de management de mediu aplicat execuției și mentenanței în șantier.',
  },
];

export const UTILITY_SERVICES: UtilityService[] = [
  {
    id: 'retele-electrice',
    name: 'Rețele Electrice (Medie & Joasă Tensiune)',
    voltageOrSpec: '0.4kV – 20kV · Atestat ANRE',
    summary:
      'Execuție și reparații posturi de transformare, devieri de traseu și intervenții rapide la rețele electrice de 0.4kV – 20kV pentru zone rezidențiale și parcuri industriale.',
    deliverables: [
      'Posturi de transformare & linii LEA/LES',
      'Devieri de rețele 20kV pentru parcuri industriale',
      'Intervenții și reconstrucții după calamități',
    ],
    image: './images/infra-electric.jpg',
    imageAlt: 'Linii electrice aeriene de medie tensiune 20kV și post de transformare pe stâlp',
  },
  {
    id: 'apa-canalizare',
    name: 'Apă și Canalizare',
    voltageOrSpec: 'Sisteme edilitare urbane & rurale',
    summary:
      'Înființare și extindere sisteme de distribuție apă potabilă și rețele de canalizare menajeră în localități urbane și rurale, cu utilaje și echipe proprii.',
    deliverables: [
      'Înființare & extindere rețele alimentare cu apă',
      'Rețele de canalizare menajeră și cămine',
      'Lucrări complexe pentru administrații publice & dezvolatori',
    ],
    image: './images/infra-water.jpg',
    imageAlt: 'Conducte magistrale de apă potabilă, vane de sectorizare și colector edilitar subteran',
  },
  {
    id: 'gaze-naturale',
    name: 'Gaze Naturale',
    voltageOrSpec: 'Proiectare & Execuție ANRE',
    summary:
      'Proiectare și dezvoltare completă de branșamente și rețele de distribuție a gazelor naturale, autorizate ANRE, executate cu proceduri stricte de verificare.',
    deliverables: [
      'Branșamente și extinderi rețele de distribuție',
      'Stații de reglare, măsurare și vane de linie',
      'Verificări de presiune și recepție reglementată',
    ],
    image: './images/infra-gas.jpg',
    imageAlt: 'Conductă de distribuție gaze naturale și stație de reglare cu armături industriale',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  // 14 Rețele Electrice
  {
    id: 'el-01',
    index: '01',
    title: 'Alimentare cu energie electrică 20kV Parc Industrial 2 Miroslava',
    location: 'Iași (Com. Miroslava)',
    county: 'Iași',
    category: 'electric',
  },
  {
    id: 'el-02',
    index: '02',
    title: 'Reconstrucție rețea electrică 0,4kV Pârcovaci',
    location: 'Iași (Pârcovaci)',
    county: 'Iași',
    category: 'electric',
  },
  {
    id: 'el-03',
    index: '03',
    title: 'Reconstrucție rețea electrică 0,4kV Valea Adâncă, Com. Miroslava',
    location: 'Iași (Com. Miroslava)',
    county: 'Iași',
    category: 'electric',
  },
  {
    id: 'el-04',
    index: '04',
    title: 'Reconstrucție rețea electrică 0,4kV Ciurea, Comuna Ciurea',
    location: 'Iași (Com. Ciurea)',
    county: 'Iași',
    category: 'electric',
  },
  {
    id: 'el-05',
    index: '05',
    title: 'Alimentare cu energie electrică 0.4–20kV Sistem de apă Com. Ciortești',
    location: 'Iași (Com. Ciortești)',
    county: 'Iași',
    category: 'electric',
  },
  {
    id: 'el-06',
    index: '06',
    title: 'Reconstrucție rețea electrică 0,4kV Comuna Tansa',
    location: 'Iași (Com. Tansa)',
    county: 'Iași',
    category: 'electric',
  },
  {
    id: 'el-07',
    index: '07',
    title: 'Reparații rețele electrice 0.4–20kV după calamități',
    location: 'Județul Vaslui',
    county: 'Vaslui',
    category: 'electric',
  },
  {
    id: 'el-08',
    index: '08',
    title: 'Reparații rețele electrice 0.4–20kV după calamități',
    location: 'Județul Iași',
    county: 'Iași',
    category: 'electric',
  },
  {
    id: 'el-09',
    index: '09',
    title: 'Deviere rețele electrice 20kV Parc Industrial 1 Miroslava',
    location: 'Iași (Com. Miroslava)',
    county: 'Iași',
    category: 'electric',
  },
  {
    id: 'el-10',
    index: '10',
    title: 'Reconstrucție rețea electrică 0,4kV Ursoaia, Comuna Românești',
    location: 'Iași (Com. Românești)',
    county: 'Iași',
    category: 'electric',
  },
  {
    id: 'el-11',
    index: '11',
    title: 'Reparații rețele electrice 0,4kV Comuna Nicolae Bălcescu',
    location: 'Bacău (Com. N. Bălcescu)',
    county: 'Bacău',
    category: 'electric',
  },
  {
    id: 'el-12',
    index: '12',
    title: 'Alimentare cu energie electrică 0.4–20kV Sistem de apă Com. Cristești',
    location: 'Iași (Com. Cristești)',
    county: 'Iași',
    category: 'electric',
  },
  {
    id: 'el-13',
    index: '13',
    title: 'Reconstrucție rețea electrică 0,4kV Comuna Lungani',
    location: 'Iași (Com. Lungani)',
    county: 'Iași',
    category: 'electric',
  },
  {
    id: 'el-14',
    index: '14',
    title: 'Reconstrucție rețea electrică 0,4kV Comuna Sinești',
    location: 'Iași (Com. Sinești)',
    county: 'Iași',
    category: 'electric',
  },
  // 15 Utilitare Fluide (Apă & Canal)
  {
    id: 'ac-15',
    index: '15',
    title: 'Extindere sisteme de alimentare cu apă',
    location: 'Comuna Miroslava, Iași',
    county: 'Iași',
    category: 'apa-canal',
  },
  {
    id: 'ac-16',
    index: '16',
    title: 'Extindere sistem de alimentare cu apă',
    location: 'Comuna Voinești, Iași',
    county: 'Iași',
    category: 'apa-canal',
  },
  {
    id: 'ac-17',
    index: '17',
    title: 'Extindere sistem de canalizare',
    location: 'Comuna Belcești, Iași',
    county: 'Iași',
    category: 'apa-canal',
  },
  {
    id: 'ac-18',
    index: '18',
    title: 'Înființare sistem de alimentare cu apă și canalizare',
    location: 'Comuna Drăgușeni, Iași',
    county: 'Iași',
    category: 'apa-canal',
  },
  {
    id: 'ac-19',
    index: '19',
    title: 'Înființare sistem de alimentare cu apă și canalizare',
    location: 'Comuna Șcheia, Iași',
    county: 'Iași',
    category: 'apa-canal',
  },
  {
    id: 'ac-20',
    index: '20',
    title: 'Înființare sistem de alimentare cu apă și canalizare (I)',
    location: 'Comuna Mironeasa, Iași',
    county: 'Iași',
    category: 'apa-canal',
  },
  {
    id: 'ac-21',
    index: '21',
    title: 'Înființare sistem de alimentare cu apă și canalizare (II)',
    location: 'Comuna Mironeasa, Iași',
    county: 'Iași',
    category: 'apa-canal',
  },
  {
    id: 'ac-22',
    index: '22',
    title: 'Înființare sistem de alimentare cu apă',
    location: 'Comuna Golăiești, Iași',
    county: 'Iași',
    category: 'apa-canal',
  },
  {
    id: 'ac-23',
    index: '23',
    title: 'Extindere sistem de canalizare',
    location: 'Comuna Ruginoasa, Iași',
    county: 'Iași',
    category: 'apa-canal',
  },
  {
    id: 'ac-24',
    index: '24',
    title: 'Extindere sistem de canalizare',
    location: 'Comuna Ciurea, Iași',
    county: 'Iași',
    category: 'apa-canal',
  },
  {
    id: 'ac-25',
    index: '25',
    title: 'Înființare sistem de alimentare cu apă',
    location: 'Comuna Aroneanu, Iași',
    county: 'Iași',
    category: 'apa-canal',
  },
  {
    id: 'ac-26',
    index: '26',
    title: 'Înființare sistem de alimentare cu apă (Etapa II)',
    location: 'Comuna Aroneanu, Iași',
    county: 'Iași',
    category: 'apa-canal',
  },
  {
    id: 'ac-27',
    index: '27',
    title: 'Înființare sistem de alimentare cu apă',
    location: 'Comuna Cristești, Iași',
    county: 'Iași',
    category: 'apa-canal',
  },
  {
    id: 'ac-28',
    index: '28',
    title: 'Înființare sistem de alimentare cu apă',
    location: 'Comuna Horlești, Iași',
    county: 'Iași',
    category: 'apa-canal',
  },
  {
    id: 'ac-29',
    index: '29',
    title: 'Înființare sistem de alimentare cu apă',
    location: 'Comuna Gropnița, Iași',
    county: 'Iași',
    category: 'apa-canal',
  },
];

export const CAREER_OPENINGS: CareerOpening[] = [
  {
    id: 'career-inginer',
    title: 'Inginer instalații / rețele edilitare',
    accreditation: 'Studii tehnice · Șantier & Proiectare',
    summary: 'Coordonare execuție lucrări electrice, apă-canal sau gaze naturale, urmărire devize și calitate.',
    highlights: ['Mediu de lucru stabil', 'Echipamente moderne de protecție', 'Salarizare competitivă'],
  },
  {
    id: 'career-electrician',
    title: 'Electrician autorizat ANRE',
    accreditation: 'Autorizație ANRE 0.4kV – 20kV',
    summary: 'Lucrări pe rețele de joasă și medie tensiune, posturi de transformare și intervenții rapide.',
    highlights: ['Proiecte în Iași și Moldova', 'Dotare completă de protecție', 'Contract stabil pe termen lung'],
  },
  {
    id: 'career-gaze',
    title: 'Instalator gaze naturale autorizat ANRE',
    accreditation: 'Autorizație ANRE Gaze Naturale',
    summary: 'Execuție branșamente, extinderi rețele de distribuție și verificări tehnice conform normelor.',
    highlights: ['Proceduri clare SRAC ISO', 'Echipe sudate din teren', 'Salariu motivant'],
  },
  {
    id: 'career-utilaje',
    title: 'Instalator apă-canal & Operator utilaje',
    accreditation: 'Experiență lucrări edilitare / utilaje terasiere',
    summary: 'Montaj conducte edilitare, cămine, săpături mecanizate și refacere trasee pe șantiere locale.',
    highlights: ['Utilaje moderne proprii', 'Program organizat', 'Stabilitate din 1996'],
  },
];

import { Product, Brand, HistoricalMilestone } from './types';

import domPerignonImg from './assets/images/dom_perignon_vintage_1782823675673.jpg';
import guinnessStoutImg from './assets/images/guinness_stout_pint_1782823697196.jpg';
import louisXiiiImg from './assets/images/louis_xiii_cognac_1782823711814.jpg';
import jackDanielsImg from './assets/images/jack_daniels_whiskey_1782823755805.jpg';
import cocaColaImg from './assets/images/coca_cola_glass_bottle_1782823725500.jpg';
import heinekenImg from './assets/images/heineken_beer_bottle_1782823799069.jpg';
import veuveClicquotImg from './assets/images/veuve_clicquot_champagne_1782823768916.jpg';
import campariImg from './assets/images/campari_aperitivo_1782823782438.jpg';
import chateauMargauxImg from './assets/images/chateau_margaux_wine_1782823739804.jpg';
import johnnieWalkerImg from './assets/images/johnnie_walker_whisky_1782823813132.jpg';

export const BRANDS: Brand[] = [
  {
    id: 'moet-chandon',
    name: 'Moët & Chandon',
    founded: 1743,
    origin: 'France (Épernay)',
    color: '#D4AF37', // Gold
    description: 'La plus grande maison de Champagne au monde, fondée par Claude Moët. Synonyme de célébration, de prestige et d\'audace depuis près de trois siècles.',
    logo: '👑 MC'
  },
  {
    id: 'guinness',
    name: 'Guinness',
    founded: 1759,
    origin: 'Irlande (Dublin)',
    color: '#101010', // Dark Charcoal/Black
    description: 'La légendaire bière noire de Dublin, brassée à St. James\'s Gate sous un bail légendaire de 9 000 ans signé par Arthur Guinness en 1759.',
    logo: '🍀 G'
  },
  {
    id: 'remy-martin',
    name: 'Rémy Martin',
    founded: 1724,
    origin: 'France (Cognac)',
    color: '#8B1A2A', // Deep Red
    description: 'Maison spécialisée dans le Cognac Fine Champagne, assemblant les meilleures eaux-de-vie de Grande et Petite Champagne depuis 1724.',
    logo: '🏺 RM'
  },
  {
    id: 'jack-daniels',
    name: 'Jack Daniel\'s',
    founded: 1866,
    origin: 'États-Unis (Tennessee)',
    color: '#7F7F7F', // Silver/Grey
    description: 'La distillerie enregistrée la plus ancienne des États-Unis. Chaque goutte est filtrée à travers trois mètres de charbon de bois d\'érable.',
    logo: '🥃 JD'
  },
  {
    id: 'coca-cola',
    name: 'Coca-Cola',
    founded: 1886,
    origin: 'États-Unis (Atlanta)',
    color: '#F40009', // Red
    description: 'Créée par le pharmacien John Pemberton comme élixir médicinal. La boisson la plus célèbre au monde conserve sa formule jalousement gardée.',
    logo: '🔴 CC'
  },
  {
    id: 'heineken',
    name: 'Heineken',
    founded: 1873,
    origin: 'Pays-Bas (Amsterdam)',
    color: '#00B140', // Green
    description: 'La bière blonde internationale par excellence. Reconnue pour sa levure exclusive de type A qui lui confère ses notes fruitées caractéristiques.',
    logo: '⭐ H'
  },
  {
    id: 'veuve-clicquot',
    name: 'Veuve Clicquot',
    founded: 1772,
    origin: 'France (Reims)',
    color: '#FFB800', // Yellow-Orange
    description: 'La maison au célèbre étiquetage jaune. Madame Clicquot, la "Grande Dame de la Champagne", y inventa la table de remuage en 1816.',
    logo: '🥂 VC'
  },
  {
    id: 'campari',
    name: 'Campari',
    founded: 1860,
    origin: 'Italie (Milan)',
    color: '#FF003F', // Crimson Red
    description: 'L\'apéritif milanais iconique de couleur rouge vif, élaboré à partir d\'une infusion secrète d\'herbes amères, de plantes aromatiques et de fruits.',
    logo: '🍹 C'
  },
  {
    id: 'chateau-margaux',
    name: 'Château Margaux',
    founded: 1500, // Renaissance origin
    origin: 'France (Bordeaux)',
    color: '#5C061C', // Deep Purple
    description: 'Premier Grand Cru Classé en 1855, ce domaine historique de l\'appellation Margaux produit l\'un des vins les plus convoités au monde.',
    logo: '🍷 CM'
  },
  {
    id: 'johnnie-walker',
    name: 'Johnnie Walker',
    founded: 1820,
    origin: 'Écosse (Kilmarnock)',
    color: '#A0522D', // Bronze/Sienna
    description: 'Le pionnier du whisky d\'assemblage. Lancé par l\'épicier John Walker, son marcheur icône incarne la philosophie "Keep Walking".',
    logo: '🎩 JW'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Dom Pérignon Vintage',
    brand: 'Moët & Chandon',
    category: 'champagne',
    description: 'Le summum de la perfection champenoise. Élaboré exclusivement à partir de raisins d\'une seule année exceptionnelle.',
    history: 'Le moine bénédictin Dom Pierre Pérignon a poursuivi au XVIIe siècle l\'ambition de créer "le meilleur vin du monde". Cette cuvée légendaire, lancée en 1921, honore ses recherches pionnières sur la méthode champenoise traditionnelle de prise de mousse.',
    foundedYear: 1743,
    origin: 'France',
    price: 245,
    image: domPerignonImg,
    millesime: 'Millésime d\'Exception 2013',
    alcoholByVol: 12.5,
    volume: '75cl',
    isFeatured: true,
    brandColor: '#D4AF37'
  },
  {
    id: '2',
    name: 'Guinness Draught Extra Stout',
    brand: 'Guinness',
    category: 'beer',
    description: 'Bière noire de style Stout mondialement célèbre, onctueuse et couronnée d\'une mousse blanche dense et crémeuse.',
    history: 'En 1759, Arthur Guinness prend en location la brasserie désaffectée de St. James\'s Gate à Dublin pour un loyer annuel de 45 £ pendant 9 000 ans ! Son audace a donné naissance à la Stout la plus iconique du monde, célèbre pour son infusion d\'azote au service.',
    foundedYear: 1759,
    origin: 'Irlande',
    price: 4.5,
    image: guinnessStoutImg,
    millesime: 'Brassée à Dublin depuis 1759',
    alcoholByVol: 4.2,
    volume: '50cl',
    isFeatured: true,
    brandColor: '#E8C94F',
    glassFrost: true
  },
  {
    id: '3',
    name: 'Louis XIII de Rémy Martin',
    brand: 'Rémy Martin',
    category: 'spirit',
    description: 'Un chef-d\'œuvre d\'assemblage de plus de 1 200 eaux-de-vie issues exclusivement de Grande Champagne.',
    history: 'Créé en 1874 pour célébrer le règne du roi Louis XIII sous lequel la famille Rémy Martin s\'est installée en Charente, ce cognac d\'exception vieillit dans des fûts centenaires appelés tierçons. Chaque carafe en cristal faite main est numérotée individuellement.',
    foundedYear: 1724,
    origin: 'France',
    price: 3200,
    image: louisXiiiImg,
    millesime: 'Grande Champagne Cognac',
    alcoholByVol: 40,
    volume: '70cl',
    isFeatured: true,
    brandColor: '#8B1A2A'
  },
  {
    id: '4',
    name: 'Jack Daniel\'s Single Barrel Select',
    brand: 'Jack Daniel\'s',
    category: 'spirit',
    description: 'Whiskey haut de gamme sélectionné par le maître distillateur dans les hauteurs des chais pour un caractère unique et boisé.',
    history: 'Jasper Newton "Jack" Daniel enregistre sa distillerie du Tennessee en 1866. En utilisant l\'eau pure de la source souterraine Cave Spring Hollow sans aucun calcaire, il élabore un breuvage filtré goutte à goutte à travers le charbon de bois d\'érable selon le procédé de Lincoln County.',
    foundedYear: 1866,
    origin: 'États-Unis',
    price: 52,
    image: jackDanielsImg,
    millesime: 'Édition Single Barrel 2024',
    alcoholByVol: 45,
    volume: '70cl',
    isFeatured: false,
    brandColor: '#CCCCCC'
  },
  {
    id: '5',
    name: 'Coca-Cola Original Glass Bottle',
    brand: 'Coca-Cola',
    category: 'soft',
    description: 'La boisson gazeuse rafraîchissante originale servie dans son iconique bouteille en verre "contour" d\'époque.',
    history: 'Inventée le 8 mai 1886 à Atlanta par le pharmacien John Pemberton comme sirop reconstituant. Sa bouteille en verre exclusive, brevetée en 1915 pour être reconnue même dans le noir au toucher, reste un chef-d\'œuvre du design industriel mondial.',
    foundedYear: 1886,
    origin: 'États-Unis',
    price: 2.8,
    image: cocaColaImg,
    millesime: 'Formule Secrète de 1886',
    alcoholByVol: 0,
    volume: '33cl',
    isFeatured: true,
    brandColor: '#F40009'
  },
  {
    id: '6',
    name: 'Heineken Original Lager',
    brand: 'Heineken',
    category: 'beer',
    description: 'Une bière blonde de fermentation basse pure et équilibrée, brassée avec des ingrédients 100% naturels.',
    history: 'Gerard Adriaan Heineken fonde la brasserie à Amsterdam en 1873. En découvrant la levure exclusive "Heineken A-yeast" dans les années 1880, le brasseur garantit pour la première fois une clarté et un goût parfaitement constants qui conquièrent rapidement le monde entier.',
    foundedYear: 1873,
    origin: 'Pays-Bas',
    price: 3.2,
    image: heinekenImg,
    millesime: 'Médaille d\'Or Paris 1889',
    alcoholByVol: 5,
    volume: '33cl',
    isFeatured: false,
    brandColor: '#00B140',
    glassFrost: true
  },
  {
    id: '7',
    name: 'Veuve Clicquot Brut Carte Jaune',
    brand: 'Veuve Clicquot',
    category: 'champagne',
    description: 'L\'expression signature de la maison, équilibrant structure, fraîcheur et richesse aromatique.',
    history: 'Fondée en 1772, la maison est reprise par Barbe-Nicole Clicquot-Ponsardin à l\'âge de 27 ans. Surnommée la "Grande Dame de la Champagne", elle invente la table de remuage en 1816 permettant d\'obtenir des vins d\'une clarté cristalline révolutionnaire pour l\'époque.',
    foundedYear: 1772,
    origin: 'France',
    price: 58,
    image: veuveClicquotImg,
    millesime: 'Carte Jaune Tradition',
    alcoholByVol: 12,
    volume: '75cl',
    isFeatured: true,
    brandColor: '#FFB800'
  },
  {
    id: '8',
    name: 'Campari Bitter Aperitivo',
    brand: 'Campari',
    category: 'spirit',
    description: 'L\'apéritif amère iconique à la magnifique robe rouge rubis, ingrédient de base des cocktails Negroni et Americano.',
    history: 'Créé à Milan en 1860 par Gaspare Campari. Sa recette confidentielle contient une infusion de plus de 60 plantes aromatiques, d\'écorces et d\'herbes. Campari a toujours entretenu un lien charnel avec les mouvements artistiques du futurisme et de l\'avant-garde.',
    foundedYear: 1860,
    origin: 'Italie',
    price: 24,
    image: campariImg,
    millesime: 'Ricetta Originale Milano',
    alcoholByVol: 25,
    volume: '70cl',
    isFeatured: false,
    brandColor: '#FF003F'
  },
  {
    id: '9',
    name: 'Château Margaux 1er Grand Cru Classé',
    brand: 'Château Margaux',
    category: 'wine',
    description: 'Un vin de bordeaux légendaire mariant d\'une manière inimitable finesse, opulence, densité et fraîcheur.',
    history: 'Cultivées depuis le XVIe siècle, les terres de Margaux produisent des flacons exceptionnels. Consacré Premier Grand Cru Classé lors de l\'Exposition Universelle de Paris en 1855, ce nectar aristocratique a séduit des personnalités allant de Thomas Jefferson à Ernest Hemingway.',
    foundedYear: 1500,
    origin: 'France',
    price: 980,
    image: chateauMargauxImg,
    millesime: 'Grand Millésime 2015',
    alcoholByVol: 13.5,
    volume: '75cl',
    isFeatured: true,
    brandColor: '#5C061C'
  },
  {
    id: '10',
    name: 'Johnnie Walker Black Label 12 Ans',
    brand: 'Johnnie Walker',
    category: 'spirit',
    description: 'Un blended scotch whisky d\'une profondeur incomparable, riche en notes fumées, de vanille et de fruits secs.',
    history: 'L\'épicier John Walker vendait du whisky dans sa boutique de Kilmarnock dans les années 1820. Ses successeurs inventèrent l\'emblématique bouteille carrée (qui réduit les casses pendant le transport maritime) et l\'étiquette inclinée à 24 degrés, créant une icône planétaire.',
    foundedYear: 1820,
    origin: 'Écosse',
    price: 36,
    image: johnnieWalkerImg,
    millesime: 'Aged 12 Years Heritage',
    alcoholByVol: 40,
    volume: '70cl',
    isFeatured: false,
    brandColor: '#A0522D'
  }
];

export const TIMELINE: HistoricalMilestone[] = [
  { year: 1500, brand: 'Château Margaux', title: 'Origines de la Haute Viticulture', description: 'Le domaine structure son vignoble sous la direction de la famille Lestonnac, jetant les bases d\'une excellence de cinq siècles.' },
  { year: 1724, brand: 'Rémy Martin', title: 'Fondation par un Vigneron Visionnaire', description: 'Rémy Martin, viticulteur à Cognac, crée sa propre maison de négoce réputée pour ses standards d\'excellence d\'eaux-de-vie.' },
  { year: 1743, brand: 'Moët & Chandon', title: 'L\'avènement des Bulles Royales', description: 'Claude Moët fonde la maison à Épernay. Très vite, son champagne séduit la cour de Versailles sous l\'impulsion de la Marquise de Pompadour.' },
  { year: 1759, brand: 'Guinness', title: 'Le Bail de 9 000 Ans', description: 'Arthur Guinness signe l\'un des contrats les plus audacieux de l\'histoire pour la brasserie de St. James\'s Gate à Dublin.' },
  { year: 1772, brand: 'Veuve Clicquot', title: 'La Naissance de la Maison', description: 'Philippe Clicquot fonde une entreprise de négoce qui deviendra mythique sous l\'égide de sa belle-fille, pionnière industrielle.' },
  { year: 1816, brand: 'Veuve Clicquot', title: 'Invention de la Table de Remuage', description: 'Madame Clicquot conçoit la première table de remuage pour clarifier le champagne, révolutionnant la qualité globale du nectar pétillant.' },
  { year: 1820, brand: 'Johnnie Walker', title: 'L\'Épicier Marcheur de Kilmarnock', description: 'John Walker commence à assembler des whiskies de malt dans son épicerie écossaise pour offrir un goût constant à ses clients.' },
  { year: 1855, brand: 'Château Margaux', title: 'Sacre Universel de Premier Grand Cru', description: 'Lors de l\'Exposition Universelle commandée par Napoléon III, Château Margaux obtient la note maximale de 20/20 et le titre suprême.' },
  { year: 1860, brand: 'Campari', title: 'L\'Apéritif Rouge Milanais', description: 'Gaspare Campari invente sa liqueur amère au Caffè Campari à Milan, marquant le début de la culture des cocktails de style apéritif italien.' },
  { year: 1866, brand: 'Jack Daniel\'s', title: 'Première Distillerie Enregistrée', description: 'Jack Daniel enregistre officiellement sa distillerie auprès du gouvernement fédéral américain, immortalisant le Tennessee whiskey.' },
  { year: 1873, brand: 'Heineken', title: 'La Conquête d\'Amsterdam', description: 'Gerard Adriaan Heineken achète la brasserie "De Hooiberg" et lance une lager de haute clarté qui remportera les plus grands prix mondiaux.' },
  { year: 1874, brand: 'Rémy Martin', title: 'Première Carafe de Louis XIII', description: 'La maison présente sa carafe royale s\'inspirant d\'une flasque métallique Renaissance retrouvée sur le champ de bataille de Jarnac.' },
  { year: 1886, brand: 'Coca-Cola', title: 'L\'Élixir Secret du Dr. Pemberton', description: 'Le pharmacien John Pemberton invente un sirop tonique servi à la fontaine à soda Jacob\'s Pharmacy, lançant l\'icône mondiale.' },
  { year: 1915, brand: 'Coca-Cola', title: 'Brevet de la Bouteille Contour', description: 'Lancement du design de bouteille unique "Hobbleskirt" en verre afin d\'éviter les contrefaçons et de garantir l\'identité de la marque.' },
  { year: 1921, brand: 'Dom Pérignon', title: 'La Première Cuvée Prestige', description: 'Mise en bouteille du légendaire millésime 1921 par Moët & Chandon, créant officiellement le marché mondial des champagnes de luxe.' }
];

export const STATISTICS_DATA = [
  { name: 'Champagnes', count: 12, value: 3400, color: '#D4AF37' },
  { name: 'Vins Fins', count: 8, value: 5800, color: '#5C061C' },
  { name: 'Spiritueux d\'Art', count: 24, value: 8900, color: '#8B1A2A' },
  { name: 'Bières Historiques', count: 18, value: 450, color: '#E8C94F' },
  { name: 'Élixirs Softs', count: 6, value: 180, color: '#F40009' }
];

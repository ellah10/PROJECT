import chaussures from "../assets/shoes.webp";
import sac from "../assets/bag2.webp";
import casque from "../assets/casque.jpg";
import vase from "../assets/vase.webp";
import adillette from "../assets/adillette.jpg"
import barre from "../assets/barreDeSon.jpg"
import souris from "../assets/logitech.jpg"
import shoes from "../assets/vans.jpg"
import muscu from "../assets/musculation_.jpg"
import bougie from "../assets/bougies.jpg"
import router from "../assets/routeur.jpg"
import skecher from "../assets/skechers.jpg"
import miroir from "../assets/mirror.jpg"
import pompe from "../assets/pompe.jpg"
import gants from "../assets/gants.jpg"
import gourde from "../assets/gourde.jpg"



const PRODUCTS = [
  {
    id: 1,
    title: "Sneakers runner",
    category: "Chaussures",
    price: 110,
    image: chaussures,
    description: "Sneakers runner new balance pour homme",
  },
  {
    id: 2,
    title: "Sac à dos",
    category: "Accessoires",
    price: 210,
    image: sac,
    description: "Sac à dos ordinateur 13 à 16 pouces en toile et cuir noir ",
  },
  {
    id: 3,
    title: "Casque audio pro",
    category: "Tech",
    price: 320,
    image: casque,
    description: "Casque gaming compatible avec le casque Meta Quest 2 pour une immersion VR accrue - Casque VR avec câble de longueur personnalisable, pilote audio optimisé pour le gaming, accessoires VR",
  },
  {
    id: 4,
    title: "Vase céramique",
    category: "Décoration",
    price: 90,
    image: vase,
    description: "vase en céramique Oustao Ambre blanc avec des anses uniques en forme de vague",
  },
  {
    id: 5,
    title: "adillette",
    category: "Chaussures",
    price: 90,
    image: adillette,
    description: "Chaussons Adidas Adilette Aqua pour adultes, unisexes",
  },
  {
    id: 6,
    title: "barre de son sony",
    category: "Accessoires",
    price: 90,
    image: barre,
    description: "Barre de son Sony 3.1 canaux Dolby Atmos Premium avec moteur surround vertical Dolby Atmos DTS X et caisson de basses sans fil puissant - HT-G700",
  },
  {
    id: 7,
    title: "souris logitech",
    category: "Tech",
    price: 90,
    image: souris,
    description: "Souris Bluetooth silencieuse Logitech M240, sans fil, compacte, portable, suivi fluide, batterie d'une durée de vie de 18 mois, pour Windows, macOS, ChromeOS, compatible avec PC, Mac, ordinateurs portables, tablettes - Graphite",
  },
  {
    id: 8,
    title: "chaussures vans",
    category: "Chaussures",
    price: 90,
    image: shoes,
    description: "Vans Ward. Chaussures pour hommes",
  },
  {
    id: 9,
    title: "cable de musculation",
    category: "Accessoires",
    price: 90,
    image: muscu,
    description: "Accessoires pour machine à câble à poulie pour musculation à domicile, poignée en V, poignée en D, barre droite rotative en forme de V,",
  },
  {
    id: 10,
    title: "routeur Tp-link",
    category: "tech",
    price: 90,
    image: router,
  },
  {
    id: 11,
    title: "bougies led",
    category: "Tech",
    price: 90,
    image: bougie,
  },
  {
    id: 12,
    title: "skechers homme",
    category: "Chaussures",
    price: 90,
    image: skecher,
  },
  
  {
    id: 13,
    title: "Miroir Carré Mural",
    category: "decoration",
    price: 90,
    image: miroir,
  },
  {
    id: 14,
    title: "Pompe à ballons",
    category: "acessoires",
    price: 90,
    image: pompe,
  },
  {
    id: 15,
    title: "Bulk Gants",
    category: "acessoires",
    price: 90,
    image: gants,
  },
  {
    id: 16,
    title: "gourde under armour",
    category: "acessoires",
    price: 90,
    image: gourde,
  },
];

export default PRODUCTS;

export type Photo = { id: string; category: string; title: string; src: string; alt: string; illustrative: boolean };
export const photos: Photo[] = [
  {
    "id": "land",
    "category": "Paisagem",
    "title": "Panorama da propriedade",
    "src": "/images/property/panorama.jpg",
    "alt": "Vista aérea oblíqua dos aviários, açudes e campos",
    "illustrative": false
  },
  {
    "id": "poultry",
    "category": "Produção",
    "title": "Os dois aviários",
    "src": "/images/property/aviarios-aerea.jpg",
    "alt": "Vista aérea dos dois aviários e instalações adjacentes",
    "illustrative": false
  },
  {
    "id": "arrival",
    "category": "Paisagem",
    "title": "Caminhos e instalações",
    "src": "/images/property/chegada-aerea.jpg",
    "alt": "Vista aérea do acesso, construções e açudes",
    "illustrative": false
  },
  {
    "id": "water",
    "category": "Água",
    "title": "Açudes",
    "src": "/images/property/acudes.jpg",
    "alt": "Vista aérea dos açudes entre vegetação e pastagem",
    "illustrative": false
  },
  {
    "id": "interior",
    "category": "Produção",
    "title": "Interior do aviário",
    "src": "/images/property/aviario-interior.jpg",
    "alt": "Interior de um aviário com equipamentos de produção",
    "illustrative": false
  },
  {
    "id": "fields",
    "category": "Paisagem",
    "title": "Área cultivada",
    "src": "/images/property/cultivo.jpg",
    "alt": "Cultivo verde com linha de árvores ao fundo",
    "illustrative": false
  },
  {
    "id": "energy",
    "category": "Infraestrutura",
    "title": "Equipamentos de apoio",
    "src": "/images/property/gerador.jpg",
    "alt": "Motor e equipamentos instalados em construção de apoio",
    "illustrative": false
  },
  {
    "id": "house",
    "category": "Residência",
    "title": "Acesso à residência",
    "src": "/images/property/residencia-acesso.jpg",
    "alt": "Caminho de terra, jardim e residência da propriedade",
    "illustrative": false
  },
  {
    "id": "aerial2",
    "category": "Paisagem",
    "title": "Outra perspectiva aérea",
    "src": "/images/property/panorama-oeste.jpg",
    "alt": "Vista aérea com áreas agrícolas, vegetação e instalações",
    "illustrative": false
  },
  {
    "id": "aerial3",
    "category": "Infraestrutura",
    "title": "Instalações e painel solar",
    "src": "/images/property/panorama-campo.jpg",
    "alt": "Vista aérea mostrando aviários, açudes e conjunto de painéis solares próximo às instalações",
    "illustrative": false
  },
  {
    "id": "homeAerial",
    "category": "Residência",
    "title": "Construções e entorno",
    "src": "/images/property/residencia-aerea.jpg",
    "alt": "Vista aérea aproximada de construções, jardim, aviários e açudes",
    "illustrative": false
  },
  {
    "id": "silos",
    "category": "Produção",
    "title": "Silos e área de apoio",
    "src": "/images/property/silos.jpg",
    "alt": "Silos metálicos e construções de apoio à produção",
    "illustrative": false
  },
  {
    "id": "trees",
    "category": "Paisagem",
    "title": "Eucaliptos",
    "src": "/images/property/eucaliptos.jpg",
    "alt": "Árvores altas ao lado da área cultivada",
    "illustrative": false
  },
  {
    "id": "orchard",
    "category": "Residência",
    "title": "Natureza e jardim",
    "src": "/images/property/pomar.jpg",
    "alt": "Árvore e vegetação próximas à área residencial",
    "illustrative": false
  }
];
export const getPhoto = (id: string) => photos.find(p=>p.id===id) ?? photos[0];

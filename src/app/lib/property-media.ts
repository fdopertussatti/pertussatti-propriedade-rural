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
  },
  {
    "id": "region",
    "category": "Paisagem",
    "title": "Panorama da região",
    "src": "/images/property/regiao.jpg",
    "alt": "Vista ampla do relevo e das áreas rurais da região",
    "illustrative": false
  },
  {
    "id": "territory",
    "category": "Paisagem",
    "title": "Mosaico de lavouras e vegetação",
    "src": "/images/property/territorio.jpg",
    "alt": "Vista aérea de campos e áreas arborizadas da região",
    "illustrative": false
  },
  {
    "id": "slope",
    "category": "Paisagem",
    "title": "Vista das encostas",
    "src": "/images/property/encosta.jpg",
    "alt": "Vista oblíqua de encostas, áreas cultivadas e aviários",
    "illustrative": false
  },
  {
    "id": "cropland",
    "category": "Paisagem",
    "title": "Lavouras vistas do alto",
    "src": "/images/property/lavouras-aerea.jpg",
    "alt": "Vista aérea das lavouras e da vegetação no entorno dos aviários",
    "illustrative": false
  },
  {
    "id": "pondsAerial",
    "category": "Água",
    "title": "Açudes e entorno",
    "src": "/images/property/vista-agua.jpg",
    "alt": "Vista aérea das instalações e dos açudes",
    "illustrative": false
  },
  {
    "id": "vegetation",
    "category": "Paisagem",
    "title": "Vegetação natural",
    "src": "/images/property/vegetacao.jpg",
    "alt": "Vegetação arbustiva sob céu aberto",
    "illustrative": false
  },
  {
    "id": "shade",
    "category": "Residência",
    "title": "Sombra e vegetação",
    "src": "/images/property/jardim-sombra.jpg",
    "alt": "Árvores e vegetação junto às construções",
    "illustrative": false
  },
  {
    "id": "implement",
    "category": "Infraestrutura",
    "title": "Implemento agrícola",
    "src": "/images/property/implemento.jpg",
    "alt": "Implemento metálico em área de apoio rural",
    "illustrative": false
  },
  {
    "id": "treeDetail",
    "category": "Residência",
    "title": "Detalhe da vegetação",
    "src": "/images/property/arvore-frutifera.jpg",
    "alt": "Detalhe de galhos e folhas de uma árvore",
    "illustrative": false
  },
  {
    "id": "garden",
    "category": "Residência",
    "title": "Jardim e paisagem",
    "src": "/images/property/jardim-paisagem.jpg",
    "alt": "Vegetação e plantas na área externa",
    "illustrative": false
  }
];
export const getPhoto = (id: string) => photos.find(p=>p.id===id) ?? photos[0];

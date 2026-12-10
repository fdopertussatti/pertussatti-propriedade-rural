export type PropertyChapter = {id:string;tag:string;headline:string;intro:string;facts:string[][];details:string[][];images:string[]};
export const propertyChapters: PropertyChapter[] = [
  {
    "id": "producao",
    "tag": "Avicultura",
    "headline": "Estrutura avícola em operação",
    "intro": "A propriedade conta com dois aviários destinados à produção integrada de frangos de corte à Aurora por meio da Cooperalfa. O segundo aviário foi reformado e modernizado, segundo o cadastro original.",
    "facts": [
      [
        "2.700 m²",
        "Área total de aviários"
      ],
      [
        "1.200 m²",
        "Aviário 1 · 12 × 100 m"
      ],
      [
        "1.500 m²",
        "Aviário 2 · 12 × 125 m"
      ],
      [
        "Até 7",
        "Lotes de frango por ano"
      ]
    ],
    "details": [
      [
        "Integração comercial",
        "Produção integrada à Aurora via Cooperalfa, com canal de comercialização estruturado. A continuidade e as condições da integração devem ser confirmadas."
      ],
      [
        "Infraestrutura produtiva",
        "Dois aviários em operação, silos e equipamentos de apoio. A estrutura existente permite avaliar a continuidade da atividade sem implantação integral de novas instalações."
      ]
    ],
    "images": [
      "poultry",
      "interior",
      "silos",
      "aerial3"
    ]
  },
  {
    "id": "agua",
    "tag": "Recursos hídricos",
    "headline": "Água e piscicultura",
    "intro": "Três fontes naturais, dois açudes destinados à produção de peixes, uma cisterna e um reservatório dedicado ao gado. O cadastro original informa que as fontes permanecem ativas mesmo em períodos de estiagem.",
    "facts": [
      [
        "3",
        "Fontes naturais"
      ],
      [
        "3.610 m²",
        "Açude 1 · com aerador"
      ],
      [
        "1.304 m²",
        "Açude 2"
      ],
      [
        "1,6 milhão L",
        "Capacidade informada da cisterna"
      ]
    ],
    "details": [
      [
        "Piscicultura",
        "Os dois açudes, com área total de 4.914 m², são descritos como produtivos. O primeiro possui aerador para apoio à atividade."
      ],
      [
        "Cisterna e abastecimento",
        "Dimensões cadastradas: 45 × 10 × 3 m. A capacidade de 1,6 milhão de litros informada no anúncio precisa ser reconciliada com as dimensões e o volume útil antes da negociação."
      ],
      [
        "Sinergia entre atividades",
        "O desidratador pode ser utilizado na preparação de insumos para alimentação dos peixes, conforme a descrição original. Há reservatório dedicado ao abastecimento do gado."
      ]
    ],
    "images": [
      "water",
      "arrival",
      "aerial3"
    ]
  },
  {
    "id": "terra",
    "tag": "Território",
    "headline": "Diversificação do uso da terra",
    "intro": "São 14,5 hectares de área total, com agricultura, pecuária, silvicultura e reserva legal. O cadastro indica áreas já preparadas para criação de gado.",
    "facts": [
      [
        "14,5 ha",
        "Área total"
      ],
      [
        "4 ha",
        "Área agrícola em uso"
      ],
      [
        "Até ~8 ha",
        "Potencial agrícola informado"
      ],
      [
        "~3 ha",
        "Eucaliptos"
      ]
    ],
    "details": [
      [
        "Agricultura e pecuária",
        "Áreas de cultivo, pastagem e reservatório para gado. O potencial de ampliação agrícola deve respeitar as condições do terreno e as restrições aplicáveis."
      ],
      [
        "Silvicultura e reserva legal",
        "Cerca de 3 hectares de eucaliptos, com potencial de aproveitamento da madeira. O site original descreve a reserva legal como regularizada; a documentação deve ser conferida."
      ]
    ],
    "images": [
      "fields",
      "aerial2",
      "trees",
      "land"
    ]
  },
  {
    "id": "energia",
    "tag": "Energia",
    "headline": "Energia solar e infraestrutura elétrica",
    "intro": "Usina fotovoltaica conectada à rede (on-grid), com geração de energia e compensação de excedentes por créditos na concessionária, segundo o cadastro original.",
    "facts": [
      [
        "57",
        "Módulos fotovoltaicos"
      ],
      [
        "4.600–4.900",
        "kWh/mês informados"
      ],
      [
        "1,7 km",
        "Distância da rede trifásica"
      ],
      [
        "80 kVA",
        "Gerador de reserva"
      ]
    ],
    "details": [
      [
        "Sistema on-grid",
        "O sistema opera sem necessidade de baterias para a compensação de energia. O fornecimento da rede atende a propriedade quando a produção solar é insuficiente; a usina on-grid não garante funcionamento durante interrupções da rede."
      ],
      [
        "Rede trifásica",
        "A rede da concessionária encontra-se a aproximadamente 1,7 km, de acordo com o anúncio. Uma eventual extensão depende de avaliação técnica e da concessionária."
      ],
      [
        "Gerador",
        "Gerador Bambozzi de 80 kVA, com motor Mercedes-Benz 1113, destinado ao apoio em interrupções de energia."
      ]
    ],
    "images": [
      "aerial3",
      "energy",
      "poultry"
    ]
  },
  {
    "id": "equipamentos",
    "tag": "Equipamentos",
    "headline": "Recursos para a operação rural",
    "intro": "A infraestrutura descrita na página de venda inclui máquinas, equipamentos e conectividade para as atividades da propriedade. Os itens integrantes da negociação devem ser confirmados diretamente com os proprietários.",
    "facts": [
      [
        "Valmet 62 ID",
        "Trator com concha traseira"
      ],
      [
        "Starlink",
        "Internet instalada"
      ]
    ],
    "details": [
      [
        "Máquinas e implementos",
        "Trator Valmet 62 ID, picador de lenha hidráulico de alta performance e espalhador de cal."
      ],
      [
        "Desidratador",
        "Equipamento descrito como recurso para preparação de alimentação destinada à piscicultura."
      ],
      [
        "Conectividade",
        "Internet Starlink instalada, oferecendo acesso à internet em área rural."
      ]
    ],
    "images": [
      "energy",
      "silos",
      "interior"
    ]
  },
  {
    "id": "moradia",
    "tag": "Residência",
    "headline": "Uma casa para viver no campo",
    "intro": "Residência mista de dois pisos, descrita no anúncio como em ótimo estado e pronta para morar, com salas, varandas e pomar com diversidade de frutas.",
    "facts": [
      [
        "120 m²",
        "Área aproximada da casa"
      ],
      [
        "2",
        "Pisos"
      ],
      [
        "3",
        "Quartos"
      ],
      [
        "2",
        "Banheiros"
      ]
    ],
    "details": [
      [
        "Ambientes e entorno",
        "A residência integra moradia e atividades produtivas em um mesmo espaço, com jardim, vegetação, áreas de convivência e pomar."
      ]
    ],
    "images": [
      "house",
      "homeAerial",
      "orchard",
      "arrival"
    ]
  },
  {
    "id": "localizacao",
    "tag": "Localização",
    "headline": "Linha Formosa, Coronel Martins",
    "intro": "A propriedade está situada em Linha Formosa, no oeste de Santa Catarina, próxima ao centro de Coronel Martins e à rodovia SC-482.",
    "facts": [
      [
        "3 km",
        "Distância do centro"
      ],
      [
        "300 m",
        "Distância da SC-482"
      ]
    ],
    "details": [
      [
        "Acesso e serviços",
        "Proximidade de comércio e serviços municipais, com fácil acesso segundo o anúncio original."
      ],
      [
        "Condições locais",
        "O anúncio original descreve uma posição favorável em relação a eventos climáticos e geadas. Essa característica deve ser avaliada localmente, sem garantia de proteção contra extremos climáticos."
      ]
    ],
    "images": [
      "arrival",
      "land",
      "aerial2"
    ]
  }
];

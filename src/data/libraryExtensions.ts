import { type DimensionCode, type ValidationLevel } from './permacultureCatalog';

export interface HolmgrenPrinciple {
  number: number;
  title: string;
  proverb: string;
  endogenousExample: string;
  linkedDimension: DimensionCode;
}

export const HOLMGREN_PRINCIPLES: HolmgrenPrinciple[] = [
  {
    number: 1,
    title: 'Observá e interactuá',
    proverb: 'La belleza está en los ojos del observador.',
    endogenousExample:
      'Mapear sombras en 3 horarios y viento Zonda antes de ubicar canteros o tanques.',
    linkedDimension: 'biodiversidad_territorio'
  },
  {
    number: 2,
    title: 'Capturá y almacená energía',
    proverb: 'Secá el pasto mientras brille el sol.',
    endogenousExample:
      'Almacenar picos de lluvia estival en cisternas y acumular hojarasca otoñal para compost y mulch.',
    linkedDimension: 'agua'
  },
  {
    number: 3,
    title: 'Obtené un rendimiento',
    proverb: 'No podés trabajar con el estómago vacío.',
    endogenousExample:
      'Combinar árboles nativos con aromáticas, acelga y pimientos para lograr cosecha temprana desde el mes 1.',
    linkedDimension: 'suelo_alimentos'
  },
  {
    number: 4,
    title: 'Aplicá autorregulación y aceptá retroalimentación',
    proverb: 'Los pecados de los padres se pagan hasta la séptima generación.',
    endogenousExample:
      'Medir medidor nocturno y revisar la Flor Regenerativa cada estación para corregir excesos de riego.',
    linkedDimension: 'agua'
  },
  {
    number: 5,
    title: 'Usá y valorá los recursos y servicios renovables',
    proverb: 'Dejá que la naturaleza siga su curso.',
    endogenousExample:
      'Usar algarrobo y vicia para fijar nitrógeno en lugar de fertilizantes sintéticos dependientes de petróleo.',
    linkedDimension: 'energia_clima'
  },
  {
    number: 6,
    title: 'Dejá de producir residuos',
    proverb: 'Quien guarda, encuentra; nada sobra en un sistema cerrado.',
    endogenousExample:
      'Transformar restos de cocina en compost, poda en mulching y aguas grises en biofiltro para forestación.',
    linkedDimension: 'residuos_circularidad'
  },
  {
    number: 7,
    title: 'Diseñá desde los patrones a los detalles',
    proverb: 'Los árboles no nos dejan ver el bosque.',
    endogenousExample:
      'Seguir la Escala de Permanencia de Yeomans (clima → relieve → agua → accesos → árboles → suelo).',
    linkedDimension: 'habitat_construccion'
  },
  {
    number: 8,
    title: 'Integrá en lugar de segregar',
    proverb: 'Muchas manos hacen el trabajo liviano.',
    endogenousExample:
      'Conectar gallinero, compostera y huerta en Zona 1–2 para que la salida de uno sea insumo del otro.',
    linkedDimension: 'comunidad_gobernanza'
  },
  {
    number: 9,
    title: 'Usá soluciones lentas y pequeñas',
    proverb: 'Cuanto más grande, más dura la caída.',
    endogenousExample:
      'Validar goteo y mulching en 1 cantero o parcela piloto antes de invertir en toda la finca.',
    linkedDimension: 'economia_produccion'
  },
  {
    number: 10,
    title: 'Usá y valorá la diversidad',
    proverb: 'No pongas todos los huevos en la misma canasta.',
    endogenousExample:
      'Intercalar tomate, albahaca, caléndula y bordes nativos para frenar plagas sin agrotóxicos.',
    linkedDimension: 'biodiversidad_territorio'
  },
  {
    number: 11,
    title: 'Usá los bordes y valorá lo marginal',
    proverb: 'No creas que estás en el buen camino sólo porque está muy transitado.',
    endogenousExample:
      'Aprovechar acequias, cercos perimetrales y muros soleados (ecotonos) para hierbas, enredaderas y cortavientos.',
    linkedDimension: 'biodiversidad_territorio'
  },
  {
    number: 12,
    title: 'Usá y respondé creativamente al cambio',
    proverb: 'La visión no es ver las cosas como son, sino como serán.',
    endogenousExample:
      'Adaptar calendarios de siembra frente a olas de calor tempranas y escasez hídrica creciente.',
    linkedDimension: 'salud_cultura_bienestar'
  }
];

export interface PlantAssociation {
  id: string;
  pairName: string;
  season: 'Primavera–Verano' | 'Otoño–Invierno' | 'Todo el año';
  mechanism: string;
  spacingNote: string;
  source: string;
}

export const PLANT_ASSOCIATIONS: PlantAssociation[] = [
  {
    id: 'assoc_tomate_albahaca',
    pairName: 'Tomate + Albahaca + Caléndula',
    season: 'Primavera–Verano',
    mechanism:
      'La albahaca repele mosca blanca y trips; la caléndula en los bordes controla nematodos en raíz y atrae sírfidos benéficos.',
    spacingNote: '1 planta de albahaca cada 2 tomates; caléndulas en cabecera de cantero.',
    source: 'Manual ProHuerta INTA'
  },
  {
    id: 'assoc_tres_hermanas',
    pairName: 'Maíz criollo + Poroto + Zapallo',
    season: 'Primavera–Verano',
    mechanism:
      'El maíz da tutor vivo; el poroto fija nitrógeno atmosférico; las hojas anchas del zapallo actúan como mulch vivo conservando humedad.',
    spacingNote: 'Sembrar maíz 15 días antes que el poroto para darle ventaja estructural.',
    source: 'Agroecología Andina / INTA'
  },
  {
    id: 'assoc_zanahoria_cebolla',
    pairName: 'Zanahoria + Cebolla o Puerro',
    season: 'Todo el año',
    mechanism:
      'Confusión olfativa recíproca: el aroma aliáceo aleja la mosca de la zanahoria y viceversa.',
    spacingNote: 'Alternar líneas paralelas separadas 15–20 cm en cantero mullido sin terrones.',
    source: 'Manual ProHuerta INTA'
  },
  {
    id: 'assoc_habas_acelga',
    pairName: 'Habas o Arvejas + Acelga + Lechuga',
    season: 'Otoño–Invierno',
    mechanism:
      'Las leguminosas invernales enriquecen nitrógeno mientras las hojas aprovechan el espacio entre hileras antes de la cosecha.',
    spacingNote: 'Ideal en otoño para proteger suelo desnudo y mantener producción fría.',
    source: 'Cartilla Otoño-Invierno ProHuerta'
  }
];

export interface ProHuertaCropGroup {
  cycle: 'Todo el año' | 'Otoño–Invierno' | 'Primavera–Verano';
  sowingWindow: string;
  crops: { name: string; method: string; daysToHarvest: string }[];
  regionalNote: string;
}

export const PROHUERTA_CALENDAR: ProHuertaCropGroup[] = [
  {
    cycle: 'Todo el año',
    sowingWindow: 'Escalonada cada 20–30 días',
    crops: [
      { name: 'Acelga criolla', method: 'Directa o almácigo', daysToHarvest: '55–70 días' },
      { name: 'Lechuga criolla', method: 'Almácigo y trasplante', daysToHarvest: '50–65 días' },
      { name: 'Zanahoria', method: 'Siembra directa (no trasplantar)', daysToHarvest: '90–110 días' },
      { name: 'Rúcula / Radicheta', method: 'Siembra directa al voleo o línea', daysToHarvest: '35–50 días' }
    ],
    regionalNote: 'En zonas cálidas/áridas durante enero conviene media sombra liviana sobre lechuga y rúcula.'
  },
  {
    cycle: 'Otoño–Invierno',
    sowingWindow: 'Marzo a Julio (según heladas)',
    crops: [
      { name: 'Ajo', method: 'Dientes directos (marzo–abril)', daysToHarvest: '180–210 días' },
      { name: 'Habas y Arvejas', method: 'Siembra directa (abril–julio)', daysToHarvest: '110–140 días' },
      { name: 'Espinaca y Remolacha', method: 'Directa en surco', daysToHarvest: '60–85 días' },
      { name: 'Cebolla y Puerro', method: 'Almácigo otoño → trasplante invierno', daysToHarvest: '150–180 días' }
    ],
    regionalNote: 'Acolchar con paja seca entre hileras protege raíces de heladas negras nocturnas.'
  },
  {
    cycle: 'Primavera–Verano',
    sowingWindow: 'Septiembre a Diciembre (post-última helada)',
    crops: [
      { name: 'Tomate y Pimiento', method: 'Almácigo protegido agosto → trasplante', daysToHarvest: '85–110 días' },
      { name: 'Zapallo y Calabacín', method: 'Directa a golpe (2–3 semillas)', daysToHarvest: '75–120 días' },
      { name: 'Chaucha y Poroto', method: 'Directa en suelo templado', daysToHarvest: '60–75 días' },
      { name: 'Albahaca y Maíz dulce', method: 'Directa o trasplante con calor', daysToHarvest: '55–95 días' }
    ],
    regionalNote: 'Priorizar riego por goteo al amanecer; en Cuyo proteger frutos del sol extremo de las 15 h.'
  }
];

export interface BioInputRecipe {
  id: string;
  name: string;
  purpose: 'Fertilizante foliar / suelo' | 'Preventivo hongos' | 'Repelente insectos';
  ingredients: string[];
  preparation: string;
  dilution: string;
  safetyWarning: string;
  validationLevel: ValidationLevel;
}

export const BIOINPUT_RECIPES: BioInputRecipe[] = [
  {
    id: 'bio_te_compost',
    name: 'Té de compost oxigenado',
    purpose: 'Fertilizante foliar / suelo',
    ingredients: ['1 kg de compost maduro bien terminado', '10 L de agua sin cloro (reposada 24 h)', '1 cucharada de melaza o azúcar mascabo'],
    preparation: 'Colocar el compost en bolsa de tela permeable sumergida en agua con aireación (o revolver vigorosamente 4 veces al día) durante 24–36 h a la sombra.',
    dilution: 'Usar sin diluir al pie de plantas o 1:5 para pulverización foliar al atardecer.',
    safetyWarning: 'No usar si desarrolla olor fétido o anaeróbico; utilizar compost maduro libre de estiércol fresco sin compostar.',
    validationLevel: 'practitioner'
  },
  {
    id: 'bio_purin_ortiga',
    name: 'Purín de ortiga / consuelda',
    purpose: 'Fertilizante foliar / suelo',
    ingredients: ['1 kg de ortiga fresca picada', '10 L de agua de lluvia o declorada'],
    preparation: 'Fermentar en balde tapado (no hermético) a la sombra removiendo cada 2 días durante 10–14 días hasta que deje de burbujear.',
    dilution: 'Diluir 1 parte de purín en 10 partes de agua para riego radicular, o 1:20 foliar.',
    safetyWarning: 'Aplicar guantes al cortar ortiga y evitar pulverizar sobre hojas comestibles 10 días antes de cosechar.',
    validationLevel: 'practitioner'
  },
  {
    id: 'bio_ajo_aji',
    name: 'Alcohol de ajo y ají picante (APICH)',
    purpose: 'Repelente insectos',
    ingredients: ['50 g de ajo triturado', '50 g de ají picante', '500 ml de alcohol fino', '500 ml de agua'],
    preparation: 'Macerar ajo y ají en alcohol + agua en frasco oscuro durante 7 días, filtrar bien con tela fina.',
    dilution: 'Diluir 25 ml del preparado por cada 1 L de agua; aplicar al atardecer cada 7 días ante pulgones o mosca blanca.',
    safetyWarning: 'Usar protección ocular y lavar manos; no aplicar a pleno sol porque puede quemar hojas tiernas ni cerca de cosecha inmediata.',
    validationLevel: 'technical'
  },
  {
    id: 'bio_ceniza',
    name: 'Caldo de ceniza de madera',
    purpose: 'Preventivo hongos',
    ingredients: ['500 g de ceniza de madera limpia (sin barnices ni plásticos)', '5 L de agua', '50 g de jabón blanco neutro rallado'],
    preparation: 'Hervir agua y ceniza 20 minutos, dejar decantar toda la noche, colar el líquido claro y disolver el jabón neutro.',
    dilution: 'Diluir 1 parte en 10 partes de agua; útil para oídio y cochinillas.',
    safetyWarning: 'Solución alcalina: probar primero en 2 hojas antes de aplicar en todo el cantero; nunca usar ceniza de carbón mineral o maderas tratadas.',
    validationLevel: 'technical'
  }
];

export interface YeomansLayer {
  order: number;
  layer: string;
  permanence: string;
  practicalQuestion: string;
}

export const YEOMANS_SCALE_LAYERS: YeomansLayer[] = [
  { order: 1, layer: 'Clima', permanence: 'Inmodificable a escala predial', practicalQuestion: '¿Cuántos mm llueve, cuándo hiela y de dónde sopla el viento extremo?' },
  { order: 2, layer: 'Relieve y pendientes', permanence: 'Costo altísimo de modificar', practicalQuestion: '¿Dónde están las crestas secas, laderas y puntos de inflexión (Keypoint)?' },
  { order: 3, layer: 'Agua e hidrología', permanence: 'Estructurante del paisaje', practicalQuestion: '¿Cómo captamos, retenemos e infiltramos antes de que escurra?' },
  { order: 4, layer: 'Accesos y caminos', permanence: 'Alta permanencia', practicalQuestion: '¿Por dónde pasan personas y carretillas sin cortar el flujo natural del agua?' },
  { order: 5, layer: 'Árboles y cortavientos', permanence: 'Mediano-largo plazo (5–40 años)', practicalQuestion: '¿Dónde filtramos el viento y damos sombra estival sin tapar el sol invernal?' },
  { order: 6, layer: 'Construcciones (Zona 0)', permanence: 'Alta inversión material', practicalQuestion: '¿La vivienda/galpón aprovecha orientación solar pasiva y materiales sismorresistentes locales?' },
  { order: 7, layer: 'Cercos y subdivisiones', permanence: 'Reconfigurable', practicalQuestion: '¿Cómo dividimos potreros o canteros siguiendo curvas y zonas de uso?' },
  { order: 8, layer: 'Suelo y cobertura', permanence: 'Regenerable en 1–3 ciclos', practicalQuestion: '¿Cómo sumamos materia orgánica, mulching y raíces vivas de inmediato?' }
];

export interface CommunityEvent {
  id: string;
  title: string;
  dateLabel: string;
  bioregionId: string;
  locality: string;
  format: 'Minga presencial' | 'Taller práctico' | 'Encuentro abierto virtual';
  organizer: string;
  seatsRemaining: number;
  rsvped: boolean;
  description: string;
}

export const INITIAL_COMMUNITY_EVENTS: CommunityEvent[] = [
  {
    id: 'evt_minga_trinidad',
    title: 'Minga barrial de armado de compostera y mulching',
    dateLabel: 'Sábado 13 Dic · 09:30 h',
    bioregionId: 'san_juan_oasis',
    locality: 'Capital, Gran San Juan',
    format: 'Minga presencial',
    organizer: 'Red Vecinal Trinidad Circular',
    seatsRemaining: 12,
    rsvped: false,
    description: 'Jornada práctica de 2 h para armar cajón aireado, calibrar mezcla C:N y aplicar cobertura con chipeado municipal.'
  },
  {
    id: 'evt_taller_biofiltro',
    title: 'Taller técnico: Biofiltros de aguas grises y totoras en zonas áridas',
    dateLabel: 'Jueves 18 Dic · 18:30 h',
    bioregionId: 'cuyo_piedemonte',
    locality: 'Transmisión regional Cuyo',
    format: 'Encuentro abierto virtual',
    organizer: 'Colectivo de Diseño Territorial Cuyo',
    seatsRemaining: 35,
    rsvped: false,
    description: 'Dimensionamiento de trampa de grasas, granulometría de grava y mantenimiento estacional seguro.'
  },
  {
    id: 'evt_escuela_semillas',
    title: 'Intercambio estival de semillas criollas y nativas del Monte',
    dateLabel: 'Sábado 20 Dic · 10:00 h',
    bioregionId: 'san_juan_oasis',
    locality: 'Santa Lucía, San Juan',
    format: 'Taller práctico',
    organizer: 'Huerta Aula Viva — Escuela Agroindustrial',
    seatsRemaining: 18,
    rsvped: false,
    description: 'Traé sobres rotulados o vení a aprender extracción y prueba de germinación de algarrobo y pimientos adaptados.'
  }
];

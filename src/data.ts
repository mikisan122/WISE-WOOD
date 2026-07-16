import heroBg from './assets/images/hero_architecture_render_1783930362153.jpg';
import aboutImg from './assets/images/about_wood_concrete_1783930374031.jpg';

// New Renders Uploaded by User
import r1 from './assets/images/SaveInta.com_548106829_17917122849177789_2878728784383572433_n.jpg';
import r2 from './assets/images/SaveInta.com_548482968_17917122840177789_6661764266437327390_n.jpg';
import r3 from './assets/images/SaveInta.com_548730704_17917122831177789_8306068281214419632_n.jpg';
import r4 from './assets/images/SaveInta.com_655961894_18116432737648378_1824360998251859455_n.jpg';
import r5 from './assets/images/SaveInta.com_658528765_18198719191344093_4636981057016482604_n.jpg';

// New Carpentry Uploaded by User
import c1 from './assets/images/SaveInta.com_669692077_18079122203384181_6936784732851453524_n.jpg';
import c2 from './assets/images/SaveInta.com_464977281_17878142712177789_7002184115876857922_n.jpg';
import c3 from './assets/images/SaveInta.com_689193192_17947707555177789_5652561753758530933_n.jpg';

import { PortfolioProject, ServiceItem, WorkStep } from './types';

export const HERO_ASSETS = {
  background: heroBg,
};

export const ABOUT_ASSETS = {
  image: aboutImg,
};

export const PROJECTS: PortfolioProject[] = [
  {
    id: "lambrin-gourmet",
    title: "Mesas para Salón de Eventos con Acabado Rústico",
    subtitle: "Mobiliario monumental a medida para hostelería",
    category: "Carpintería",
    image: c1,
    description: "Diseño y fabricación artesanal de mesas rústicas de gran formato para salones de eventos y banquetes. Construidas con madera seleccionada de alta resistencia y tratadas especialmente contra derrames y uso rudo.",
    type: "Mobiliario Comercial de Autor",
    client: "Salón Real de San Ángel",
    location: "San Ángel, Ciudad de México",
    year: "2026",
    area: "12 mesas producidas",
    materials: ["Madera Sólida con Veta Expuesta", "Acabado Poliuretano Marino Mate", "Ensambles Reforzados Ocultos"],
    colors: [
      { name: "Roble Rústico", hex: "#8D6E63" },
      { name: "Café Nogal", hex: "#4E342E" },
      { name: "Latón Envejecido", hex: "#D7CCC8" }
    ]
  },
  {
    id: "librero-estudio",
    title: "5 Bases para Maquetas \"Repentinas\" para Alumnos de Arquitectura",
    subtitle: "Soportes modulares de precisión y ensamble rápido",
    category: "Carpintería",
    image: c2,
    description: "Manufactura de precisión de bases rígidas personalizadas para el ensamble de maquetas y repentinas de diseño. Fabricadas con un maquinado CNC exacto y terminadas a mano para garantizar absoluta planeidad.",
    type: "Maquetación y Diseño de Soporte",
    client: "Taller Universitario de Arquitectura",
    location: "Coyoacán, Ciudad de México",
    year: "2026",
    area: "5 piezas exclusivas",
    materials: ["MDF de Alta Densidad", "Chapa de Encino Nacional", "Fieltro Antiderrapante Integrado"],
    colors: [
      { name: "Encino Claro", hex: "#D7CCC8" },
      { name: "Gris Carbón", hex: "#37474F" },
      { name: "Blanco Tiza", hex: "#FAFAFA" }
    ]
  },
  {
    id: "puerta-acceso-principal",
    title: "Instalación de Lambrín Interior en el Restaurante",
    subtitle: "Revestimiento acústico lineal premium",
    category: "Carpintería",
    image: c3,
    description: "Proyecto ejecutivo de revestimiento mural de lambrín continuo para restaurante de alta cocina. Diseñado estratégicamente para optimizar la acústica ambiental del salón principal, aportando una calidez visual inigualable.",
    type: "Lambrín y Revestimiento Comercial",
    client: "Restaurante Raíces",
    location: "Polanco, Ciudad de México",
    year: "2026",
    area: "75 m² de muro cubiertos",
    materials: ["Madera Maciza de Tzalam", "Aislante Acústico de Lana Mineral", "Soportes Metálicos de Clip Oculto"],
    colors: [
      { name: "Tzalam Profundo", hex: "#5D4037" },
      { name: "Gris Cemento", hex: "#73736F" },
      { name: "Luz Cálida Indirecta", hex: "#FFF8E1" }
    ]
  },
  {
    id: "sala-calida",
    title: "Recámara Ámbar",
    subtitle: "Visualización 3D fotorrealista de recámara principal en tonos cálidos",
    category: "Renders",
    image: r1,
    description: "Renderización tridimensional de un dormitorio cálido y sofisticado que destaca el uso de iluminación ambiental indirecta LED, paneles decorativos de madera y texturas textiles de alto contraste.",
    type: "Renderizado de Interiores 3D",
    client: "Residencia P&F",
    location: "Morelia, Michoacán",
    year: "2026",
    area: "28 m²",
    materials: ["Lambrín de Madera Clara", "Mobiliario Bouclé Crema", "Piso Parquet de Eucalipto"],
    colors: [
      { name: "Ámbar Cálido", hex: "#D7CCC8" },
      { name: "Ocre Madera", hex: "#A1887F" },
      { name: "Crema Bouclé", hex: "#F5F5DC" }
    ]
  },
  {
    id: "recamara-alcovas",
    title: "Sala de TV Entretenimiento",
    subtitle: "Diseño y renderizado de sala multimedia integrada",
    category: "Renders",
    image: r2,
    description: "Render fotorrealista de centro de entretenimiento y sala de televisión, con nicho de arco de concreto con fondo de madera y repisas flotantes retroiluminadas.",
    type: "Renderizado de Interiores 3D",
    client: "Residencia El Bosque",
    location: "Valle de Bravo, México",
    year: "2026",
    area: "42 m²",
    materials: ["Vigas de Madera de Pino", "Concreto Texturizado", "Espejo LED Retroiluminado"],
    colors: [
      { name: "Arena Clara", hex: "#ECEFF1" },
      { name: "Pino Rústico", hex: "#8D6E63" },
      { name: "Gris Concreto", hex: "#CFD8DC" }
    ]
  },
  {
    id: "sala-tv-gris",
    title: "Cocina",
    subtitle: "Render fotorrealista de cocina contemporánea y gabinetes",
    category: "Renders",
    image: r3,
    description: "Visualización 3D fotorrealista de cocina contemporánea y minimalista, integrando gabinetes de laca gris mate y panel acústico para un balance perfecto de acústica y diseño urbano.",
    type: "Visualización de Interiores y Mobiliario",
    client: "Departamento Polanco",
    location: "Ciudad de México",
    year: "2026",
    area: "22 m²",
    materials: ["Laca Gris Mate", "Piso de Madera Obscura", "Panel Acústico Integrado"],
    colors: [
      { name: "Gris Urbano", hex: "#78909C" },
      { name: "Blanco Humo", hex: "#F5F5F5" },
      { name: "Madera Ébano", hex: "#212121" }
    ]
  },
  {
    id: "recamara-principal-ww",
    title: "Recámara Principal",
    subtitle: "Visualización tridimensional y propuesta de interiorismo",
    category: "Renders",
    image: r4,
    description: "Render fotorrealista para recámara principal que equilibra la calidez del tapizado en cabecera con un mueble tocador minimalista iluminado por bombillas estilo Hollywood.",
    type: "Renderizado de Recámara y Tocador",
    client: "Residencia Lomas",
    location: "Monterrey, Nuevo León",
    year: "2026",
    area: "38 m²",
    materials: ["Cabecera de Cuero", "Tocador Wise Wood Blanco", "Piso Flotante Nogal"],
    colors: [
      { name: "Chocolate Cálido", hex: "#3E2723" },
      { name: "Blanco Nieve", hex: "#FAFAFA" },
      { name: "Gris Tapicería", hex: "#9E9E9E" }
    ]
  },
  {
    id: "cocina-blanca-ww",
    title: "Sala de Estar",
    subtitle: "Render de sala de estar moderna e integrada",
    category: "Renders",
    image: r5,
    description: "Visualización de área social integrada para sala de estar abierta, con gabinetes empotrados de estilo shaker en color blanco e isla de cuarzo.",
    type: "Renderizado de Cocina de Alta Gama",
    client: "Proyecto Las Torres",
    location: "Guadalajara, Jalisco",
    year: "2026",
    area: "45 m²",
    materials: ["Cubiertas de Cuarzo Calacatta", "Estructura de Melamina Hidrófuga", "Pintura de Poliuretano Blanco"],
    colors: [
      { name: "Blanco Shaker", hex: "#FFFFFF" },
      { name: "Veta Calacatta", hex: "#ECEFF1" },
      { name: "Roble Cava", hex: "#D7CCC8" }
    ]
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: "anteproyectos",
    title: "Anteproyectos arquitectónicos",
    description: "Diseño espacial y estudios preliminares para dar forma y viabilidad a tu futura edificación.",
    iconName: "Compass",
    details: [
      "Conceptualización espacial creativa",
      "Modelado volumétrico conceptual 3D",
      "Análisis de asoleamiento y flujos",
      "Estudio de factibilidad del terreno"
    ]
  },
  {
    id: "planos-ejecutivos",
    title: "Planos ejecutivos para permisos",
    description: "Planos constructivos detallados, ingenierías y documentación técnica listos para trámites y ejecución de obra.",
    iconName: "FileText",
    details: [
      "Planos arquitectónicos y constructivos detallados",
      "Planos de instalaciones (hidrosanitarias, eléctricas)",
      "Detalles constructivos y especificaciones de obra",
      "Gestión de firmas e integración para trámites"
    ]
  },
  {
    id: "renderizado",
    title: "Renderizado arquitectónico",
    description: "Imágenes fotorrealistas 3D de alta fidelidad con iluminación y texturas naturales que dan vida a tus proyectos.",
    iconName: "Image",
    details: [
      "Renders exteriores diurnos e integraciones con entorno",
      "Visualización de interiores con iluminación fotorrealista",
      "Recorridos virtuales y renders 360° interactivos",
      "Simulación exacta de texturas y maderas nobles"
    ]
  },
  {
    id: "dibujo-tecnico",
    title: "Dibujo arquitectónico",
    description: "Digitalización profesional en CAD de levantamientos físicos, croquis preliminares y planos arquitectónicos heredados.",
    iconName: "PenTool",
    details: [
      "Modelado CAD 2D/3D con estándares internacionales",
      "Levantamientos arquitectónicos in situ de precisión",
      "Sistematización de planos de carpintería y acabados",
      "Conversión e instrumentación de archivos"
    ]
  },
  {
    id: "carpinteria",
    title: "Proyectos de carpintería a medida",
    description: "Mobiliario inteligente, lambrines y carpintería de autor fabricados artesanalmente en maderas finas.",
    iconName: "Wrench",
    details: [
      "Diseño de mobiliario inteligente de alta gama",
      "Selección rigurosa de maderas nobles (Nogal, Roble, Cedro)",
      "Fabricación de ensamble oculto de alta precisión",
      "Instalación profesional y acabados ecológicos"
    ]
  }
];

export const WORK_STEPS: WorkStep[] = [
  {
    number: "01",
    title: "Escuchamos tu idea",
    description: "Reunión inicial para entender tus ideas, necesidades y el presupuesto disponible.",
    detail: "Platicamos contigo para capturar la esencia, estilo de vida y expectativas técnicas de tu proyecto."
  },
  {
    number: "02",
    title: "Diseñamos la propuesta",
    description: "Desarrollamos croquis espaciales y moodboards para definir el camino estético.",
    detail: "Traducimos tus requerimientos en conceptos volumétricos claros y una paleta de materiales sugerida."
  },
  {
    number: "03",
    title: "Desarrollamos planos y renders",
    description: "Creamos renders fotorrealistas en alta definición y el dibujo técnico ejecutivo.",
    detail: "Generamos visualizaciones 3D realistas y detallamos técnicamente toda la documentación de obra."
  },
  {
    number: "04",
    title: "Ajustamos el proyecto",
    description: "Perfeccionamos los detalles, acabados y materiales en base a tus comentarios.",
    detail: "Pulimos cada esquina del proyecto para que se adapte perfectamente a tu gusto y estilo de vida."
  },
  {
    number: "05",
    title: "Entrega final",
    description: "Te entregamos los planos ejecutivos listos para obra e iniciamos la fabricación.",
    detail: "Recibes planos, renders y el expediente completo. En carpintería de autor, iniciamos producción en taller."
  }
];

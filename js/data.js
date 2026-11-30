/* ============================================================
   CONTENIDO DEL SITIO  ·  aquí se edita casi todo
   - Cada proyecto tiene texto en español (es) e inglés (en).
   - Para agregar un proyecto nuevo: copia un bloque de PROJECTS,
     cambia el "slug" y los textos, y agrega sus imágenes en /img/.
   - Los datos de pago y los detalles internos NO van aquí (viven en tu Notion).
   ============================================================ */

const SITE = {
  name: "Esperanza Alvarado Núñez",
  short: "Esperanza A. N.",
  email: "eslialnu@gmail.com",
  linkedin: "",                       // pega aquí tu enlace de LinkedIn (ej: "https://www.linkedin.com/in/tu-perfil")
  cv: "files/CV_Esperanza_AN.pdf",
  portfolioPdf: "files/Portafolio_Esperanza_AN.pdf",
  logo: "img/logo.png",
};

/* Textos de la interfaz */
const UI = {
  es: {
    projects: "Proyectos", about: "Quién soy", contact: "Contacto",
    workTogether: "¿Trabajamos juntos?",
    year: "Año", role: "Rol",
    collection: "Colección", pending: "Imágenes pendientes",
    keepExploring: "Sigue explorando", drag: "Desliza →",
    downloads: "Descargas", downloadCv: "Descargar CV", downloadPdf: "Descargar portafolio (PDF)",
    rights: "Todos los derechos reservados", location: "Santiago, Chile",
    contactIntro: "Cuéntame de tu proyecto.",
    aboutTitle: "Quién soy",
    aboutStatement: "DISEÑADORA GRÁFICA EN FORMACIÓN. EDITORIAL, INFORMACIÓN E IDENTIDAD.",
    aboutIntro: "Soy estudiante de Diseño en la Universidad de Chile, con mención en Visualidad y Medios. Trabajo piezas editoriales, identidades y diseño de información, y me gusta que cada pieza tenga coherencia entre idea, imagen y color.",
    placeholderNote: "Imagen de relleno · aquí va tu material",
    zoomHint: "Pasa el cursor sobre una página para verla en detalle · clic para abrir",
    zoomHintTouch: "Toca una página para verla en detalle",
    close: "Cerrar"
  },
  en: {
    projects: "Projects", about: "About", contact: "Contact",
    workTogether: "Shall we work together?",
    year: "Year", role: "Role",
    collection: "Collection", pending: "Images coming soon",
    keepExploring: "Keep exploring", drag: "Slide →",
    downloads: "Downloads", downloadCv: "Download CV", downloadPdf: "Download portfolio (PDF)",
    rights: "All rights reserved", location: "Santiago, Chile",
    contactIntro: "Tell me about your project.",
    aboutTitle: "About",
    aboutStatement: "GRAPHIC DESIGNER IN TRAINING. EDITORIAL, INFORMATION AND IDENTITY.",
    aboutIntro: "I'm a design student at Universidad de Chile, specializing in Visuality and Media. I work on editorial pieces, identities and information design, and I like every piece to be coherent in idea, image and colour.",
    placeholderNote: "Placeholder image · your material goes here",
    zoomHint: "Hover a page to see it in detail · click to open",
    zoomHintTouch: "Tap a page to see it in detail",
    close: "Close"
  }
};

/* Datos de "Quién soy" tomados de tu CV. Cada fila: etiqueta + bloques de texto.
   Un bloque puede tener: title (negrita), sub (gris), note (gris, más abajo) y dots (0 a 5 puntos). */
const ABOUT_ROWS = [
  {
    label: { es: "Formación", en: "Education" },
    items: [
      { title: { es: "Diseño, mención en Visualidad y Medios", en: "Design, specialization in Visuality and Media" },
        sub: { es: "Universidad de Chile", en: "Universidad de Chile" }, note: { es: "[2022 – Actualidad]", en: "[2022 – Present]" } },
      { title: { es: "Diploma de enseñanza media", en: "High school diploma" },
        sub: { es: "Liceo Experimental Manuel de Salas, Santiago", en: "Liceo Experimental Manuel de Salas, Santiago" }, note: { es: "[2021]", en: "[2021]" } },
      { title: { es: "Primer año de enseñanza media", en: "First year of high school" },
        sub: { es: "Highgate Wood School, Londres, Inglaterra", en: "Highgate Wood School, London, England" }, note: { es: "[2017]", en: "[2017]" } }
    ]
  },
  {
    label: { es: "Certificados", en: "Certificates" },
    items: [
      { title: { es: "Abstract Painting Studio", en: "Abstract Painting Studio" },
        sub: { es: "OCAD University, Toronto, Canadá", en: "OCAD University, Toronto, Canada" }, note: { es: "[2023]", en: "[2023]" } },
      { title: { es: "Diploma en Trabajo en Equipo", en: "Diploma in Teamwork" },
        sub: { es: "Universidad de Chile", en: "Universidad de Chile" }, note: { es: "[2021]", en: "[2021]" } }
    ]
  },
  {
    label: { es: "Idiomas", en: "Languages" },
    items: [
      { title: { es: "Español (nativo)", en: "Spanish (native)" } },
      { title: { es: "Inglés (avanzado)", en: "English (advanced)" } }
    ]
  },
  {
    label: { es: "Programas", en: "Software" },
    items: [
      { title: { es: "Illustrator", en: "Illustrator" }, dots: 4 },
      { title: { es: "InDesign", en: "InDesign" }, dots: 4 },
      { title: { es: "Photoshop", en: "Photoshop" }, dots: 4 },
      { title: { es: "Figma", en: "Figma" }, dots: 2 }
    ]
  },
  {
    label: { es: "Experiencia", en: "Experience" },
    items: [
      { title: { es: "Práctica laboral · CINCEL", en: "Internship · CINCEL" }, note: { es: "2026 · Proyectos de diseño gráfico y UX, piezas editoriales y memorias corporativas.", en: "2026 · Graphic design and UX projects, editorial pieces and corporate reports." } },
      { title: { es: "Diseño y diagramación · Revista La Lengua", en: "Design and layout · La Lengua Magazine" }, note: { es: "2026 · Composiciones editoriales y narrativa visual, con texto, ilustración y recursos gráficos.", en: "2026 · Editorial compositions and visual storytelling, combining text, illustration and graphic resources." } },
      { title: { es: "Identidad y sistema visual · Red Camina (Universidad de Toronto)", en: "Identity and visual system · Red Camina (University of Toronto)" }, note: { es: "2025–2026 · Identidad, plantillas para presentaciones y publicaciones, y aplicación en plataformas digitales.", en: "2025–2026 · Identity, presentation and publication templates, and application on digital platforms." } },
      { title: { es: "Diseño visual · Simposio latinoamericano (Chile–Canadá)", en: "Visual design · Latin American Symposium (Chile–Canada)" }, note: { es: "2025 · Identidad y piezas de difusión en formatos digitales e impresos.", en: "2025 · Identity and promotional pieces in digital and printed formats." } }
    ]
  },
  {
    label: { es: "Voluntariado", en: "Volunteering" },
    items: [
      { title: { es: "Experiencia internacional", en: "International experience" }, note: { es: "2016–2017 · Asistente de enseñanza de inglés en una escuela primaria en Yogyakarta, Indonesia; apoyo en construcción en Blue Lagoon Resort, Koh Chang, Tailandia; apoyo a migrantes latinoamericanos en IRMO, Londres.", en: "2016–2017 · English teaching assistant at a primary school in Yogyakarta, Indonesia; construction support at Blue Lagoon Resort, Koh Chang, Thailand; support for Latin American migrants at IRMO, London." } }
    ]
  }
];

/* ph = color del bloque de relleno mientras no hay imágenes: y (amarillo) · b (celeste) · g (gris azulado) */
const PROJECTS = [
  {
    slug: "revista-la-lengua",
    num: "01",
    ph: "y",
    cover: "img/lalengua/t5/cover.jpg",
    ratio: "4/5",
    title: { es: "Revista La Lengua", en: "La Lengua Magazine" },
    kind: { es: "Editorial", en: "Editorial" },
    year: { es: "2026 · en curso", en: "2026 · ongoing" },
    role: { es: "Diseño y diagramación de la revista", en: "Magazine design and layout" },
    desc: {
      es: "Revista cultural que diseño y diagramo cada dos meses aproximadamente. Cada texto se une a su ilustración y el color de cada página sale de ella, para que cada pieza se sienta como un mundo propio. Incluye los tomos 3, 4 y 5 publicados en El Ciudadano y las ediciones especiales del FIC de Valdivia y Viña del Mar.",
      en: "A cultural magazine that I design and lay out roughly every two months. Each text is paired with its illustration and the colour of each page comes from it, so every piece feels like a world of its own. It includes issues 3, 4 and 5 published in El Ciudadano and the special editions for the Valdivia and Viña del Mar film festivals (FIC)."
    },
    collection: [
      { id: "t5", label: { es: "N.º 5 · El Amor", en: "No. 5 · Love" }, folder: "img/lalengua/t5" },
      { id: "t4", label: { es: "N.º 4 · La Ciudad", en: "No. 4 · The City" }, folder: "img/lalengua/t4" },
      { id: "t3", label: { es: "N.º 3 · El Trabajo", en: "No. 3 · Work" }, folder: "img/lalengua/t3" },
      { id: "ficv", label: { es: "Edición especial · FIC Valdivia", en: "Special edition · FIC Valdivia" }, folder: "img/lalengua/ficv" },
      { id: "ficvina", label: { es: "Edición especial · FIC Viña del Mar", en: "Special edition · FIC Viña del Mar" }, folder: "img/lalengua/ficvina" }
    ]
  },
  {
    slug: "red-camina",
    num: "02",
    ph: "b",
    ratio: "1/1",
    title: { es: "Red Camina", en: "Red Camina" },
    kind: { es: "Identidad · Presentaciones · Boletín", en: "Identity · Presentations · Newsletter" },
    year: { es: "2025–2026", en: "2025–2026" },
    role: { es: "Diseño de identidad y sistema visual", en: "Identity and visual system design" },
    desc: {
      es: "Identidad gráfica para una red de investigación sobre educación, migración e inclusión en América Latina, de la Universidad de Toronto. Incluye el logo, el post de lanzamiento, plantillas de presentaciones y una plantilla de boletín reutilizable para distintos temas.",
      en: "Graphic identity for a research network on education, migration and inclusion in Latin America, from the University of Toronto. It includes the logo, the launch post, presentation templates and a reusable newsletter template for different topics."
    }
  },
  {
    slug: "simposio-latinoamericano",
    num: "03",
    ph: "g",
    ratio: "3/4",
    title: { es: "Simposio latinoamericano", en: "Latin American Symposium" },
    kind: { es: "Gráfica de evento · Identidad", en: "Event graphics · Identity" },
    year: { es: "2025", en: "2025" },
    role: { es: "Diseño visual del simposio", en: "Visual design of the symposium" },
    desc: {
      es: "Identidad y piezas gráficas de un simposio académico internacional realizado el 30 de septiembre y el 1 de octubre de 2025, de forma presencial y por Zoom entre Chile y Canadá. Incluye afiche, pendón y publicaciones para redes, con una composición de libros unidos por hilos de colores y pequeñas personas que caminan entre ellos.",
      en: "Identity and graphic pieces for an international academic symposium held on 30 September and 1 October 2025, in person and on Zoom between Chile and Canada. It includes a poster, a banner and social media posts, with a composition of books joined by coloured threads and small people walking between them."
    }
  },
  {
    slug: "kuruf",
    num: "04",
    ph: "y",
    ratio: "4/5",
    title: { es: "Kürüf", en: "Kürüf" },
    kind: { es: "Libro · Afiche · Traje · Logo", en: "Book · Poster · Costume · Logo" },
    year: { es: "2025", en: "2025" },
    role: { es: "Estudiante creadora", en: "Student creator" },
    desc: {
      es: "Superhéroe ficticio que combate la contaminación del aire de Quintero, creado a partir de una investigación del territorio. Incluye un libro, un afiche, el traje y el logo.",
      en: "A fictional superhero who fights air pollution in Quintero, created from research into the territory. It includes a book, a poster, the costume and the logo."
    }
  },
  {
    slug: "fotografia-analoga",
    num: "05",
    ph: "b",
    ratio: "1/1",
    title: { es: "Fotografía análoga", en: "Analog photography" },
    kind: { es: "Libro infográfico", en: "Infographic book" },
    year: { es: "2025", en: "2025" },
    role: { es: "Estudiante creadora", en: "Student creator" },
    desc: {
      es: "Libro infográfico para aprender el oficio de la fotografía análoga, con íconos propios, un catálogo de fotógrafos y una comparación entre el ojo humano y el lente de una cámara análoga.",
      en: "An infographic book to learn the craft of analog photography, with custom icons, a catalogue of photographers and a comparison between the human eye and the lens of an analog camera."
    }
  },
  {
    slug: "ia-y-alimentacion",
    num: "06",
    ph: "g",
    ratio: "3/4",
    title: { es: "IA y alimentación", en: "AI and food" },
    kind: { es: "Infografía · Stand interactivo", en: "Infographic · Interactive stand" },
    year: { es: "2025", en: "2025" },
    role: { es: "Estudiante creadora", en: "Student creator" },
    desc: {
      es: "Afiche y stand interactivo sobre la inteligencia artificial y la alimentación, pensado como una mesa chilena acogedora: tarjetas de alimentos, individuales con diseño de Lozapenco y posavasos impresos en 3D.",
      en: "A poster and interactive stand about artificial intelligence and food, designed as a welcoming Chilean table: food cards, placemats designed by Lozapenco and 3D-printed coasters."
    }
  },
  {
    slug: "kids4kids",
    num: "07",
    ph: "y",
    ratio: "1/1",
    title: { es: "Kids4Kids", en: "Kids4Kids" },
    kind: { es: "Identidad de marca", en: "Brand identity" },
    year: { es: "2025", en: "2025" },
    role: { es: "Diseñadora", en: "Designer" },
    desc: {
      es: "Propuestas de logo para una tienda ficticia de ropa reutilizada de bebé, con una imagen amable y los colores definidos por el grupo.",
      en: "Logo proposals for a fictional second-hand baby clothes shop, with a friendly look and the colours defined by the group."
    }
  }
];

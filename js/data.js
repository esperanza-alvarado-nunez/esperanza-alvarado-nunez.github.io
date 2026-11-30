/* ============================================================
   CONTENIDO DEL SITIO  ·  aquí se edita casi todo
   - Cada proyecto tiene texto en español (es) e inglés (en).
   - Para agregar un proyecto nuevo: copia un bloque de PROJECTS,
     cambia el "slug" y los textos, y agrega sus imágenes en /img/.
   - Los datos de pago NO van aquí (son privados).
   ============================================================ */

const SITE = {
  name: "Esperanza Alvarado Núñez",
  short: "Esperanza A. N.",
  email: "eslialnu@gmail.com",
  linkedin: "",                       // pega aquí tu enlace de LinkedIn (ej: "https://www.linkedin.com/in/tu-perfil")
  cv: "files/CV_Esperanza_AN.pdf",
  portfolioPdf: "files/Portafolio_Esperanza_AN.pdf",
};

/* Textos de la interfaz */
const UI = {
  es: {
    projects: "Proyectos", about: "Quién soy", contact: "Contacto",
    workTogether: "¿Trabajamos juntos?", writeMe: "Escríbeme",
    info: "Información", client: "Cliente", year: "Año", role: "Rol", team: "Equipo", result: "Resultado",
    problem: "Problema", objective: "Objetivo", process: "Proceso", decisions: "Decisiones", learnings: "Aprendizajes",
    caseStudy: "Caso de estudio", collection: "Colección", pending: "Imágenes pendientes",
    keepExploring: "Sigue explorando", drag: "Desliza →",
    downloads: "Descargas", downloadCv: "Descargar CV", downloadPdf: "Descargar portafolio (PDF)",
    rights: "Todos los derechos reservados", location: "Santiago, Chile",
    contactIntro: "Cuéntame de tu proyecto.",
    aboutTitle: "Quién soy",
    aboutStatement: "DISEÑADORA GRÁFICA EN FORMACIÓN. EDITORIAL, INFORMACIÓN E IDENTIDAD.",
    aboutBody: [
      "Soy estudiante de Diseño en la Universidad de Chile, con mención en Visualidad y Medios. Trabajo piezas editoriales, identidades y diseño de información, y me gusta que cada pieza tenga coherencia entre idea, imagen y color.",
      "Diseño y diagramo la revista La Lengua, he hecho identidad y gráfica para redes y organizaciones, y realicé mi práctica profesional en CINCEL, en proyectos de diseño gráfico y UX.",
      "He vivido y trabajado en Canadá, Indonesia y Tailandia. Ese recorrido me enseñó a trabajar con personas muy distintas y a adaptarme rápido."
    ],
    placeholderNote: "Imagen de relleno · aquí va tu material"
  },
  en: {
    projects: "Projects", about: "About", contact: "Contact",
    workTogether: "Shall we work together?", writeMe: "Write to me",
    info: "Information", client: "Client", year: "Year", role: "Role", team: "Team", result: "Result",
    problem: "Problem", objective: "Goal", process: "Process", decisions: "Decisions", learnings: "Takeaways",
    caseStudy: "Case study", collection: "Collection", pending: "Images coming soon",
    keepExploring: "Keep exploring", drag: "Slide →",
    downloads: "Downloads", downloadCv: "Download CV", downloadPdf: "Download portfolio (PDF)",
    rights: "All rights reserved", location: "Santiago, Chile",
    contactIntro: "Tell me about your project.",
    aboutTitle: "About",
    aboutStatement: "GRAPHIC DESIGNER IN TRAINING. EDITORIAL, INFORMATION AND IDENTITY.",
    aboutBody: [
      "I'm a design student at Universidad de Chile, specializing in Visuality and Media. I work on editorial pieces, identities and information design, and I like every piece to be coherent in idea, image and colour.",
      "I design and lay out La Lengua magazine, I've made identity and graphics for social media and organizations, and I did my professional internship at CINCEL, on graphic design and UX projects.",
      "I've lived and worked in Canada, Indonesia and Thailand. That path taught me to work with very different people and to adapt quickly."
    ],
    placeholderNote: "Placeholder image · your material goes here"
  }
};

/* ph = color del bloque de relleno mientras no hay imágenes: y (amarillo) · b (celeste) · g (gris azulado) */
const PROJECTS = [
  {
    slug: "revista-la-lengua",
    num: "01",
    ph: "y",
    cover: "img/lalengua/t5/cover.jpg",
    ratio: "4/5",
    caseStudy: true,
    title: { es: "Revista La Lengua", en: "La Lengua Magazine" },
    kind: { es: "Editorial", en: "Editorial" },
    year: { es: "2026 · en curso", en: "2026 · ongoing" },
    client: { es: "Revista La Lengua · Diario El Ciudadano", en: "La Lengua Magazine · El Ciudadano newspaper" },
    role: { es: "Diseño y diagramación de la revista", en: "Magazine design and layout" },
    team: { es: "Diseñadora, periodista, profesora de filosofía", en: "Designer, journalist, philosophy teacher" },
    result: {
      es: "Una colección que crece con cada número: las ediciones especiales del FIC (Valdivia y Viña del Mar) y los tomos 3 «El Trabajo», 4 «La Ciudad» y 5 «El Amor» en El Ciudadano.",
      en: "A collection that grows with every issue: the special FIC editions (Valdivia and Viña del Mar) and issues 3 “Work”, 4 “The City” and 5 “Love” in El Ciudadano."
    },
    problem: {
      es: "Diagramar cada número con las medidas y los márgenes que establece el diario El Ciudadano, sin perder la identidad de la revista y tratando de no repetir recursos. En las ediciones del FIC, además, la temática era el cine.",
      en: "Lay out every issue within the sizes and margins set by El Ciudadano newspaper, without losing the magazine's identity and trying not to repeat resources. For the FIC editions, the theme was cinema."
    },
    objective: {
      es: "Legibilidad, creatividad y diferenciación: que cada texto, con su ilustración, se sienta como un mundo.",
      en: "Legibility, creativity and differentiation: every text, with its illustration, should feel like a world of its own."
    },
    process: {
      es: "Recibo los textos y las ilustraciones y los acomodo en las páginas correspondientes, una imagen y un texto. El color de cada página sale de la ilustración, y el concepto de cada diagramación, de la temática. Se trabaja dentro del formato grande y los márgenes del diario.",
      en: "I receive the texts and illustrations and place them on their pages, one image and one text. The colour of each page comes from the illustration, and the concept of each layout from its theme. The work happens inside the newspaper's large format and margins."
    },
    decisions: {
      es: "Mantener el margen blanco que impone el diario y usarlo como recurso: enmarca cada pieza y da más enfoque al centro, como si cada mundo estuviera enmarcado. El color de cada página sale de la ilustración, para que texto, imagen, diagramación y color tengan coherencia.",
      en: "Keep the white margin imposed by the newspaper and use it as a resource: it frames every piece and gives more focus to the centre, as if each world were framed. The colour of each page comes from the illustration, so that text, image, layout and colour stay coherent."
    },
    learnings: {
      es: "Una restricción del cliente, como el margen blanco del diario, puede convertirse en un recurso de diseño. Cuando texto, ilustración, color y diagramación son coherentes, cada pieza se siente como un mundo propio.",
      en: "A client's constraint, like the newspaper's white margin, can become a design resource. When text, illustration, colour and layout are coherent, each piece feels like a world of its own."
    },
    collection: [
      { id: "t5", label: { es: "N.º 5 · El Amor", en: "No. 5 · Love" }, folder: "img/lalengua/t5", pages: 8 },
      { id: "t4", label: { es: "N.º 4 · La Ciudad", en: "No. 4 · The City" }, folder: "img/lalengua/t4", pages: 8 },
      { id: "t3", label: { es: "N.º 3 · El Trabajo", en: "No. 3 · Work" }, folder: "img/lalengua/t3", pages: 8 },
      { id: "ficv", label: { es: "Edición especial · FIC Valdivia", en: "Special edition · FIC Valdivia" }, folder: "img/lalengua/ficv", pages: 16 },
      { id: "ficvina", label: { es: "Edición especial · FIC Viña del Mar", en: "Special edition · FIC Viña del Mar" }, folder: "img/lalengua/ficvina", pages: 16 }
    ]
  },
  {
    slug: "red-camina",
    num: "02",
    ph: "b",
    ratio: "1/1",
    caseStudy: true,
    title: { es: "Red Camina", en: "Red Camina" },
    kind: { es: "Identidad · Presentaciones · Boletín", en: "Identity · Presentations · Newsletter" },
    year: { es: "2025–2026", en: "2025–2026" },
    client: { es: "Red Camina (Universidad de Toronto)", en: "Red Camina (University of Toronto)" },
    role: { es: "Diseño de identidad y sistema visual", en: "Identity and visual system design" },
    team: { es: "Psicólogos, periodistas, académicos", en: "Psychologists, journalists, academics" },
    result: {
      es: "Identidad gráfica para una organización que recién empezaba, con plantillas de presentaciones y una plantilla de boletín reutilizable.",
      en: "A graphic identity for an organization just getting started, with presentation templates and a reusable newsletter template."
    },
    problem: {
      es: "Un equipo de académicos quería crear una red de investigación sobre educación, migración e inclusión en América Latina. Me entregaron los conceptos, la idea y los valores, y de ahí partió el logo, el post de lanzamiento y las plantillas.",
      en: "A team of academics wanted to create a research network on education, migration and inclusion in Latin America. They gave me the concepts, the idea and the values, and from there came the logo, the launch post and the templates."
    },
    objective: {
      es: "Crear una red sólida y profesional.",
      en: "Create a solid, professional network."
    },
    process: {
      es: "Conversar con el cliente, preguntar si han visto referentes que les gusten, buscar referentes de logos corporativos, construir la identidad gráfica, mostrar avances y ajustar. Entregar y lanzar. Lo mismo con el resto de las piezas.",
      en: "Talk with the client, ask about references they like, research corporate logo references, build the graphic identity, show progress and adjust. Deliver and launch. The same for the rest of the pieces."
    },
    decisions: {
      es: "En el boletín, diseñar una plantilla con una base que sirviera para distintos temas y con la mayor cantidad posible de recursos de diseño de información, en lugar de resolver un solo número.",
      en: "For the newsletter, design a template with a base that works for different topics and includes as many information-design resources as possible, instead of solving a single issue."
    },
    learnings: {
      es: "Construir una identidad desde cero para una organización que recién empieza, mostrando avances y ajustando junto al equipo. El boletín fue un desafío: nunca había hecho uno, y menos una plantilla reutilizable.",
      en: "Building an identity from scratch for a brand-new organization, showing progress and adjusting together with the team. The newsletter was a challenge: I had never made one, let alone a reusable template."
    }
  },
  {
    slug: "simposio-latinoamericano",
    num: "03",
    ph: "g",
    ratio: "3/4",
    caseStudy: true,
    title: { es: "Simposio latinoamericano", en: "Latin American Symposium" },
    kind: { es: "Gráfica de evento · Identidad", en: "Event graphics · Identity" },
    year: { es: "2025", en: "2025" },
    client: { es: "University of Toronto (OISE) y Universidad Católica Silva Henríquez", en: "University of Toronto (OISE) and Universidad Católica Silva Henríquez" },
    role: { es: "Diseño visual del simposio", en: "Visual design of the symposium" },
    team: { es: "Psicólogos, periodistas, académicos", en: "Psychologists, journalists, academics" },
    result: {
      es: "Simposio realizado el 30 de septiembre y el 1 de octubre de 2025, de forma presencial y por Zoom (Chile–Canadá). Afiche, pendón y piezas para redes.",
      en: "Symposium held on 30 September and 1 October 2025, in person and on Zoom (Chile–Canada). Poster, banner and social media pieces."
    },
    problem: {
      es: "Entender el simposio, su objetivo, sus usuarios y su tema, y con eso crear piezas gráficas de difusión en distintas plataformas y formatos.",
      en: "Understand the symposium, its goal, its audience and its topic, and from that create promotional graphics for different platforms and formats."
    },
    objective: {
      es: "Que las gráficas capten la atención y den ganas de asistir al simposio.",
      en: "Graphics that catch attention and make people want to attend the symposium."
    },
    process: {
      es: "Conversar con el cliente, preguntar por referentes que les gusten y buscar referentes de este tipo de trabajos, ya que era mi primer trabajo de diseño en torno a la educación. Construir la identidad gráfica, mostrar avances y ajustar. Entregar y lanzar.",
      en: "Talk with the client, ask about references they like and research references for this kind of work, since it was my first design job around education. Build the graphic identity, show progress and adjust. Deliver and launch."
    },
    decisions: {
      es: "El cliente pidió que se vieran libros o lápices, pero sin parecer infantil y sin una gráfica parecida a la de otros. Resolví con una composición de libros, algunos abiertos y otros cerrados, unidos por hilos de colores, con pequeñas personas (íconos) caminando entre ellos: algunas se topan, otras van solas, unas llevan libros y otras mochila, más grandes y más chicas.",
      en: "The client asked for books or pencils, but without looking childish or similar to other graphics. I solved it with a composition of books, some open and some closed, joined by coloured threads, with small people (icons) walking between them: some bump into each other, others walk alone, some carry books and others backpacks, bigger and smaller."
    },
    learnings: {
      es: "Mi primer trabajo de diseño en torno a la educación: entender el tema, el objetivo y los usuarios antes de diseñar, y adaptar la identidad a distintas plataformas y formatos.",
      en: "My first design job around education: understand the topic, the goal and the audience before designing, and adapt the identity to different platforms and formats."
    }
  },
  {
    slug: "kuruf",
    num: "04",
    ph: "y",
    ratio: "4/5",
    caseStudy: true,
    title: { es: "Kürüf", en: "Kürüf" },
    kind: { es: "Libro · Afiche · Traje · Logo", en: "Book · Poster · Costume · Logo" },
    year: { es: "2025", en: "2025" },
    client: { es: "Universidad de Chile", en: "Universidad de Chile" },
    role: { es: "Estudiante creadora", en: "Student creator" },
    team: { es: "Individual", en: "Solo" },
    result: {
      es: "Un superhéroe ficticio que combate la contaminación del aire de Quintero, con su vestuario, un afiche, un libro y un logo.",
      en: "A fictional superhero who fights air pollution in Quintero, with a costume, a poster, a book and a logo."
    },
    problem: {
      es: "Elegir una zona de Chile con la que sentir conexión y crear un superhéroe que combata una contingencia real, situándolo con contexto, villanos e historia.",
      en: "Choose a part of Chile I feel connected to and create a superhero who fights a real issue, giving them context, villains and a story."
    },
    objective: {
      es: "Que llame la atención, que la gente conecte con la historia y que todo lo propuesto tenga coherencia.",
      en: "Catch attention, make people connect with the story and keep everything coherent."
    },
    process: {
      es: "Elegir Quintero, que conocí por casualidad esas semanas al visitar una casa y a una persona que vive ahí. Investigar la zona y su contaminación, crear el superhéroe y su mundo, y construir las piezas: vestuario, afiche, libro y logo.",
      en: "Choose Quintero, which I came across by chance in those weeks when I visited a house and a person who lives there. Research the area and its pollution, create the superhero and their world, and build the pieces: costume, poster, book and logo."
    },
    decisions: {
      es: "Reducir la zona de estudio. Al principio iba a ser un área más amplia, pero con el tiempo disponible no iba a poder investigar lo suficiente y habría quedado muy por encima. Preferí cerrarla a Quintero para enfocar todo en un mismo lugar.",
      en: "Narrow the study area. At first it was going to be a wider area, but with the time available I couldn't have researched it enough and it would have stayed superficial. I preferred to focus on Quintero to put everything into one place."
    },
    learnings: {
      es: "Investigar un territorio real para construir un mundo ficticio coherente, con piezas que se conectan entre sí. Acotar el alcance según el tiempo disponible permite profundizar más.",
      en: "Researching a real territory to build a coherent fictional world, with pieces that connect to each other. Narrowing the scope to the available time lets you go deeper."
    }
  },
  {
    slug: "fotografia-analoga",
    num: "05",
    ph: "b",
    ratio: "1/1",
    caseStudy: false,
    title: { es: "Fotografía análoga", en: "Analog photography" },
    kind: { es: "Libro infográfico", en: "Infographic book" },
    year: { es: "2025", en: "2025" },
    client: { es: "Universidad de Chile", en: "Universidad de Chile" },
    role: { es: "Estudiante creadora", en: "Student creator" },
    team: { es: "Individual", en: "Solo" },
    result: {
      es: "Libro infográfico sobre la fotografía análoga: íconos propios, un catálogo de fotógrafos y la información clave para aprender el oficio. Incluye una comparación entre el ojo humano y el lente de una cámara análoga.",
      en: "An infographic book about analog photography: custom icons, a catalogue of photographers and the key information to learn the craft. It includes a comparison between the human eye and the lens of an analog camera."
    }
  },
  {
    slug: "ia-y-alimentacion",
    num: "06",
    ph: "g",
    ratio: "3/4",
    caseStudy: false,
    title: { es: "IA y alimentación", en: "AI and food" },
    kind: { es: "Infografía · Stand interactivo", en: "Infographic · Interactive stand" },
    year: { es: "2025", en: "2025" },
    client: { es: "Universidad de Chile", en: "Universidad de Chile" },
    role: { es: "Estudiante creadora", en: "Student creator" },
    team: { es: "Individual", en: "Solo" },
    result: {
      es: "Afiche y stand sobre la IA y la alimentación, pensado como una mesa chilena acogedora: tarjetas de alimentos, individuales con diseño de Lozapenco y posavasos impresos en 3D.",
      en: "A poster and stand about AI and food, designed as a welcoming Chilean table: food cards, placemats designed by Lozapenco and 3D-printed coasters."
    }
  },
  {
    slug: "kids4kids",
    num: "07",
    ph: "y",
    ratio: "1/1",
    caseStudy: false,
    title: { es: "Kids4Kids", en: "Kids4Kids" },
    kind: { es: "Identidad de marca", en: "Brand identity" },
    year: { es: "2025", en: "2025" },
    client: { es: "Grupo de estudiantes de magíster en UX (sitio web ficticio)", en: "Group of UX master's students (fictional website)" },
    role: { es: "Diseñadora", en: "Designer" },
    team: { es: "Estudiantes de magíster en UX", en: "UX master's students" },
    result: {
      es: "Propuestas de logo para una tienda ficticia de ropa reutilizada de bebé, amable a la vista y con los colores definidos por el grupo.",
      en: "Logo proposals for a fictional second-hand baby clothes shop, friendly to the eye and using the colours defined by the group."
    }
  }
];

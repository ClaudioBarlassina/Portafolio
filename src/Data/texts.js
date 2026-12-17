export const texts = {
  en: {
    navbar: {
      home: 'Home',
      projects: 'Projects',
      about: 'About',
      contact: 'Contact',
    },
    home: {
      title: "Hi, I'm Claudio Barlassina",
      subtitle: 'Full-Stack Web Developer',
      description:
        'Web Developer focused on building clean, functional web applications. I work mainly with React and modern web tools, paying attention to usability, performance, and straightforward solutions that make products easier to use.',
      button: 'Projects',
    },
    about: {
      title: 'About Me',
      skillsTitle: 'My tech stack',
      intro:
        'Here you will find more information about who I am, what I do, and my current skills in web development and technology.',
      subtitle: 'Get to know me',
      description1:
        "I'm a Full-Stack Web Developer with a strong focus on frontend development, building and maintaining modern websites and web applications. I care about creating clean, functional, and user-friendly interfaces that contribute to the success of the final product.",
      description2:
        'In my free time, I continuously improve my skills by learning new technologies and building real-world projects to apply what I learn in practice.',
      description3:
        'I adapt well to teamwork, prioritize clean and maintainable code, and enjoy turning ideas into functional products.',
      opportunities:
        "I'm currently open to job opportunities where I can add value, continue growing as a developer, and collaborate with teams passionate about technology and building quality products.",
      ctaProjects: 'View Projects',
      ctaContact: 'Contact',
    },
    projects: {
      title: 'Projects',
      portfolioLabel: 'PORTFOLIO / 01—05',
      1: {
        cvManager: {
          title: 'CV Manager',
          label: 'Full Stack + AI',
          description:
            'A full-stack application for intelligent CV management. Upload multiple PDFs via drag & drop, and AI automatically extracts personal data, skills, experience, and education. Features a dashboard with search and filters, CSV/PDF export, role-based authentication (user/admin/superadmin), admin panel, and subscription management.',
          image: 'miniaturaCvManager.png',
          techTitle: 'Technologies',
          tech: ['React', 'TailwindCSS', 'Express', 'MongoDB', 'OpenAI', 'JWT', 'Multer', 'Zustand'],
          featuresTitle: 'Features',
          demo: 'https://cv-manager-blush.vercel.app/login',
          github: 'https://github.com/ClaudioBarlassina/cv-manager',
          features: [
            'Drag & drop multiple PDF upload',
            'AI-powered CV data extraction',
            'Dashboard with search and filters',
            'CSV and PDF export',
            'Role-based authentication (user/admin/superadmin)',
            'Admin panel for user management',
            'Subscription management system',
            'Decoupled frontend/backend architecture',
          ],
        },
      },
      2: {
        ecommerce: {
          title: 'Star-Accessories | eCommerce',
          description:
            'Full eCommerce platform with a decoupled frontend/backend architecture and its own database. The React frontend features a persistent cart (Zustand), image carousel (Swiper), Firebase authentication, and admin panel. The Express + MongoDB (Atlas) backend handles products and order management with Cloudinary image upload and email notifications via Nodemailer.',
          techTitle: 'Tech Stack',
          label: 'Client project',
          image: 'miniaturaStar.png',
          tech: ['React', 'Vite', 'Zustand', 'Firebase', 'Swiper', 'Node.js', 'Express', 'MongoDB', 'Cloudinary', 'Nodemailer'],
          featuresTitle: 'Key Features',
          demo: 'https://star-accesorios.vercel.app/',
          github: 'https://github.com/ClaudioBarlassina/Star-Accesorios',
          features: [
            'Decoupled frontend/backend architecture',
            'Persistent shopping cart with Zustand',
            'Image carousel with Swiper',
            'Firebase authentication for admin panel',
            'REST API with Express and MongoDB',
            'Product filtering by category, subcategory, brand, price',
            'Product search by name',
            'Pagination',
            'Cloudinary image upload and management',
            'Order management with email notifications via Nodemailer',
            'Mobile-first responsive design',
          ],
        },
      },
      3: {
        postresAntojitos: {
          title: 'Postres Antojitos',
          label: 'eCommerce · PWA',
          description:
            'Mobile-first storefront for homemade desserts, with a searchable and filterable catalog, favorites, a stock-aware cart, and WhatsApp ordering. Includes private catalog administration, image management, and an installable PWA.',
          image: 'postres-antojitos-icon.svg',
          imageFit: 'contain',
          techTitle: 'Technologies',
          tech: ['JavaScript', 'Node.js', 'Express', 'MongoDB', 'Firebase', 'Cloudinary', 'PWA'],
          featuresTitle: 'Features',
          demo: 'https://postres-antojitos.vercel.app/',
          github: 'https://github.com/ClaudioBarlassina/PostresAntojitos',
          features: [
            'Searchable catalog with product filters',
            'Favorites and stock-aware shopping cart',
            'Order placement through WhatsApp',
            'Private admin panel for catalog management',
            'Image uploads managed with Cloudinary',
            'Installable Progressive Web App',
          ],
        },
      },
      4: {
        finanzx: {
          title: 'FinanzX',
          label: 'Finance · PWA',
          description:
            'A household finance PWA for tracking categorized income and expenses, plus monthly commitments. Supports shared households, recurring and installment payments, data synchronization, and offline use.',
          image: 'finanzx-icon.svg',
          imageFit: 'contain',
          techTitle: 'Technologies',
          tech: ['JavaScript', 'Node.js', 'MongoDB', 'PWA', 'Service Worker'],
          featuresTitle: 'Features',
          demo: 'https://finanzx.vercel.app/',
          github: 'https://github.com/ClaudioBarlassina/finanzx',
          features: [
            'Shared households with invitation codes',
            'Income and expenses organized by category',
            'One-time, installment, and recurring commitments',
            'Monthly payment tracking',
            'Local data import and synchronization',
            'Installable PWA with offline support',
          ],
        },
      },
      5: {
        liveTv: {
          title: 'LiveTV \u2013 World Cup 2026',
          label: 'Personal Project',
          description:
            'Multiplatform live streaming app for the 2026 World Cup, compatible with Android TV, Apple TV and Web. Multiple players (FULL, SPLIT, 1+2 and fullscreen), HLS streaming with built-in proxy to avoid CORS blocks, official 2026 World Cup real-time data (matches, standings, statistics), calendar with filters by group/team/status, standings table, elimination brackets, activation code subscription system with complete admin panel (code, channel and configuration management), responsive design, dark mode, keyboard/TV remote navigation and automatic updates every 30 seconds.',
          image: '01-main.png',
          techTitle: 'Technologies',
          tech: ['Expo', 'React Native', 'Node.js', 'MongoDB', 'HLS.js', 'Vercel', 'Render'],
          featuresTitle: 'Features',
          demo: 'https://like-tv.vercel.app/',
          github: 'https://github.com/ClaudioBarlassina/LiveTV',
          features: [
            'Multiplatform: Android TV, Apple TV and Web',
            'Multiple players: FULL, SPLIT, 1+2 and fullscreen',
            'HLS streaming with built-in CORS proxy',
            'Official 2026 World Cup real-time data (matches, standings, statistics)',
            'Calendar with filters by group/team/status',
            'Standings table and elimination brackets',
            'Activation code subscription system',
            'Complete admin panel (codes, channels, configuration)',
            'Responsive design and dark mode',
            'Keyboard and TV remote navigation',
            'Automatic updates every 30 seconds',
          ],
        },
      },
    },
    contact: {
      title: 'Contact',
      description:
        'Results-oriented web developer who builds and manages websites and web applications that contribute to the overall success of the product. Feel free to contact me for opportunities or collaborations.',
      location: 'Find me at:',
      email: 'Email',
      cta: 'Send message',
    },
  },
  es: {
    navbar: {
      home: 'Inicio',
      projects: 'Proyectos',
      about: 'Sobre m\u00ed',
      contact: 'Contacto',
    },
    home: {
      title: 'Hola, soy Claudio Barlassina',
      subtitle: 'Desarrollador Web Full-Stack',
      description:
        'Desarrollador Web enfocado en crear aplicaciones web limpias, funcionales y modernas. Trabajo principalmente con React y herramientas actuales, prestando atenci\u00f3n a la usabilidad, el rendimiento y soluciones claras que mejoran la experiencia del usuario.',
      button: 'Proyectos',
    },
    about: {
      title: 'Sobre m\u00ed',
      skillsTitle: 'Mi stack tecnológico',
      intro:
        'Aqu\u00ed encontrar\u00e1s m\u00e1s informaci\u00f3n sobre qui\u00e9n soy, qu\u00e9 hago y cu\u00e1les son mis habilidades actuales en desarrollo web y tecnolog\u00eda.',
      subtitle: 'Con\u00f3ceme',
      description1:
        'Soy Desarrollador Web Full-Stack con un fuerte enfoque en el desarrollo frontend, creando y manteniendo sitios web y aplicaciones modernas. Me interesa desarrollar interfaces limpias, funcionales y f\u00e1ciles de usar que aporten valor al producto final.',
      description2:
        'En mi tiempo libre, contin\u00fao mejorando mis habilidades aprendiendo nuevas tecnolog\u00edas y desarrollando proyectos reales para aplicar lo aprendido en la pr\u00e1ctica.',
      description3:
        'Me adapto bien al trabajo en equipo, priorizo el c\u00f3digo limpio y mantenible, y disfruto transformar ideas en productos funcionales.',
      opportunities:
        'Actualmente estoy abierto a oportunidades laborales donde pueda aportar valor, seguir creciendo como desarrollador y colaborar con equipos apasionados por la tecnolog\u00eda y la creaci\u00f3n de productos de calidad.',
      ctaProjects: 'Ver proyectos',
      ctaContact: 'Contacto',
    },
    projects: {
      title: 'Proyectos',
      portfolioLabel: 'PORTAFOLIO / 01—05',
      1: {
        cvManager: {
          title: 'CV Manager',
          label: 'Full Stack + IA',
          description:
            'Aplicaci\u00f3n full-stack para gesti\u00f3n inteligente de CVs. Sub\u00ed m\u00faltiples PDFs mediante drag & drop, y la IA extrae autom\u00e1ticamente datos personales, skills, experiencia y educaci\u00f3n. Incluye dashboard con b\u00fasqueda y filtros, exportaci\u00f3n a CSV/PDF, autenticaci\u00f3n por roles (user/admin/superadmin), panel de administraci\u00f3n y gesti\u00f3n de suscripciones.',
          image: 'miniaturaCvManager.png',
          techTitle: 'Tecnolog\u00edas',
          tech: ['React', 'TailwindCSS', 'Express', 'MongoDB', 'OpenAI', 'JWT', 'Multer', 'Zustand'],
          featuresTitle: 'Funcionalidades',
          demo: 'https://cv-manager-blush.vercel.app/login',
          github: 'https://github.com/ClaudioBarlassina/cv-manager',
          features: [
            'Subida m\u00faltiple de PDFs con drag & drop',
            'Extracci\u00f3n de datos con IA',
            'Dashboard con b\u00fasqueda y filtros',
            'Exportaci\u00f3n a CSV y PDF',
            'Autenticaci\u00f3n por roles (user/admin/superadmin)',
            'Panel de administraci\u00f3n de usuarios',
            'Sistema de suscripciones',
            'Arquitectura frontend/backend desacoplada',
          ],
        },
      },
      2: {
        ecommerce: {
          title: 'Star-Accesorios | eCommerce',
          description:
            'Plataforma eCommerce completa con arquitectura desacoplada frontend/backend y base de datos propia. El frontend en React incluye carrito persistente (Zustand), carrusel de im\u00e1genes (Swiper), autenticaci\u00f3n Firebase y panel de administraci\u00f3n. El backend con Express y MongoDB (Atlas) gestiona productos y pedidos, con subida de im\u00e1genes a Cloudinary y notificaciones por email mediante Nodemailer.',
          image: 'miniaturaStar.png',
          techTitle: 'Tecnolog\u00edas',
          label: 'Proyecto de cliente',
          tech: ['React', 'Vite', 'Zustand', 'Firebase', 'Swiper', 'Node.js', 'Express', 'MongoDB', 'Cloudinary', 'Nodemailer'],
          featuresTitle: 'Funcionalidades',
          demo: 'https://star-accesorios.vercel.app/',
          github: 'https://github.com/ClaudioBarlassina/Star-Accesorios',
          features: [
            'Arquitectura frontend/backend desacoplada',
            'Carrito de compras persistente con Zustand',
            'Carrusel de im\u00e1genes con Swiper',
            'Autenticaci\u00f3n Firebase para panel admin',
            'API REST con Express y MongoDB',
            'Filtros por categor\u00eda, subcategor\u00eda, marca y precio',
            'B\u00fasqueda de productos por nombre',
            'Paginaci\u00f3n',
            'Subida y gesti\u00f3n de im\u00e1genes en Cloudinary',
            'Gesti\u00f3n de pedidos con notificaciones email (Nodemailer)',
            'Dise\u00f1o responsive mobile-first',
          ],
        },
      },
      3: {
        postresAntojitos: {
          title: 'Postres Antojitos',
          label: 'eCommerce · PWA',
          description:
            'Tienda mobile-first de postres caseros con catálogo, búsqueda y filtros, favoritos, carrito con control de stock y pedidos por WhatsApp. Incluye administración privada del catálogo, gestión de imágenes y una PWA instalable.',
          image: 'postres-antojitos-icon.svg',
          imageFit: 'contain',
          techTitle: 'Tecnolog\u00edas',
          tech: ['JavaScript', 'Node.js', 'Express', 'MongoDB', 'Firebase', 'Cloudinary', 'PWA'],
          featuresTitle: 'Funcionalidades',
          demo: 'https://postres-antojitos.vercel.app/',
          github: 'https://github.com/ClaudioBarlassina/PostresAntojitos',
          features: [
            'Catálogo con búsqueda y filtros',
            'Favoritos y carrito con control de stock',
            'Pedidos por WhatsApp',
            'Panel privado para administrar el catálogo',
            'Gestión de imágenes con Cloudinary',
            'Progressive Web App instalable',
          ],
        },
      },
      4: {
        finanzx: {
          title: 'FinanzX',
          label: 'Finanzas · PWA',
          description:
            'PWA para organizar las finanzas del hogar: registra ingresos, gastos y compromisos mensuales. Permite compartir hogares, gestionar pagos recurrentes o en cuotas, sincronizar datos y usar la aplicación sin conexión.',
          image: 'finanzx-icon.svg',
          imageFit: 'contain',
          techTitle: 'Tecnolog\u00edas',
          tech: ['JavaScript', 'Node.js', 'MongoDB', 'PWA', 'Service Worker'],
          featuresTitle: 'Funcionalidades',
          demo: 'https://finanzx.vercel.app/',
          github: 'https://github.com/ClaudioBarlassina/finanzx',
          features: [
            'Hogares compartidos mediante códigos de invitación',
            'Ingresos y gastos organizados por categoría',
            'Compromisos únicos, en cuotas o recurrentes',
            'Seguimiento mensual de pagos',
            'Importación y sincronización de datos locales',
            'PWA instalable con soporte sin conexión',
          ],
        },
      },
      5: {
        liveTv: {
          title: 'LiveTV \u2013 Mundial 2026',
          label: 'Proyecto Personal',
          description:
            'App de streaming en vivo multiplataforma para el Mundial 2026, compatible con Android TV, Apple TV y Web. Reproductores m\u00faltiples (FULL, SPLIT, 1+2 y pantalla completa), streaming HLS con proxy integrado anti-CORS, datos oficiales del Mundial 2026 en tiempo real (partidos, tablas, estad\u00edsticas), calendario con filtros por grupo/equipo/estado, tabla de posiciones, brackets de eliminatorias, sistema de suscripci\u00f3n por c\u00f3digo de activaci\u00f3n con panel admin completo (gesti\u00f3n de c\u00f3digos, canales y configuraci\u00f3n), dise\u00f1o responsive, modo oscuro, navegaci\u00f3n por teclado/control remoto TV y actualizaci\u00f3n autom\u00e1tica cada 30 segundos.',
          image: '01-main.png',
          techTitle: 'Tecnolog\u00edas',
          tech: ['Expo', 'React Native', 'Node.js', 'MongoDB', 'HLS.js', 'Vercel', 'Render'],
          featuresTitle: 'Funcionalidades',
          demo: 'https://like-tv.vercel.app/',
          github: 'https://github.com/ClaudioBarlassina/LiveTV',
          features: [
            'Multiplataforma: Android TV, Apple TV y Web',
            'Reproductores m\u00faltiples: FULL, SPLIT, 1+2 y pantalla completa',
            'Streaming HLS con proxy anti-CORS',
            'Datos oficiales del Mundial 2026 en tiempo real (partidos, tablas, estad\u00edsticas)',
            'Calendario con filtros por grupo/equipo/estado',
            'Tabla de posiciones y brackets de eliminatorias',
            'Sistema de suscripci\u00f3n por c\u00f3digo de activaci\u00f3n',
            'Panel admin completo (c\u00f3digos, canales, configuraci\u00f3n)',
            'Dise\u00f1o responsive y modo oscuro',
            'Navegaci\u00f3n por teclado y control remoto TV',
            'Actualizaci\u00f3n autom\u00e1tica cada 30 segundos',
          ],
        },
      },
    },
    contact: {
      title: 'Contacto',
      description:
        'Desarrollador web orientado a resultados que crea y gestiona sitios y aplicaciones web que contribuyen al \u00e9xito del producto. Pod\u00e9s contactarme por oportunidades o colaboraciones.',
      location: 'Pod\u00e9s Encontrarme en:',
      email: 'Email',
      cta: 'Enviar mensaje',
    },
  },
}

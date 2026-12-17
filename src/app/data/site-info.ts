export interface Service {
  title: string;
  description: string;
  whatsappMessage: string;
  image?: string;
  imagePosition?: string;
  imageAlt?: string;
}

export interface MediaItem {
  type: 'image' | 'video';
  src: string;
  title: string;
  alt: string;
  poster?: string;
}

export const SITE_INFO = {
  name: 'Johana Meneses',
  role: 'Estética dental',
  tagline: 'El arte de lo natural.',
  contact: {
    whatsapp: '573017998443',
    whatsappMessage: 'Hola Johana, quisiera más información sobre tus servicios.',
    phoneLabel: '+57 301 799 8443',
    email: 'tdjohanameneses@gmail.com',
    instagram: 'https://www.instagram.com/johanameneses_td',
    address: 'Cali, Colombia',
    schedule: 'Lunes a viernes, 8:00 a. m. – 5:00 p. m.',
  },
  services: [
    {
      title: 'Servicio de escaneo',
      image: 'images/gallery/escaneo.webp',
      imagePosition: 'center 55%',
      imageAlt: 'Johana revisando un escaneo dental en el computador',
      whatsappMessage: 'Hola, estoy interesado en el servicio de escaneo.',
      description:
        'Digitalización precisa de modelos e impresiones para un flujo de trabajo digital.',
    },
    {
      title: 'Impresión digital 3D',
      image: 'images/gallery/impresion-3d.webp',
      imagePosition: 'center 60%',
      imageAlt: 'Dentadura impresa en 3D sostenida con guantes',
      whatsappMessage: 'Hola, estoy interesado en el servicio de impresión 3D.',
      description: 'Modelos y piezas impresas en 3D con alta precisión y acabado detallado.',
    },
    {
      title: 'Diseño digital',
      image: 'images/gallery/diseno-digital.webp',
      imagePosition: 'center 45%',
      imageAlt: 'Diseño digital de una dentadura en el software',
      whatsappMessage: 'Hola, estoy interesado en el servicio de diseño digital.',
      description: 'Diseño asistido por computador de cada caso, a la medida del paciente.',
    },
    {
      title: 'Provisionales',
      image: 'images/gallery/provisionales.webp',
      imagePosition: 'center 50%',
      imageAlt: 'Corona provisional sostenida con pinzas sobre un modelo',
      whatsappMessage: 'Hola, estoy interesado en el servicio de provisionales.',
      description: 'Impresos, de autocurado y de termocurado, según las necesidades de cada caso.',
    },
    {
      title: 'Prótesis parciales y totales acrílicas',
      image: 'images/gallery/protesis-acrilica.webp',
      imagePosition: 'center 60%',
      imageAlt: 'Prótesis total acrílica superior',
      whatsappMessage: 'Hola, estoy interesado en el servicio de prótesis acrílicas.',
      description: 'Prótesis acrílicas a medida, cómodas, estéticas y de buen ajuste.',
    },
    {
      title: 'Retenedores',
      image: 'images/gallery/retenedor-alambre.webp',
      imageAlt: 'Retenedor de acrílico y alambre sobre modelo de yeso',
      whatsappMessage: 'Hola, estoy interesado en el servicio de retenedores.',
      description: 'Retenedores ajustados para mantener y proteger el resultado del tratamiento.',
    },
    {
      title: 'Encerados convencionales en cera',
      image: 'images/gallery/encerado.webp',
      imagePosition: 'center 55%',
      imageAlt: 'Encerado en cera sobre modelo de yeso',
      whatsappMessage: 'Hola, estoy interesado en el servicio de encerados convencionales en cera.',
      description: 'Encerados en cera elaborados a mano con detalle y precisión.',
    },
  ] satisfies Service[],
  about: {
    eyebrow: 'Presentación',
    title: 'Hola, soy Johana',
    image: 'images/gallery/trabajo-04.webp',
    imageAlt: 'Johana Meneses junto al logo del laboratorio dental',
    paragraphs: [
      'Me apasiona el mundo de la odontología, la estética dental y la tecnología. A través de mi trabajo, busco combinar conocimiento, experiencia y creatividad con herramientas de impresión 3D e innovación digital para lograr resultados precisos, armónicos y naturales.',
      'Disfruto cada proceso, aprender constantemente y poner lo mejor de mí en cada proyecto, porque creo que detrás de cada trabajo hay una sonrisa que merece lo mejor.',
    ],
    signature: 'Johana Meneses',
  },
  gallery: [
    {
      type: 'video',
      src: 'videos/trabajo-04.mp4',
      poster: 'videos/trabajo-04-poster.webp',
      title: 'Caracterización',
      alt: 'Dientes y encía caracterizados sobre un modelo impreso',
    },
    {
      type: 'video',
      src: 'videos/trabajo-01.mp4',
      poster: 'videos/trabajo-01-poster.webp',
      title: 'Diseño digital',
      alt: 'Johana diseñando una prótesis en el computador',
    },
    {
      type: 'video',
      src: 'videos/trabajo-02.mp4',
      poster: 'videos/trabajo-02-poster.webp',
      title: 'Modelado 3D',
      alt: 'Diseño 3D de una dentadura en pantalla',
    },
    {
      type: 'video',
      src: 'videos/trabajo-03.mp4',
      poster: 'videos/trabajo-03-poster.webp',
      title: 'Acabado y ajuste',
      alt: 'Manos con guantes ajustando una prótesis dental',
    },
    {
      type: 'image',
      src: 'images/gallery/provisionales.webp',
      title: 'Provisionales',
      alt: 'Corona provisional sostenida con pinzas sobre un modelo',
    },

    {
      type: 'image',
      src: 'images/gallery/impresion-3d.webp',
      title: 'Impresión 3D',
      alt: 'Dentadura impresa en 3D sostenida con guantes',
    },
  ] as MediaItem[],
};

export const WHATSAPP_URL = (message: string) =>
  `https://wa.me/${SITE_INFO.contact.whatsapp}?text=${encodeURIComponent(message)}`;

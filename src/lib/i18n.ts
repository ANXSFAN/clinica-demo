export type Locale = "es" | "en" | "pt" | "fr" | "de";

export const translations = {
  es: {
    nav: {
      home: "Inicio",
      services: "Servicios",
      appointment: "Pedir Cita",
      team: "Equipo",
      contact: "Contacto",
    },
    hero: {
      title: "Tu sonrisa, nuestra prioridad",
      subtitle:
        "En Clínica Dental Sonríe cuidamos de tu salud bucal con la tecnología más avanzada y un trato cercano y profesional.",
      cta: "Pedir cita",
    },
    services: {
      title: "Nuestros Servicios",
      subtitle: "Ofrecemos una amplia gama de tratamientos dentales para toda la familia",
      cta: "Pedir cita para este servicio",
      items: [
        {
          name: "Ortodoncia",
          description:
            "Corregimos la alineación de tus dientes con brackets tradicionales e invisibles. Tratamientos personalizados para niños y adultos con los mejores resultados.",
        },
        {
          name: "Implantes Dentales",
          description:
            "Recupera tu sonrisa con implantes de última generación. Soluciones permanentes y naturales para reemplazar dientes perdidos con máxima garantía.",
        },
        {
          name: "Blanqueamiento",
          description:
            "Devuelve el brillo a tu sonrisa con nuestro tratamiento de blanqueamiento profesional. Resultados visibles desde la primera sesión, seguro y eficaz.",
        },
        {
          name: "Odontopediatría",
          description:
            "Cuidamos la salud dental de los más pequeños en un ambiente divertido y relajado. Prevención y tratamiento adaptados a cada edad.",
        },
        {
          name: "Revisión General",
          description:
            "Mantén tu salud bucal al día con revisiones periódicas completas. Diagnóstico preventivo con tecnología digital de última generación.",
        },
      ],
    },
    team: {
      title: "Nuestro Equipo",
      subtitle: "Profesionales dedicados a tu sonrisa",
      story: {
        title: "Nuestra Historia",
        text: "Clínica Dental Sonríe es un proyecto familiar que nació hace más de 20 años en el corazón de Barcelona. Fundada por el Dr. Alejandro Martínez, nuestra clínica ha crecido manteniendo siempre los valores de cercanía, profesionalidad y compromiso con la salud bucal de nuestros pacientes. Hoy, la segunda generación continúa el legado con la misma pasión y las tecnologías más avanzadas.",
      },
      members: [
        {
          name: "Dr. Alejandro Martínez",
          role: "Director Médico · Implantología",
          bio: "Con más de 25 años de experiencia, el Dr. Martínez es especialista en implantología oral y fundador de la clínica. Su dedicación y precisión son la base de nuestro equipo.",
        },
        {
          name: "Dra. Lucía Fernández",
          role: "Ortodoncista",
          bio: "Especialista en ortodoncia invisible y convencional. La Dra. Fernández combina técnica y empatía para lograr sonrisas perfectas en pacientes de todas las edades.",
        },
        {
          name: "Dra. Carmen Ruiz",
          role: "Odontopediatra",
          bio: "Apasionada por la salud dental infantil, la Dra. Ruiz crea un ambiente de confianza donde los más pequeños disfrutan de sus visitas al dentista.",
        },
      ],
      clinicTitle: "Nuestras Instalaciones",
    },
    appointment: {
      title: "Pedir Cita",
      subtitle: "Reserva tu cita en unos sencillos pasos",
      steps: {
        service: "Servicio",
        date: "Fecha",
        time: "Hora",
        info: "Datos",
      },
      serviceLabel: "Selecciona un servicio",
      dateLabel: "Selecciona una fecha",
      timeLabel: "Selecciona una hora disponible",
      namePlaceholder: "Nombre completo",
      phonePlaceholder: "Teléfono",
      emailPlaceholder: "Correo electrónico",
      messagePlaceholder: "Describe brevemente tus síntomas o motivo de consulta",
      submit: "Confirmar cita",
      success: "¡Cita reservada! Te confirmaremos por email.",
      fullyBooked: "Completo",
      prev: "Anterior",
      next: "Siguiente",
      weekdays: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
      months: [
        "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
        "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
      ],
    },
    contact: {
      title: "Contacto",
      subtitle: "Estamos aquí para ayudarte",
      form: {
        name: "Nombre",
        email: "Correo electrónico",
        phone: "Teléfono",
        message: "Mensaje",
        submit: "Enviar mensaje",
        success: "¡Mensaje enviado! Te responderemos lo antes posible.",
      },
      info: {
        address: "Dirección",
        addressValue: "Carrer de Balmes, 150, 08008 Barcelona",
        phone: "Teléfono",
        phoneValue: "+34 933 001 234",
        email: "Email",
        emailValue: "info@clinicasonrie.es",
        whatsapp: "WhatsApp",
        whatsappValue: "+34 633 001 234",
        hours: "Horario",
        hoursValue: [
          "Lunes a Viernes: 09:00 – 14:00 / 16:00 – 20:00",
          "Sábado: 09:00 – 14:00",
          "Domingo: Cerrado",
        ],
      },
    },
    footer: {
      description:
        "Tu clínica dental de confianza en Barcelona. Más de 20 años cuidando sonrisas.",
      quickLinks: "Enlaces rápidos",
      schedule: "Horario",
      scheduleItems: [
        "Lun – Vie: 09:00 – 14:00 / 16:00 – 20:00",
        "Sábado: 09:00 – 14:00",
        "Domingo: Cerrado",
      ],
      rights: "Todos los derechos reservados.",
      privacy: "Política de privacidad",
      legal: "Aviso legal",
    },
    reviews: {
      title: "Lo que dicen nuestros pacientes",
      items: [
        {
          name: "María García",
          text: "Llevé a mi hijo por primera vez y la Dra. Ruiz fue increíble. Ahora mi hijo quiere volver al dentista. ¡Nunca pensé que diría eso!",
          rating: 5,
        },
        {
          name: "Carlos López",
          text: "Me hicieron un implante y el resultado es perfecto. El Dr. Martínez me explicó todo el proceso con mucha paciencia. Muy recomendable.",
          rating: 5,
        },
        {
          name: "Ana Rodríguez",
          text: "El blanqueamiento superó mis expectativas. El equipo es muy profesional y el ambiente de la clínica es muy agradable y moderno.",
          rating: 4,
        },
      ],
    },
    bottomCta: {
      title: "¿Necesitas una revisión?",
      subtitle: "Pide tu cita gratis",
      cta: "Reservar ahora",
    },
  },
  en: {
    nav: {
      home: "Home",
      services: "Services",
      appointment: "Book Appointment",
      team: "Team",
      contact: "Contact",
    },
    hero: {
      title: "Your smile, our priority",
      subtitle:
        "At Clínica Dental Sonríe we take care of your oral health with the most advanced technology and a professional, personal approach.",
      cta: "Book appointment",
    },
    services: {
      title: "Our Services",
      subtitle: "We offer a wide range of dental treatments for the whole family",
      cta: "Book appointment for this service",
      items: [
        {
          name: "Orthodontics",
          description:
            "We correct dental alignment with traditional and invisible braces. Personalized treatments for children and adults with the best results.",
        },
        {
          name: "Dental Implants",
          description:
            "Recover your smile with state-of-the-art implants. Permanent and natural solutions to replace missing teeth with maximum guarantee.",
        },
        {
          name: "Teeth Whitening",
          description:
            "Bring back the brightness of your smile with our professional whitening treatment. Visible results from the first session, safe and effective.",
        },
        {
          name: "Pediatric Dentistry",
          description:
            "We take care of children's dental health in a fun and relaxed environment. Prevention and treatment adapted to each age.",
        },
        {
          name: "General Check-up",
          description:
            "Keep your oral health up to date with comprehensive periodic check-ups. Preventive diagnosis with the latest digital technology.",
        },
      ],
    },
    team: {
      title: "Our Team",
      subtitle: "Professionals dedicated to your smile",
      story: {
        title: "Our Story",
        text: "Clínica Dental Sonríe is a family project born over 20 years ago in the heart of Barcelona. Founded by Dr. Alejandro Martínez, our clinic has grown while maintaining values of closeness, professionalism, and commitment to our patients' oral health. Today, the second generation continues the legacy with the same passion and the most advanced technologies.",
      },
      members: [
        {
          name: "Dr. Alejandro Martínez",
          role: "Medical Director · Implantology",
          bio: "With over 25 years of experience, Dr. Martínez is a specialist in oral implantology and founder of the clinic. His dedication and precision are the foundation of our team.",
        },
        {
          name: "Dr. Lucía Fernández",
          role: "Orthodontist",
          bio: "Specialist in invisible and conventional orthodontics. Dr. Fernández combines technique and empathy to achieve perfect smiles for patients of all ages.",
        },
        {
          name: "Dr. Carmen Ruiz",
          role: "Pediatric Dentist",
          bio: "Passionate about children's dental health, Dr. Ruiz creates an environment of trust where the little ones enjoy their dental visits.",
        },
      ],
      clinicTitle: "Our Facilities",
    },
    appointment: {
      title: "Book Appointment",
      subtitle: "Book your appointment in a few simple steps",
      steps: {
        service: "Service",
        date: "Date",
        time: "Time",
        info: "Details",
      },
      serviceLabel: "Select a service",
      dateLabel: "Select a date",
      timeLabel: "Select an available time",
      namePlaceholder: "Full name",
      phonePlaceholder: "Phone",
      emailPlaceholder: "Email",
      messagePlaceholder: "Briefly describe your symptoms or reason for consultation",
      submit: "Confirm appointment",
      success: "Appointment booked! We will confirm by email.",
      fullyBooked: "Fully booked",
      prev: "Previous",
      next: "Next",
      weekdays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      months: [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December",
      ],
    },
    contact: {
      title: "Contact",
      subtitle: "We're here to help",
      form: {
        name: "Name",
        email: "Email",
        phone: "Phone",
        message: "Message",
        submit: "Send message",
        success: "Message sent! We'll get back to you as soon as possible.",
      },
      info: {
        address: "Address",
        addressValue: "Carrer de Balmes, 150, 08008 Barcelona",
        phone: "Phone",
        phoneValue: "+34 933 001 234",
        email: "Email",
        emailValue: "info@clinicasonrie.es",
        whatsapp: "WhatsApp",
        whatsappValue: "+34 633 001 234",
        hours: "Hours",
        hoursValue: [
          "Monday to Friday: 09:00 – 14:00 / 16:00 – 20:00",
          "Saturday: 09:00 – 14:00",
          "Sunday: Closed",
        ],
      },
    },
    footer: {
      description:
        "Your trusted dental clinic in Barcelona. Over 20 years caring for smiles.",
      quickLinks: "Quick Links",
      schedule: "Hours",
      scheduleItems: [
        "Mon – Fri: 09:00 – 14:00 / 16:00 – 20:00",
        "Saturday: 09:00 – 14:00",
        "Sunday: Closed",
      ],
      rights: "All rights reserved.",
      privacy: "Privacy Policy",
      legal: "Legal Notice",
    },
    reviews: {
      title: "What our patients say",
      items: [
        {
          name: "María García",
          text: "I took my son for the first time and Dr. Ruiz was incredible. Now my son wants to go back to the dentist. I never thought I'd say that!",
          rating: 5,
        },
        {
          name: "Carlos López",
          text: "They did an implant and the result is perfect. Dr. Martínez explained the whole process very patiently. Highly recommended.",
          rating: 5,
        },
        {
          name: "Ana Rodríguez",
          text: "The whitening exceeded my expectations. The team is very professional and the clinic atmosphere is very pleasant and modern.",
          rating: 4,
        },
      ],
    },
    bottomCta: {
      title: "Need a check-up?",
      subtitle: "Book your free appointment",
      cta: "Book now",
    },
  },
  pt: {
    nav: {
      home: "Início",
      services: "Serviços",
      appointment: "Marcar Consulta",
      team: "Equipa",
      contact: "Contacto",
    },
    hero: {
      title: "O seu sorriso, a nossa prioridade",
      subtitle:
        "Na Clínica Dental Sonríe cuidamos da sua saúde oral com a tecnologia mais avançada e um atendimento próximo e profissional.",
      cta: "Marcar consulta",
    },
    services: {
      title: "Os Nossos Serviços",
      subtitle: "Oferecemos uma ampla gama de tratamentos dentários para toda a família",
      cta: "Marcar consulta para este serviço",
      items: [
        {
          name: "Ortodontia",
          description:
            "Corrigimos o alinhamento dos seus dentes com aparelhos tradicionais e invisíveis. Tratamentos personalizados para crianças e adultos com os melhores resultados.",
        },
        {
          name: "Implantes Dentários",
          description:
            "Recupere o seu sorriso com implantes de última geração. Soluções permanentes e naturais para substituir dentes perdidos com máxima garantia.",
        },
        {
          name: "Branqueamento",
          description:
            "Devolva o brilho ao seu sorriso com o nosso tratamento de branqueamento profissional. Resultados visíveis desde a primeira sessão, seguro e eficaz.",
        },
        {
          name: "Odontopediatria",
          description:
            "Cuidamos da saúde dentária dos mais pequenos num ambiente divertido e relaxado. Prevenção e tratamento adaptados a cada idade.",
        },
        {
          name: "Revisão Geral",
          description:
            "Mantenha a sua saúde oral em dia com revisões periódicas completas. Diagnóstico preventivo com tecnologia digital de última geração.",
        },
      ],
    },
    team: {
      title: "A Nossa Equipa",
      subtitle: "Profissionais dedicados ao seu sorriso",
      story: {
        title: "A Nossa História",
        text: "A Clínica Dental Sonríe é um projeto familiar que nasceu há mais de 20 anos no coração de Barcelona. Fundada pelo Dr. Alejandro Martínez, a nossa clínica cresceu mantendo sempre os valores de proximidade, profissionalismo e compromisso com a saúde oral dos nossos pacientes. Hoje, a segunda geração continua o legado com a mesma paixão e as tecnologias mais avançadas.",
      },
      members: [
        {
          name: "Dr. Alejandro Martínez",
          role: "Diretor Médico · Implantologia",
          bio: "Com mais de 25 anos de experiência, o Dr. Martínez é especialista em implantologia oral e fundador da clínica. A sua dedicação e precisão são a base da nossa equipa.",
        },
        {
          name: "Dra. Lucía Fernández",
          role: "Ortodontista",
          bio: "Especialista em ortodontia invisível e convencional. A Dra. Fernández combina técnica e empatia para alcançar sorrisos perfeitos em pacientes de todas as idades.",
        },
        {
          name: "Dra. Carmen Ruiz",
          role: "Odontopediatra",
          bio: "Apaixonada pela saúde dentária infantil, a Dra. Ruiz cria um ambiente de confiança onde os mais pequenos desfrutam das suas visitas ao dentista.",
        },
      ],
      clinicTitle: "As Nossas Instalações",
    },
    appointment: {
      title: "Marcar Consulta",
      subtitle: "Reserve a sua consulta em poucos passos simples",
      steps: {
        service: "Serviço",
        date: "Data",
        time: "Hora",
        info: "Dados",
      },
      serviceLabel: "Selecione um serviço",
      dateLabel: "Selecione uma data",
      timeLabel: "Selecione um horário disponível",
      namePlaceholder: "Nome completo",
      phonePlaceholder: "Telefone",
      emailPlaceholder: "Email",
      messagePlaceholder: "Descreva brevemente os seus sintomas ou motivo da consulta",
      submit: "Confirmar consulta",
      success: "Consulta reservada! Confirmaremos por email.",
      fullyBooked: "Esgotado",
      prev: "Anterior",
      next: "Seguinte",
      weekdays: ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"],
      months: [
        "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
        "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro",
      ],
    },
    contact: {
      title: "Contacto",
      subtitle: "Estamos aqui para ajudá-lo",
      form: {
        name: "Nome",
        email: "Email",
        phone: "Telefone",
        message: "Mensagem",
        submit: "Enviar mensagem",
        success: "Mensagem enviada! Responderemos o mais breve possível.",
      },
      info: {
        address: "Morada",
        addressValue: "Carrer de Balmes, 150, 08008 Barcelona",
        phone: "Telefone",
        phoneValue: "+34 933 001 234",
        email: "Email",
        emailValue: "info@clinicasonrie.es",
        whatsapp: "WhatsApp",
        whatsappValue: "+34 633 001 234",
        hours: "Horário",
        hoursValue: [
          "Segunda a Sexta: 09:00 – 14:00 / 16:00 – 20:00",
          "Sábado: 09:00 – 14:00",
          "Domingo: Encerrado",
        ],
      },
    },
    footer: {
      description:
        "A sua clínica dentária de confiança em Barcelona. Mais de 20 anos a cuidar de sorrisos.",
      quickLinks: "Links rápidos",
      schedule: "Horário",
      scheduleItems: [
        "Seg – Sex: 09:00 – 14:00 / 16:00 – 20:00",
        "Sábado: 09:00 – 14:00",
        "Domingo: Encerrado",
      ],
      rights: "Todos os direitos reservados.",
      privacy: "Política de privacidade",
      legal: "Aviso legal",
    },
    reviews: {
      title: "O que dizem os nossos pacientes",
      items: [
        {
          name: "María García",
          text: "Levei o meu filho pela primeira vez e a Dra. Ruiz foi incrível. Agora o meu filho quer voltar ao dentista. Nunca pensei que diria isso!",
          rating: 5,
        },
        {
          name: "Carlos López",
          text: "Fizeram-me um implante e o resultado é perfeito. O Dr. Martínez explicou-me todo o processo com muita paciência. Muito recomendável.",
          rating: 5,
        },
        {
          name: "Ana Rodríguez",
          text: "O branqueamento superou as minhas expectativas. A equipa é muito profissional e o ambiente da clínica é muito agradável e moderno.",
          rating: 4,
        },
      ],
    },
    bottomCta: {
      title: "Precisa de uma revisão?",
      subtitle: "Marque a sua consulta gratuita",
      cta: "Reservar agora",
    },
  },
  fr: {
    nav: {
      home: "Accueil",
      services: "Services",
      appointment: "Prendre RDV",
      team: "Équipe",
      contact: "Contact",
    },
    hero: {
      title: "Votre sourire, notre priorité",
      subtitle:
        "À la Clínica Dental Sonríe, nous prenons soin de votre santé bucco-dentaire avec la technologie la plus avancée et un accompagnement professionnel et chaleureux.",
      cta: "Prendre rendez-vous",
    },
    services: {
      title: "Nos Services",
      subtitle: "Nous offrons une large gamme de traitements dentaires pour toute la famille",
      cta: "Prendre rendez-vous pour ce service",
      items: [
        {
          name: "Orthodontie",
          description:
            "Nous corrigeons l'alignement de vos dents avec des appareils traditionnels et invisibles. Des traitements personnalisés pour enfants et adultes avec les meilleurs résultats.",
        },
        {
          name: "Implants Dentaires",
          description:
            "Retrouvez votre sourire avec des implants de dernière génération. Des solutions permanentes et naturelles pour remplacer les dents manquantes avec une garantie maximale.",
        },
        {
          name: "Blanchiment",
          description:
            "Redonnez de l'éclat à votre sourire avec notre traitement de blanchiment professionnel. Des résultats visibles dès la première séance, sûr et efficace.",
        },
        {
          name: "Odontopédiatrie",
          description:
            "Nous prenons soin de la santé dentaire des plus petits dans un environnement amusant et détendu. Prévention et traitement adaptés à chaque âge.",
        },
        {
          name: "Bilan Général",
          description:
            "Maintenez votre santé bucco-dentaire à jour avec des bilans périodiques complets. Diagnostic préventif avec la technologie numérique de dernière génération.",
        },
      ],
    },
    team: {
      title: "Notre Équipe",
      subtitle: "Des professionnels dédiés à votre sourire",
      story: {
        title: "Notre Histoire",
        text: "La Clínica Dental Sonríe est un projet familial né il y a plus de 20 ans au cœur de Barcelone. Fondée par le Dr Alejandro Martínez, notre clinique a grandi en maintenant toujours les valeurs de proximité, de professionnalisme et d'engagement envers la santé bucco-dentaire de nos patients. Aujourd'hui, la deuxième génération poursuit l'héritage avec la même passion et les technologies les plus avancées.",
      },
      members: [
        {
          name: "Dr. Alejandro Martínez",
          role: "Directeur Médical · Implantologie",
          bio: "Avec plus de 25 ans d'expérience, le Dr Martínez est spécialiste en implantologie orale et fondateur de la clinique. Son dévouement et sa précision sont la base de notre équipe.",
        },
        {
          name: "Dra. Lucía Fernández",
          role: "Orthodontiste",
          bio: "Spécialiste en orthodontie invisible et conventionnelle. La Dra. Fernández allie technique et empathie pour obtenir des sourires parfaits chez des patients de tous âges.",
        },
        {
          name: "Dra. Carmen Ruiz",
          role: "Odontopédiatre",
          bio: "Passionnée par la santé dentaire des enfants, la Dra. Ruiz crée un environnement de confiance où les plus petits apprécient leurs visites chez le dentiste.",
        },
      ],
      clinicTitle: "Nos Installations",
    },
    appointment: {
      title: "Prendre Rendez-vous",
      subtitle: "Réservez votre rendez-vous en quelques étapes simples",
      steps: {
        service: "Service",
        date: "Date",
        time: "Heure",
        info: "Infos",
      },
      serviceLabel: "Sélectionnez un service",
      dateLabel: "Sélectionnez une date",
      timeLabel: "Sélectionnez un créneau disponible",
      namePlaceholder: "Nom complet",
      phonePlaceholder: "Téléphone",
      emailPlaceholder: "Email",
      messagePlaceholder: "Décrivez brièvement vos symptômes ou le motif de consultation",
      submit: "Confirmer le rendez-vous",
      success: "Rendez-vous réservé ! Nous vous confirmerons par email.",
      fullyBooked: "Complet",
      prev: "Précédent",
      next: "Suivant",
      weekdays: ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"],
      months: [
        "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
        "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre",
      ],
    },
    contact: {
      title: "Contact",
      subtitle: "Nous sommes là pour vous aider",
      form: {
        name: "Nom",
        email: "Email",
        phone: "Téléphone",
        message: "Message",
        submit: "Envoyer le message",
        success: "Message envoyé ! Nous vous répondrons dans les plus brefs délais.",
      },
      info: {
        address: "Adresse",
        addressValue: "Carrer de Balmes, 150, 08008 Barcelone",
        phone: "Téléphone",
        phoneValue: "+34 933 001 234",
        email: "Email",
        emailValue: "info@clinicasonrie.es",
        whatsapp: "WhatsApp",
        whatsappValue: "+34 633 001 234",
        hours: "Horaires",
        hoursValue: [
          "Lundi au Vendredi : 09:00 – 14:00 / 16:00 – 20:00",
          "Samedi : 09:00 – 14:00",
          "Dimanche : Fermé",
        ],
      },
    },
    footer: {
      description:
        "Votre clinique dentaire de confiance à Barcelone. Plus de 20 ans à prendre soin des sourires.",
      quickLinks: "Liens rapides",
      schedule: "Horaires",
      scheduleItems: [
        "Lun – Ven : 09:00 – 14:00 / 16:00 – 20:00",
        "Samedi : 09:00 – 14:00",
        "Dimanche : Fermé",
      ],
      rights: "Tous droits réservés.",
      privacy: "Politique de confidentialité",
      legal: "Mentions légales",
    },
    reviews: {
      title: "Ce que disent nos patients",
      items: [
        {
          name: "María García",
          text: "J'ai emmené mon fils pour la première fois et la Dra. Ruiz a été incroyable. Maintenant mon fils veut retourner chez le dentiste. Je n'aurais jamais pensé dire ça !",
          rating: 5,
        },
        {
          name: "Carlos López",
          text: "Ils m'ont posé un implant et le résultat est parfait. Le Dr Martínez m'a expliqué tout le processus avec beaucoup de patience. Très recommandable.",
          rating: 5,
        },
        {
          name: "Ana Rodríguez",
          text: "Le blanchiment a dépassé mes attentes. L'équipe est très professionnelle et l'ambiance de la clinique est très agréable et moderne.",
          rating: 4,
        },
      ],
    },
    bottomCta: {
      title: "Besoin d'un bilan ?",
      subtitle: "Prenez votre rendez-vous gratuit",
      cta: "Réserver maintenant",
    },
  },
  de: {
    nav: {
      home: "Startseite",
      services: "Leistungen",
      appointment: "Termin buchen",
      team: "Team",
      contact: "Kontakt",
    },
    hero: {
      title: "Ihr Lächeln, unsere Priorität",
      subtitle:
        "In der Clínica Dental Sonríe kümmern wir uns mit modernster Technologie und persönlicher, professioneller Betreuung um Ihre Mundgesundheit.",
      cta: "Termin vereinbaren",
    },
    services: {
      title: "Unsere Leistungen",
      subtitle: "Wir bieten eine breite Palette an Zahnbehandlungen für die ganze Familie",
      cta: "Termin für diese Behandlung buchen",
      items: [
        {
          name: "Kieferorthopädie",
          description:
            "Wir korrigieren die Zahnstellung mit traditionellen und unsichtbaren Zahnspangen. Individuelle Behandlungen für Kinder und Erwachsene mit besten Ergebnissen.",
        },
        {
          name: "Zahnimplantate",
          description:
            "Gewinnen Sie Ihr Lächeln mit Implantaten der neuesten Generation zurück. Dauerhafte und natürliche Lösungen zum Ersatz fehlender Zähne mit maximaler Garantie.",
        },
        {
          name: "Zahnaufhellung",
          description:
            "Bringen Sie den Glanz Ihres Lächelns mit unserer professionellen Aufhellung zurück. Sichtbare Ergebnisse ab der ersten Sitzung, sicher und effektiv.",
        },
        {
          name: "Kinderzahnheilkunde",
          description:
            "Wir kümmern uns um die Zahngesundheit der Kleinsten in einer lustigen und entspannten Umgebung. Prävention und Behandlung, angepasst an jedes Alter.",
        },
        {
          name: "Allgemeine Untersuchung",
          description:
            "Halten Sie Ihre Mundgesundheit mit umfassenden regelmäßigen Kontrollen auf dem neuesten Stand. Präventive Diagnose mit digitaler Technologie der neuesten Generation.",
        },
      ],
    },
    team: {
      title: "Unser Team",
      subtitle: "Fachleute, die sich Ihrem Lächeln widmen",
      story: {
        title: "Unsere Geschichte",
        text: "Die Clínica Dental Sonríe ist ein Familienprojekt, das vor über 20 Jahren im Herzen von Barcelona geboren wurde. Gegründet von Dr. Alejandro Martínez, ist unsere Klinik gewachsen und hat dabei stets die Werte von Nähe, Professionalität und Engagement für die Mundgesundheit unserer Patienten bewahrt. Heute führt die zweite Generation das Erbe mit der gleichen Leidenschaft und den fortschrittlichsten Technologien fort.",
      },
      members: [
        {
          name: "Dr. Alejandro Martínez",
          role: "Ärztlicher Direktor · Implantologie",
          bio: "Mit über 25 Jahren Erfahrung ist Dr. Martínez Spezialist für orale Implantologie und Gründer der Klinik. Sein Engagement und seine Präzision sind das Fundament unseres Teams.",
        },
        {
          name: "Dra. Lucía Fernández",
          role: "Kieferorthopädin",
          bio: "Spezialistin für unsichtbare und konventionelle Kieferorthopädie. Dra. Fernández verbindet Technik und Einfühlungsvermögen für perfekte Lächeln bei Patienten jeden Alters.",
        },
        {
          name: "Dra. Carmen Ruiz",
          role: "Kinderzahnärztin",
          bio: "Begeistert von der Zahngesundheit von Kindern schafft Dra. Ruiz eine Vertrauensumgebung, in der die Kleinsten ihre Zahnarztbesuche genießen.",
        },
      ],
      clinicTitle: "Unsere Einrichtungen",
    },
    appointment: {
      title: "Termin Buchen",
      subtitle: "Buchen Sie Ihren Termin in wenigen einfachen Schritten",
      steps: {
        service: "Leistung",
        date: "Datum",
        time: "Uhrzeit",
        info: "Daten",
      },
      serviceLabel: "Wählen Sie eine Leistung",
      dateLabel: "Wählen Sie ein Datum",
      timeLabel: "Wählen Sie eine verfügbare Uhrzeit",
      namePlaceholder: "Vollständiger Name",
      phonePlaceholder: "Telefon",
      emailPlaceholder: "E-Mail",
      messagePlaceholder: "Beschreiben Sie kurz Ihre Symptome oder den Grund der Konsultation",
      submit: "Termin bestätigen",
      success: "Termin gebucht! Wir bestätigen per E-Mail.",
      fullyBooked: "Ausgebucht",
      prev: "Zurück",
      next: "Weiter",
      weekdays: ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"],
      months: [
        "Januar", "Februar", "März", "April", "Mai", "Juni",
        "Juli", "August", "September", "Oktober", "November", "Dezember",
      ],
    },
    contact: {
      title: "Kontakt",
      subtitle: "Wir sind für Sie da",
      form: {
        name: "Name",
        email: "E-Mail",
        phone: "Telefon",
        message: "Nachricht",
        submit: "Nachricht senden",
        success: "Nachricht gesendet! Wir antworten so schnell wie möglich.",
      },
      info: {
        address: "Adresse",
        addressValue: "Carrer de Balmes, 150, 08008 Barcelona",
        phone: "Telefon",
        phoneValue: "+34 933 001 234",
        email: "E-Mail",
        emailValue: "info@clinicasonrie.es",
        whatsapp: "WhatsApp",
        whatsappValue: "+34 633 001 234",
        hours: "Öffnungszeiten",
        hoursValue: [
          "Montag bis Freitag: 09:00 – 14:00 / 16:00 – 20:00",
          "Samstag: 09:00 – 14:00",
          "Sonntag: Geschlossen",
        ],
      },
    },
    footer: {
      description:
        "Ihre vertrauenswürdige Zahnklinik in Barcelona. Seit über 20 Jahren pflegen wir Ihr Lächeln.",
      quickLinks: "Schnelllinks",
      schedule: "Öffnungszeiten",
      scheduleItems: [
        "Mo – Fr: 09:00 – 14:00 / 16:00 – 20:00",
        "Samstag: 09:00 – 14:00",
        "Sonntag: Geschlossen",
      ],
      rights: "Alle Rechte vorbehalten.",
      privacy: "Datenschutz",
      legal: "Impressum",
    },
    reviews: {
      title: "Was unsere Patienten sagen",
      items: [
        {
          name: "María García",
          text: "Ich habe meinen Sohn zum ersten Mal mitgenommen und Dra. Ruiz war unglaublich. Jetzt möchte mein Sohn wieder zum Zahnarzt. Hätte ich nie gedacht!",
          rating: 5,
        },
        {
          name: "Carlos López",
          text: "Sie haben mir ein Implantat gesetzt und das Ergebnis ist perfekt. Dr. Martínez hat mir den gesamten Prozess sehr geduldig erklärt. Sehr empfehlenswert.",
          rating: 5,
        },
        {
          name: "Ana Rodríguez",
          text: "Die Aufhellung hat meine Erwartungen übertroffen. Das Team ist sehr professionell und die Atmosphäre der Klinik ist sehr angenehm und modern.",
          rating: 4,
        },
      ],
    },
    bottomCta: {
      title: "Brauchen Sie eine Untersuchung?",
      subtitle: "Buchen Sie Ihren kostenlosen Termin",
      cta: "Jetzt buchen",
    },
  },
};

interface ServiceItem {
  name: string;
  description: string;
}

interface ReviewItem {
  name: string;
  text: string;
  rating: number;
}

interface TeamMember {
  name: string;
  role: string;
  bio: string;
}

export interface Translations {
  nav: { home: string; services: string; appointment: string; team: string; contact: string };
  hero: { title: string; subtitle: string; cta: string };
  services: { title: string; subtitle: string; cta: string; items: ServiceItem[] };
  team: {
    title: string; subtitle: string;
    story: { title: string; text: string };
    members: TeamMember[];
    clinicTitle: string;
  };
  appointment: {
    title: string; subtitle: string;
    steps: { service: string; date: string; time: string; info: string };
    serviceLabel: string; dateLabel: string; timeLabel: string;
    namePlaceholder: string; phonePlaceholder: string; emailPlaceholder: string; messagePlaceholder: string;
    submit: string; success: string; fullyBooked: string; prev: string; next: string;
    weekdays: string[]; months: string[];
  };
  contact: {
    title: string; subtitle: string;
    form: { name: string; email: string; phone: string; message: string; submit: string; success: string };
    info: {
      address: string; addressValue: string;
      phone: string; phoneValue: string;
      email: string; emailValue: string;
      whatsapp: string; whatsappValue: string;
      hours: string; hoursValue: string[];
    };
  };
  footer: {
    description: string; quickLinks: string; schedule: string;
    scheduleItems: string[]; rights: string; privacy: string; legal: string;
  };
  reviews: { title: string; items: ReviewItem[] };
  bottomCta: { title: string; subtitle: string; cta: string };
}

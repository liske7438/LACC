// Configuración de Tailwind para colores rojos
tailwind.config = {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
          800: '#991b1b',
          900: '#7f1d1d'
        }
      }
    }
  }
}

// Objeto con todas las traducciones
const translations = {
  es: {
    title: "LACC",
    menu_benefits: "Beneficios",
    menu_features: "Características",
    menu_contact: "Contacto",
    menu_how: "Cómo Funciona",
    menu_compare: "Comparativa",
    hero_title: "Gestión Inteligente de Residuos Biológicos",
    hero_subtitle: "Tecnología avanzada para reducir infecciones hospitalarias",
    hero_description: "LACC es un bote de basura inteligente que optimiza el manejo de desechos biológicos en zonas quirúrgicas, minimizando el contacto humano y mejorando los estándares de higiene.",
    cta_button: "¡Solicitar Información!",
    title_we_are: "¿Quiénes Somos?",
    who_we_are: "Somos un grupo de estudiantes del Instituto Tecnológico Superior de Zacapoaxtla apasionados por la tecnología y la salud. Nuestro proyecto LACC nace como parte de nuestro trabajo académico con el objetivo de revolucionar la gestión de residuos biológicos en hospitales.",
    Our_Vision: "Nuestra Visión",
    description_Vision: "Impulsar la innovación en botes de basura automatizados para hospitales, mejorando la gestión de residuos quirúrgicos con soluciones seguras y eficientes que reduzcan riesgos de infecciones y eleven los estándares de higiene en entornos médicos críticos.",
    mission: "Misión",
    Mission_Description: "Ser la mejor opción en botes de basura inteligentes para entornos hospitalarios, optimizando la gestión de residuos quirúrgicos mediante soluciones tecnológicas que reduzcan riesgos de infecciones y contribuyan a mantener un ambiente más seguro y saludable para pacientes y personal médico.",
    values: "Valores",
    // Valores nuevos (ES)
    values_title: "Valores del proyecto",
    value_responsabilidad: "Responsabilidad ambiental.",
    value_seguridad: "Seguridad sanitaria.",
    value_innovacion: "Innovación tecnológica.",
    value_eficiencia: "Eficiencia operativa.",
    value_compromiso: "Compromiso social.",
    values_description1: "Trabajo en equipo: Creemos en la colaboración y el esfuerzo conjunto para alcanzar metas ambiciosas.",
    values_description2: "Innovación: Nos apasiona crear soluciones tecnológicas creativas que resuelvan problemas reales.",
    values_description3: "Compromiso social: Queremos que nuestro trabajo tenga un impacto positivo en la sociedad y el medio ambiente.", 
    Our_Team: "Nuestro Equipo",
    team_description: "Somos un equipo multidisciplinario de estudiantes de ingeniería y tecnología, entusiastas y dedicados, que trabajamos juntos para hacer realidad el proyecto LACC.",
    Satisfied_customers: "Estudiantes involucrados",
    Innovation_Awards: "Prototipos desarrollados",
    Prototypes_developed: "Premios de innovación",
    benefits_title: "Beneficios Clave",
    benefit_hygiene: "Mayor Higiene",
    benefit_hygiene_desc: "Minimiza el contacto humano con residuos biológicos, reduciendo riesgos de contaminación.",
    benefit_economic: "Eficiencia Operativa",
    benefit_economic_desc: "Optimiza el tiempo del personal médico y reduce costos asociados a infecciones hospitalarias.",
    benefit_install: "Fácil Implementación",
    benefit_install_desc: "Sistema plug & play que se integra fácilmente en cualquier zona quirúrgica.",
    benefit_durable: "Durabilidad",
    benefit_durable_desc: "Diseñado para resistir el uso intensivo en entornos hospitalarios con materiales de alta calidad.",
    features_title: "Tecnología Avanzada",
    features_subtitle: "Innovación al servicio de la salud",
    feature1_title: "Sensores Ultrasónicos",
    feature1_desc: "Detección precisa de proximidad para apertura automática sin contacto.",
    feature2_title: "Control Arduino",
    feature2_desc: "Plataforma de control centralizada para una operación precisa y confiable del sistema automatizado.",
    feature3_title: "Diseño Hospitalario",
    feature3_desc: "Específicamente diseñado para zonas quirúrgicas con materiales fáciles de limpiar y desinfectar.",
    feature4_title: "Sistema Autónomo",
    feature4_desc: "Funciona con batería recargable, ideal para áreas sin acceso constante a energía eléctrica.",
    how_title: "Cómo Funciona LACC",
    how_step1: "Detección",
    how_step1_desc: "Sensores ultrasónicos detectan la proximidad del usuario",
    how_step2: "Apertura Automática",
    how_step2_desc: "Servomotores activan la tapa sin necesidad de contacto físico",
    how_step3: "Cierre Automático",
    how_step3_desc: "La tapa se cierra automáticamente después de un tiempo predeterminado",
    how_step4: "Monitoreo",
    how_step4_desc: "El sistema controla el nivel de llenado del contenedor",
    compare_title: "LACC vs. Botes Tradicionales",
    compare_laacc: "LACC",
    compare_traditional: "Tradicional",
    compare_cost: "Riesgo de infección",
    compare_cost_laacc: "Bajo",
    compare_cost_trad: "Alto", 
    compare_lifespan: "Contacto con residuos",
    compare_lifespan_laacc: "Mínimo",
    compare_lifespan_trad: "Frecuente",
    compare_energy: "Eficiencia",
    compare_energy_laacc: "Alta",
    compare_energy_trad: "Media",
    contact_title: "¿Interesado en LACC?",
    contact_subtitle: "Mejora la gestión de residuos en tu hospital",
    contact_name: "Nombre",
    contact_email: "Email",
    contact_phone: "Teléfono",
    contact_message: "Mensaje",
    contact_button: "Solicitar información",
    footer_about: "Sobre LACC",
    footer_about_text: "Proyecto estudiantil del Instituto Tecnológico Superior de Zacapoaxxtla.",
    footer_links: "Enlaces rápidos",
    footer_contact: "Contacto",
    footer_address: "Instituto Tecnológico Superior de Zacapoaxxtla",
    footer_email: "info@laacc.mx",
    footer_phone: "+52 233 122 0436",
    footer_text: "© 2025 LACC. Todos los derechos reservados.",
    footer_social: "Síguenos"
  },
  en: {
    title: "LAACC",
    menu_benefits: "Benefits",
    menu_features: "Features",
    menu_contact: "Contact",
    menu_how: "How It Works",
    menu_compare: "Comparison",
    hero_title: "Intelligent Biological Waste Management",
    hero_subtitle: "Advanced technology to reduce hospital infections",
    hero_description: "LACC is a smart waste bin that optimizes the handling of biological waste in surgical areas, minimizing human contact and improving hygiene standards.",
    cta_button: "Request Information!",
    title_we_are: "Who We Are",
    who_we_are: "We are a group of students from the Instituto Tecnológico Superior de Zacapoaxxtla passionate about technology and health. Our LACC project was born as part of our academic work with the goal of revolutionizing biological waste management in hospitals.",
    Our_Vision: "Our Vision",
    description_Vision: "We dream of becoming references in the development of affordable technological solutions for the health sector, contributing to reducing hospital infections and improving people's quality of life.",
    mission: "Mission",
    Mission_Description: "Design and develop a prototype of an intelligent, accessible and efficient waste bin that improves the management of biological waste in surgical areas, minimizing human contact and contamination risks.",
    values: "Values",
    // Valores nuevos (EN)
    values_title: "Project Values",
    value_responsabilidad: "Environmental responsibility.",
    value_seguridad: "Health safety.",
    value_innovacion: "Technological innovation.",
    value_eficiencia: "Operational efficiency.",
    value_compromiso: "Social commitment.",
    values_description1: "Teamwork: We believe in collaboration and joint effort to achieve ambitious goals.",
    values_description2: "Innovation: We are passionate about creating creative technological solutions that solve real problems.",
    values_description3: "Social commitment: We want our work to have a positive impact on society and the environment.",
    Our_Team: "Our Team",
    team_description: "We are a multidisciplinary team of engineering and technology students, enthusiastic and dedicated, working together to make the LACC project a reality.",
    Satisfied_customers: "Students involved",
    Innovation_Awards: "Prototypes developed",
    Prototypes_developed: "Innovation Awards",
    benefits_title: "Key Benefits",
    benefit_hygiene: "Greater Hygiene",
    benefit_hygiene_desc: "Minimizes human contact with biological waste, reducing contamination risks.",
    benefit_economic: "Operational Efficiency",
    benefit_economic_desc: "Optimizes medical staff time and reduces costs associated with hospital infections.",
    benefit_install: "Easy Implementation",
    benefit_install_desc: "Plug & play system that integrates easily into any surgical area.",
    benefit_durable: "Durability",
    benefit_durable_desc: "Designed to withstand intensive use in hospital environments with high-quality materials.",
    features_title: "Advanced Technology",
    features_subtitle: "Innovation at the service of health",
    feature1_title: "Ultrasonic Sensors",
    feature1_desc: "Accurate proximity detection for touch-free automatic opening.",
    feature2_title: "Arduino Control",
    feature2_desc: "Centralized control platform for precise and reliable operation of the automated system.",
    feature3_title: "Hospital Design",
    feature3_desc: "Specifically designed for surgical areas with materials easy to clean and disinfect.",
    feature4_title: "Autonomous System",
    feature4_desc: "Works with rechargeable battery, ideal for areas without constant access to electricity.",
    how_title: "How LACC Works",
    how_step1: "Detection",
    how_step1_desc: "Ultrasonic sensors detect user proximity",
    how_step2: "Automatic Opening",
    how_step2_desc: "Servomotors activate the lid without physical contact",
    how_step3: "Automatic Closing",
    how_step3_desc: "The lid closes automatically after a predetermined time",
    how_step4: "Monitoring",
    how_step4_desc: "The system controls the container fill level",
    compare_title: "LACC vs. Traditional Bins",
    compare_laacc: "LACC",
    compare_traditional: "Traditional",
    compare_cost: "Infection risk",
    compare_cost_laacc: "Low",
    compare_cost_trad: "High",
    compare_lifespan: "Contact with waste",
    compare_lifespan_laacc: "Minimal",
    compare_lifespan_trad: "Frequent",
    compare_energy: "Efficiency",
    compare_energy_laacc: "High",
    compare_energy_trad: "Medium",
    testimonials_title: "Satisfied Hospitals",
    testimonial1: "Since implementing LACC, we have significantly reduced contamination incidents in operating rooms.",
    testimonial1_author: "Dr. Martinez, Central Hospital",
    testimonial2: "The ease of use and reduction of contact with waste has improved our staff's safety.",
    testimonial2_author: "Nurse Rodriguez, San Jose Clinic",
    contact_title: "Interested in LACC?",
    contact_subtitle: "Improve waste management in your hospital",
    contact_name: "Name",
    contact_email: "Email",
    contact_phone: "Phone",
    contact_message: "Message",
    contact_button: "Request information",
    footer_about: "About LACC",
    footer_about_text: "Student project from the Instituto Tecnológico Superior de Zacapoaxxtla.",
    footer_links: "Quick Links",
    footer_contact: "Contact",
    footer_address: "Instituto Tecnológico Superior de Zacapoaxxtla",
    footer_email: "info@laacc.mx",
    footer_phone: "+52 233 122 0436",
    footer_text: "© 2025 LAACC. All rights reserved.",
    footer_social: "Follow Us"
  }
};

// Función para cambiar el idioma
function changeLanguage(lang) {
  document.documentElement.lang = lang;
  const elements = document.querySelectorAll("[data-i18n]");
  elements.forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
}

// Inicializar con español
document.addEventListener("DOMContentLoaded", () => {
  changeLanguage("es");
  
  // Animaciones al hacer scroll
  const animateOnScroll = () => {
    const elements = document.querySelectorAll('.scroll-animate');
    elements.forEach(element => {
      const elementPosition = element.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;
      
      if (elementPosition < windowHeight - 100) {
        element.classList.add('animate__animated', 'animate__fadeInUp');
      }
    });
  };
  
  window.addEventListener('scroll', animateOnScroll);
  animateOnScroll(); // Ejecutar al cargar para elementos visibles
});

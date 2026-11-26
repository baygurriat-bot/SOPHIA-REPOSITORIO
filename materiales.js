// BIBLIOTECA DE SOPHIA
// Para agregar un material:
// 1. Guarda el PDF en la carpeta "materiales" (nombre sin espacios ni tildes, ej: algebra-teoria.pdf).
// 2. Copia un bloque de abajo, cambia los datos y escribe la ruta en "archivo".
// 3. Si aún no tienes el PDF, deja archivo: "" y el botón dirá "Próximamente".
// En "curso" escribe el área: "Área I", "Área II", "Área III" o "Área IV". Los filtros de la página se crean solos con esos valores.
// Tipos sugeridos: "Libro", "Separata", "Examen de admisión".

const MATERIALES = [
  {
  titulo: "Examen de admisión 2027-I",
  curso: "Área I",
  tipo: "Examen de admisión",
  descripcion: "Examen de admision 2027 I (Area I).",
  archivo: "materiales/2027-I (ÁREA I).pdf"
  }, 
  {
    titulo: "Examen de admisión 2027-I",
    curso: "Área III",
    tipo: "Examen de admisión",
    descripcion: "Examen de admisión 2027 I (Area III).",
    archivo: "Materiales/SG 2027-I (ÁREA III).pdf"
  },
  {
    titulo: "Geometría: triángulos y circunferencia",
    curso: "Área I",
    tipo: "Separata",
    descripcion: "Resumen de teoremas y práctica dirigida para el examen de admisión.",
    archivo: ""
  },
  {
    titulo: "Comprensión lectora: práctica",
    curso: "Área II",
    tipo: "Separata",
    descripcion: "Lecturas con preguntas de inferencia, tema central e idea principal.",
    archivo: ""
  },
  {
    titulo: "Biología: la célula y los tejidos",
    curso: "Área III",
    tipo: "Libro",
    descripcion: "Estructura celular, ciclo celular y tejidos del cuerpo humano.",
    archivo: ""
  },
  {
    titulo: "Física: cinemática y dinámica",
    curso: "Área IV",
    tipo: "Separata",
    descripcion: "Movimiento rectilíneo, caída libre y leyes de Newton con problemas.",
    archivo: ""
  },
  {
    titulo: "Examen de admisión 2025-I",
    curso: "Área I",
    tipo: "Examen de admisión",
    descripcion: "Ejemplo de examen con claves y solucionario. Reemplaza este bloque por uno real.",
    archivo: ""
  },
];

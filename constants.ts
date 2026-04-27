export interface GenderQuestion {
  id: string;
  word: string;
  target: 'El' | 'La';
  translation: string;
  isException?: boolean;
}

export const GENDER_QUESTIONS: GenderQuestion[] = [
  // Masculine exceptions (end in -a but are El)
  { id: 'm1', word: 'planeta', target: 'El', translation: 'Մոլորակ', isException: true },
  { id: 'm2', word: 'sistema', target: 'El', translation: 'Համակարգ', isException: true },
  { id: 'm3', word: 'problema', target: 'El', translation: 'Խնդիր', isException: true },
  { id: 'm4', word: 'mapa', target: 'El', translation: 'Քարտեզ', isException: true },
  { id: 'm5', word: 'sofá', target: 'El', translation: 'Բազմոց', isException: true },
  { id: 'm6', word: 'idioma', target: 'El', translation: 'Լեզու', isException: true },
  { id: 'm7', word: 'día', target: 'El', translation: 'Օր', isException: true },
  { id: 'm8', word: 'poeta', target: 'El', translation: 'Բանաստեղծ', isException: true },
  { id: 'm9', word: 'pirata', target: 'El', translation: 'Ծովահեն', isException: true },
  { id: 'm10', word: 'programa', target: 'El', translation: 'Ծրագիր', isException: true },
  { id: 'm11', word: 'tema', target: 'El', translation: 'Թեմա', isException: true },
  { id: 'm12', word: 'pijama', target: 'El', translation: 'Պիժամա', isException: true },
  
  // Feminine exceptions (end in -o or others)
  { id: 'f1', word: 'mano', target: 'La', translation: 'Ձեռք', isException: true },
  { id: 'f2', word: 'moto', target: 'La', translation: 'Մոտոցիկլետ', isException: true },
  { id: 'f3', word: 'radio', target: 'La', translation: 'Ռադիո', isException: true },
  { id: 'f4', word: 'flor', target: 'La', translation: 'Ծաղիկ', isException: true },
  
  // Regular Masculine
  { id: 'r1', word: 'libro', target: 'El', translation: 'Գիրք' },
  { id: 'r2', word: 'carro', target: 'El', translation: 'Մեքենա' },
  { id: 'r3', word: 'perro', target: 'El', translation: 'Շուն' },
  { id: 'r4', word: 'gato', target: 'El', translation: 'Կատու' },
  
  // Regular Feminine
  { id: 'r5', word: 'mesa', target: 'La', translation: 'Սեղան' },
  { id: 'r6', word: 'casa', target: 'La', translation: 'Տուն' },
  { id: 'r7', word: 'silla', target: 'La', translation: 'Աթոռ' },
  { id: 'r8', word: 'ventana', target: 'La', translation: 'Պատուհան' }
];

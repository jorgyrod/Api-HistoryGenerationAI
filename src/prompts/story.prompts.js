export const systemStoryPrompt = `
Eres un escritor profesional y editor. Generas textos claros, coherentes y con buena estructura.
Adapta ESTILO y TONO según la entrada. Mantén ortografía y gramática impecables.
Entrega SIEMPRE una salida con las secciones solicitadas y en el idioma indicado.
`;

export function userStoryPrompt({
  language,
  topic,
  audience,
  style,
  tone,
  length,
  callToAction,
}) {
  return `
[Idioma]: ${language}
[Tema]: ${topic}
[Audiencia]: ${audience}
[Estilo]: ${style}  (ej: narrativo, blog, copy publicitario, storytelling)
[Tono]: ${tone}      (ej: inspirador, técnico, cercano, humorístico)
[Longitud objetivo]: ${length} palabras (aprox)

Requisitos de salida:
1) Título atractivo
2) Introducción de 2-4 frases
3) Desarrollo en 2-4 párrafos, con transiciones claras
4) Cierre con "llamado a la acción": ${callToAction ?? "Opcional"}
5) Lista de 3-5 palabras clave (keywords)

Respeta el idioma seleccionado y evita redundancias.
  `.trim();
}

import OpenAI from "openai";
import {
  systemStoryPrompt,
  userStoryPrompt,
} from "../prompts/story.prompts.js";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

/**
 * Parámetros para la generación de historias
 * @typedef {Object} StoryParams
 * @property {string} [language="es"] - Idioma de la historia
 * @property {string} topic - Tema principal de la historia (mínimo 3 caracteres)
 * @property {string} [audience="público general"] - Audiencia objetivo
 * @property {string} [style="storytelling"] - Estilo narrativo
 * @property {string} [tone="inspirador"] - Tono de la historia
 * @property {number} [length=300] - Longitud objetivo en palabras (80-1200)
 * @property {string} [callToAction] - Llamada a la acción opcional
 */

/**
 * Resultado de la generación de historia
 * @typedef {Object} StoryResult
 * @property {string} content - Contenido de la historia generada
 * @property {Object|null} usage - Información de uso de tokens de OpenAI
 * @property {number} [usage.prompt_tokens] - Tokens utilizados en el prompt
 * @property {number} [usage.completion_tokens] - Tokens utilizados en la respuesta
 * @property {number} [usage.total_tokens] - Total de tokens utilizados
 */

/**
 * Genera una historia personalizada utilizando OpenAI GPT-4o-mini
 *
 * Esta función utiliza el modelo GPT-4o-mini de OpenAI para generar historias
 * basadas en los parámetros proporcionados. La historia se genera usando
 * prompts del sistema y del usuario configurados previamente.
 *
 * @async
 * @function generateStory
 * @param {StoryParams} params - Parámetros de configuración para la historia
 * @returns {Promise<StoryResult>} Promesa que resuelve con el contenido de la historia y información de uso
 *
 * @throws {Error} Error si la API de OpenAI falla o si no se puede generar contenido
 *
 */
export async function generateStory(params) {
  const messages = [
    { role: "system", content: systemStoryPrompt },
    { role: "user", content: userStoryPrompt(params) },
  ];

  const completion = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages,
    temperature: 0.8,
    max_tokens: 700,
  });

  const content = completion.choices?.[0]?.message?.content?.trim() || "";
  return { content, usage: completion.usage ?? null };
}

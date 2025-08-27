import { Router } from "express";
import { z } from "zod";
import { generateStory } from "../services/stories.services.js";

export const storiesRouter = Router();

const StoryInput = z.object({
  language: z.string().default("es"),
  topic: z
    .string()
    .min(3, "topic es requerido y debe tener al menos 3 caracteres"),
  audience: z.string().default("público general"),
  style: z.string().default("storytelling"),
  tone: z.string().default("inspirador"),
  length: z.number().int().min(80).max(1200).default(300),
  callToAction: z.string().optional(),
});

storiesRouter.post("/generate", async (req, res, next) => {
  try {
    const input = StoryInput.parse(req.body);
    const out = await generateStory(input);
    res.json({
      ok: true,
      meta: {
        language: input.language,
        topic: input.topic,
        audience: input.audience,
        style: input.style,
        tone: input.tone,
        lengthTarget: input.length,
      },
      content: out.content,
      usage: out.usage,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res
        .status(400)
        .json({ ok: false, error: "Bad Request", details: error.errors });
    }
    return next(error);
  }
});

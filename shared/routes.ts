import { z } from 'zod';
import { insertAffirmationSchema, affirmations } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  affirmations: {
    getRandom: {
      method: 'GET' as const,
      path: '/api/affirmations/random',
      responses: {
        200: z.custom<typeof affirmations.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
    list: {
      method: 'GET' as const,
      path: '/api/affirmations',
      responses: {
        200: z.array(z.custom<typeof affirmations.$inferSelect>()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/affirmations',
      input: insertAffirmationSchema,
      responses: {
        201: z.custom<typeof affirmations.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

export type AffirmationInput = z.infer<typeof api.affirmations.create.input>;
export type AffirmationResponse = z.infer<typeof api.affirmations.create.responses[201]>;

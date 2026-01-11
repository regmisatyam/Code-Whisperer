import { z } from 'zod';

export const api = {
  ai: {
    translate: {
      method: 'POST' as const,
      path: '/api/ai/translate',
      input: z.object({
        pseudocode: z.string(),
      }),
      responses: {
        200: z.object({
          pythonCode: z.string(),
        }),
        500: z.object({
          message: z.string(),
        }),
      },
    },
  },
  code: {
    execute: {
      method: 'POST' as const,
      path: '/api/code/execute',
      input: z.object({
        pythonCode: z.string(),
      }),
      responses: {
        200: z.object({
          output: z.string(),
          error: z.string().optional(),
        }),
        500: z.object({
          message: z.string(),
        }),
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

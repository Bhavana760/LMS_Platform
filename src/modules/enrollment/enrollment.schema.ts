import { z } from 'zod';

export const enrollSchema = z.object({
    params: z.object({
        subjectId: z.string(),
    }),
});

export const updateProgressSchema = z.object({
    params: z.object({
        videoId: z.string(),
    }),
});

export const getProgressSchema = z.object({
    params: z.object({
        subjectId: z.string(),
    }),
});

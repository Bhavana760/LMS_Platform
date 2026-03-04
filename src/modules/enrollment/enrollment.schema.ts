import { z } from 'zod';

export const enrollSchema = z.object({
    params: z.object({
        subjectId: z.string().cuid(),
    }),
});

export const updateProgressSchema = z.object({
    params: z.object({
        videoId: z.string().cuid(),
    }),
});

export const getProgressSchema = z.object({
    params: z.object({
        subjectId: z.string().cuid(),
    }),
});

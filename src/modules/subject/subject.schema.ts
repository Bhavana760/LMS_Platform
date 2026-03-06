import { z } from 'zod';

export const createSubjectSchema = z.object({
    body: z.object({
        title: z.string().min(1, 'Title is required').max(100),
        description: z.string().min(1, 'Description is required').max(1000),
        category: z.string().optional(),
        thumbnail_url: z.string().url().optional(),
    }),
});

export const createSectionSchema = z.object({
    body: z.object({
        title: z.string().min(1, 'Title is required').max(100),
        order_index: z.number().int().min(0),
    }),
    params: z.object({
        subjectId: z.string(),
    }),
});

export const createVideoSchema = z.object({
    body: z.object({
        title: z.string().min(1, 'Title is required').max(100),
        description: z.string().optional(),
        video_url: z.string().url('Invalid video URL'),
        duration_seconds: z.number().int().min(1),
        order_index: z.number().int().min(0),
    }),
    params: z.object({
        sectionId: z.string(),
    }),
});

export const getSubjectSchema = z.object({
    params: z.object({
        subjectId: z.string(),
    }),
});

export const getSubjectsQuerySchema = z.object({
    query: z.object({
        search: z.string().optional(),
        category: z.string().optional(),
        page: z.string().optional().transform((val) => (val ? parseInt(val, 10) : 1)),
        limit: z.string().optional().transform((val) => (val ? parseInt(val, 10) : 10)),
        sortBy: z.enum(['newest', 'oldest', 'alphabetical', 'rating']).optional().default('newest'),
    }),
});

export type GetSubjectsQueryInput = z.infer<typeof getSubjectsQuerySchema>['query'];
export type CreateSubjectInput = z.infer<typeof createSubjectSchema>['body'];
export type CreateSectionInput = z.infer<typeof createSectionSchema>['body'];
export type CreateVideoInput = z.infer<typeof createVideoSchema>['body'];

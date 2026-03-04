import { z } from 'zod';

export const createSubjectSchema = z.object({
    body: z.object({
        title: z.string().min(1, 'Title is required').max(100),
        description: z.string().min(1, 'Description is required').max(1000),
    }),
});

export const createSectionSchema = z.object({
    body: z.object({
        title: z.string().min(1, 'Title is required').max(100),
        order_index: z.number().int().min(0),
    }),
    params: z.object({
        subjectId: z.string().cuid(),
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
        sectionId: z.string().cuid(),
    }),
});

export const getSubjectSchema = z.object({
    params: z.object({
        subjectId: z.string().cuid(),
    }),
});

export type CreateSubjectInput = z.infer<typeof createSubjectSchema>['body'];
export type CreateSectionInput = z.infer<typeof createSectionSchema>['body'];
export type CreateVideoInput = z.infer<typeof createVideoSchema>['body'];

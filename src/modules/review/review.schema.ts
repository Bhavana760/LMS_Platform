import { z } from 'zod';

export const createReviewSchema = z.object({
    body: z.object({
        subjectId: z.string(),
        rating: z.number().int().min(1).max(5),
        comment: z.string().max(1000).optional(),
    }),
});

export const updateReviewSchema = z.object({
    body: z.object({
        rating: z.number().int().min(1).max(5).optional(),
        comment: z.string().max(1000).optional(),
    }),
    params: z.object({
        reviewId: z.string(),
    }),
});

export const getSubjectReviewsSchema = z.object({
    params: z.object({
        subjectId: z.string(),
    }),
});

export type CreateReviewInput = z.infer<typeof createReviewSchema>['body'];
export type UpdateReviewInput = z.infer<typeof updateReviewSchema>['body'];

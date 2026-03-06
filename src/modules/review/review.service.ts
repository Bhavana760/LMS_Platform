import { prisma } from '../../config/db';
import { CreateReviewInput, UpdateReviewInput } from './review.schema';

export class ReviewService {
    static async createReview(userId: string, data: CreateReviewInput) {
        // Check if user is enrolled in the subject
        const enrollment = await prisma.enrollment.findUnique({
            where: {
                user_id_subject_id: {
                    user_id: userId,
                    subject_id: data.subjectId,
                },
            },
        });

        if (!enrollment) {
            throw new Error('Must be enrolled in the subject to leave a review');
        }

        return prisma.review.create({
            data: {
                rating: data.rating,
                comment: data.comment,
                subject_id: data.subjectId,
                user_id: userId,
            },
        });
    }

    static async getSubjectReviews(subjectId: string) {
        return prisma.review.findMany({
            where: { subject_id: subjectId },
            include: {
                user: {
                    select: {
                        id: true,
                        email: true,
                    },
                },
            },
            orderBy: { created_at: 'desc' },
        });
    }

    static async updateReview(userId: string, reviewId: string, data: UpdateReviewInput) {
        const review = await prisma.review.findUnique({
            where: { id: reviewId },
        });

        if (!review) throw new Error('Review not found');
        if (review.user_id !== userId) throw new Error('Unauthorized to update this review');

        return prisma.review.update({
            where: { id: reviewId },
            data,
        });
    }

    static async deleteReview(userId: string, reviewId: string) {
        const review = await prisma.review.findUnique({
            where: { id: reviewId },
        });

        if (!review) throw new Error('Review not found');

        // Admins can delete any review, users only their own
        const user = await prisma.user.findUnique({ where: { id: userId } });
        if (review.user_id !== userId && user?.role !== 'ADMIN') {
            throw new Error('Unauthorized to delete this review');
        }

        return prisma.review.delete({
            where: { id: reviewId },
        });
    }
}

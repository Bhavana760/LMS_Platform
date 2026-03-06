import { Request, Response, NextFunction } from 'express';
import { ReviewService } from './review.service';

export class ReviewController {
    static async createReview(req: Request, res: Response, next: NextFunction) {
        try {
            const review = await ReviewService.createReview(req.user!.id, req.body);
            res.status(201).json({
                status: 'success',
                data: { review },
            });
        } catch (error) {
            next(error);
        }
    }

    static async getSubjectReviews(req: Request, res: Response, next: NextFunction) {
        try {
            const reviews = await ReviewService.getSubjectReviews(req.params.subjectId);
            res.status(200).json({
                status: 'success',
                results: reviews.length,
                data: { reviews },
            });
        } catch (error) {
            next(error);
        }
    }

    static async updateReview(req: Request, res: Response, next: NextFunction) {
        try {
            const review = await ReviewService.updateReview(req.user!.id, req.params.reviewId, req.body);
            res.status(200).json({
                status: 'success',
                data: { review },
            });
        } catch (error) {
            next(error);
        }
    }

    static async deleteReview(req: Request, res: Response, next: NextFunction) {
        try {
            await ReviewService.deleteReview(req.user!.id, req.params.reviewId);
            res.status(204).json({
                status: 'success',
                data: null,
            });
        } catch (error) {
            next(error);
        }
    }
}

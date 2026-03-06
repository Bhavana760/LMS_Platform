import { Router } from 'express';
import { ReviewController } from './review.controller';
import { authMiddleware } from '../../middleware/auth.middleware';
import { validate } from '../../middleware/validate';
import { createReviewSchema, updateReviewSchema, getSubjectReviewsSchema } from './review.schema';

const router = Router();

// Publicly visible reviews
router.get('/subject/:subjectId', validate(getSubjectReviewsSchema), ReviewController.getSubjectReviews);

// Protected actions
router.use(authMiddleware);

router.post('/', validate(createReviewSchema), ReviewController.createReview);
router.patch('/:reviewId', validate(updateReviewSchema), ReviewController.updateReview);
router.delete('/:reviewId', ReviewController.deleteReview);

export default router;

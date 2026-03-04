import { Router } from 'express';
import { EnrollmentController } from './enrollment.controller';
import { authMiddleware } from '../../middleware/auth.middleware';
import { validate } from '../../middleware/validate';
import { enrollSchema, updateProgressSchema, getProgressSchema } from './enrollment.schema';

const router = Router();

router.use(authMiddleware);

router.post('/:subjectId', validate(enrollSchema), EnrollmentController.enroll);
router.get('/my-subjects', EnrollmentController.getMySubjects);
router.post('/progress/:videoId', validate(updateProgressSchema), EnrollmentController.updateProgress);
router.get('/progress/:subjectId', validate(getProgressSchema), EnrollmentController.getSubjectProgress);

export default router;

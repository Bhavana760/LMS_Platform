import { Router } from 'express';
import { EnrollmentController } from './enrollment.controller';
import { authMiddleware } from '../../middleware/auth.middleware';
import { validate } from '../../middleware/validate';
import { enrollSchema, updateProgressSchema, getProgressSchema } from './enrollment.schema';

const router = Router();

router.use(authMiddleware);

// Static routes MUST come before parameterized routes
router.get('/my-subjects', EnrollmentController.getMySubjects);
router.post('/progress/:videoId', validate(updateProgressSchema), EnrollmentController.updateProgress);
router.get('/progress/:subjectId', validate(getProgressSchema), EnrollmentController.getSubjectProgress);
router.post('/:subjectId', validate(enrollSchema), EnrollmentController.enroll);

export default router;

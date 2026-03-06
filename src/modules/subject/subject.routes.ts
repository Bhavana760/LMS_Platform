import { Router } from 'express';
import { SubjectController } from './subject.controller';
import { authMiddleware } from '../../middleware/auth.middleware';
import { checkRole } from '../../middleware/role.middleware';
import { validate } from '../../middleware/validate';
import {
    createSubjectSchema,
    createSectionSchema,
    createVideoSchema,
    getSubjectSchema,
    getSubjectsQuerySchema
} from './subject.schema';

const router = Router();

// Public routes
router.get('/', validate(getSubjectsQuerySchema), SubjectController.getAllSubjects);
router.get('/:subjectId', validate(getSubjectSchema), SubjectController.getSubjectStructure);

// Protected routes
router.use(authMiddleware);

// Instructor/Admin routes
router.post('/', checkRole(['ADMIN', 'INSTRUCTOR']), validate(createSubjectSchema), SubjectController.createSubject);
router.post('/:subjectId/sections', checkRole(['ADMIN', 'INSTRUCTOR']), validate(createSectionSchema), SubjectController.createSection);
router.post('/sections/:sectionId/videos', checkRole(['ADMIN', 'INSTRUCTOR']), validate(createVideoSchema), SubjectController.createVideo);

export default router;

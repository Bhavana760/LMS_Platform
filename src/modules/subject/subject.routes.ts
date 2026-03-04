import { Router } from 'express';
import { SubjectController } from './subject.controller';
import { authMiddleware } from '../../middleware/auth.middleware';
import { checkRole } from '../../middleware/role.middleware';
import { validate } from '../../middleware/validate';
import {
    createSubjectSchema,
    createSectionSchema,
    createVideoSchema,
    getSubjectSchema
} from './subject.schema';

const router = Router();

// Public for all authenticated users
router.use(authMiddleware);

router.get('/', SubjectController.getAllSubjects);
router.get('/:subjectId', validate(getSubjectSchema), SubjectController.getSubjectStructure);

// ADMIN only routes
router.use(checkRole(['ADMIN']));

router.post('/', validate(createSubjectSchema), SubjectController.createSubject);
router.post('/:subjectId/sections', validate(createSectionSchema), SubjectController.createSection);
router.post('/sections/:sectionId/videos', validate(createVideoSchema), SubjectController.createVideo);

export default router;

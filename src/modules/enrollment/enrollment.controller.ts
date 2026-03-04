import { Request, Response, NextFunction } from 'express';
import { EnrollmentService } from './enrollment.service';

export class EnrollmentController {
    static async enroll(req: Request, res: Response, next: NextFunction) {
        try {
            const enrollment = await EnrollmentService.enroll(req.user!.id, req.params.subjectId);
            res.status(201).json({
                status: 'success',
                message: 'Successfully enrolled in subject',
                data: { enrollment },
            });
        } catch (error) {
            next(error);
        }
    }

    static async getMySubjects(req: Request, res: Response, next: NextFunction) {
        try {
            const enrollments = await EnrollmentService.getMySubjects(req.user!.id);
            res.status(200).json({
                status: 'success',
                results: enrollments.length,
                data: { enrollments },
            });
        } catch (error) {
            next(error);
        }
    }

    static async updateProgress(req: Request, res: Response, next: NextFunction) {
        try {
            const progress = await EnrollmentService.updateProgress(req.user!.id, req.params.videoId);
            res.status(200).json({
                status: 'success',
                message: 'Progress updated',
                data: { progress },
            });
        } catch (error) {
            next(error);
        }
    }

    static async getSubjectProgress(req: Request, res: Response, next: NextFunction) {
        try {
            const progress = await EnrollmentService.getSubjectProgress(req.user!.id, req.params.subjectId);
            res.status(200).json({
                status: 'success',
                data: { progress },
            });
        } catch (error) {
            next(error);
        }
    }
}

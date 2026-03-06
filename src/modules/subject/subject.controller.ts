import { Request, Response, NextFunction } from 'express';
import { SubjectService } from './subject.service';

export class SubjectController {
    static async createSubject(req: Request, res: Response, next: NextFunction) {
        try {
            const subject = await SubjectService.createSubject({
                ...req.body,
                instructor_id: req.user!.id,
            });
            res.status(201).json({
                status: 'success',
                data: { subject },
            });
        } catch (error) {
            next(error);
        }
    }

    static async getAllSubjects(req: Request, res: Response, next: NextFunction) {
        try {
            const result = await SubjectService.getAllSubjects(req.query as any);
            res.status(200).json({
                status: 'success',
                ...result,
            });
        } catch (error) {
            next(error);
        }
    }

    static async createSection(req: Request, res: Response, next: NextFunction) {
        try {
            const section = await SubjectService.createSection(req.params.subjectId, req.body);
            res.status(201).json({
                status: 'success',
                data: { section },
            });
        } catch (error) {
            next(error);
        }
    }

    static async createVideo(req: Request, res: Response, next: NextFunction) {
        try {
            const video = await SubjectService.createVideo(req.params.sectionId, req.body);
            res.status(201).json({
                status: 'success',
                data: { video },
            });
        } catch (error) {
            next(error);
        }
    }

    static async getSubjectStructure(req: Request, res: Response, next: NextFunction) {
        try {
            const subject = await SubjectService.getSubjectStructure(req.params.subjectId);
            res.status(200).json({
                status: 'success',
                data: { subject },
            });
        } catch (error) {
            next(error);
        }
    }
}

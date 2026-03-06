import { Request, Response, NextFunction } from 'express';
import { StatsService } from './stats.service';

export class StatsController {
    static async getAdminStats(req: Request, res: Response, next: NextFunction) {
        try {
            const stats = await StatsService.getAdminStats();
            res.status(200).json({
                status: 'success',
                data: { stats },
            });
        } catch (error) {
            next(error);
        }
    }

    static async getMyStats(req: Request, res: Response, next: NextFunction) {
        try {
            const stats = await StatsService.getUserStats(req.user!.id);
            res.status(200).json({
                status: 'success',
                data: { stats },
            });
        } catch (error) {
            next(error);
        }
    }
}

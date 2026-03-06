import { prisma } from '../../config/db';

export class EnrollmentService {
    static async enroll(userId: string, subjectId: string) {
        const subject = await prisma.subject.findUnique({
            where: { id: subjectId },
        });

        if (!subject) {
            throw new Error('Subject not found');
        }

        const existingEnrollment = await prisma.enrollment.findUnique({
            where: {
                user_id_subject_id: {
                    user_id: userId,
                    subject_id: subjectId,
                },
            },
        });

        if (existingEnrollment) {
            throw new Error('Already enrolled in this subject');
        }

        return prisma.enrollment.create({
            data: {
                user_id: userId,
                subject_id: subjectId,
            },
        });
    }

    static async getMySubjects(userId: string) {
        return prisma.enrollment.findMany({
            where: { user_id: userId },
            include: {
                subject: true,
            },
        });
    }

    static async updateProgress(userId: string, videoId: string) {
        const video = await prisma.video.findUnique({
            where: { id: videoId },
            include: {
                section: true,
            },
        });

        if (!video) {
            throw new Error('Video not found');
        }

        // Verify enrollment
        const enrollment = await prisma.enrollment.findUnique({
            where: {
                user_id_subject_id: {
                    user_id: userId,
                    subject_id: video.section.subject_id,
                },
            },
        });

        if (!enrollment) {
            throw new Error('Must be enrolled in the subject to track progress');
        }

        return prisma.videoProgress.upsert({
            where: {
                user_id_video_id: {
                    user_id: userId,
                    video_id: videoId,
                },
            },
            update: {
                is_completed: true,
                completed_at: new Date(),
            },
            create: {
                user_id: userId,
                video_id: videoId,
                is_completed: true,
                completed_at: new Date(),
            },
        });
    }

    static async getSubjectProgress(userId: string, subjectId: string) {
        const totalVideos = await prisma.video.count({
            where: {
                section: {
                    subject_id: subjectId,
                },
            },
        });

        if (totalVideos === 0) return { progressPercentage: 0, completed_video_ids: [] };

        const completedProgress = await prisma.videoProgress.findMany({
            where: {
                user_id: userId,
                is_completed: true,
                video: {
                    section: {
                        subject_id: subjectId,
                    },
                },
            },
            select: {
                video_id: true,
            },
        });

        const completed_video_ids = completedProgress.map(p => p.video_id);
        const progressPercentage = Math.round((completed_video_ids.length / totalVideos) * 100);

        return {
            totalVideos,
            completedVideos: completed_video_ids.length,
            progressPercentage,
            completed_video_ids,
        };
    }
}

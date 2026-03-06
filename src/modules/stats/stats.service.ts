import { prisma } from '../../config/db';

export class StatsService {
    static async getAdminStats() {
        const [totalUsers, totalSubjects, totalEnrollments, mostPopularSubjects] = await Promise.all([
            prisma.user.count({ where: { role: 'STUDENT' } }),
            prisma.subject.count(),
            prisma.enrollment.count(),
            prisma.subject.findMany({
                include: {
                    _count: {
                        select: { enrollments: true }
                    }
                },
                orderBy: {
                    enrollments: {
                        _count: 'desc'
                    }
                },
                take: 5
            })
        ]);

        return {
            totalUsers,
            totalSubjects,
            totalEnrollments,
            mostPopularSubjects: mostPopularSubjects.map(s => ({
                id: s.id,
                title: s.title,
                enrollmentCount: s._count.enrollments
            }))
        };
    }

    static async getUserStats(userId: string) {
        const enrollments = await prisma.enrollment.findMany({
            where: { user_id: userId },
            include: {
                subject: {
                    include: {
                        _count: {
                            select: {
                                sections: {
                                    where: {
                                        videos: { some: {} }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        });

        // A more detailed progress could be calculated here if needed
        return {
            enrolledSubjects: enrollments.length,
            // Add more user specific stats like total watched time if VideoProgress had it
        };
    }
}

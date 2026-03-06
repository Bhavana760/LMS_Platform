import { prisma } from '../../config/db';
import { CreateSubjectInput, CreateSectionInput, CreateVideoInput, GetSubjectsQueryInput } from './subject.schema';

export class SubjectService {
    static async createSubject(data: CreateSubjectInput & { instructor_id: string }) {
        return prisma.subject.create({
            data,
        });
    }

    static async getAllSubjects(query: GetSubjectsQueryInput) {
        const { search, category, page = 1, limit = 10, sortBy = 'newest' } = query;
        const skip = (page - 1) * limit;

        const where: any = { is_published: true };
        if (search) {
            where.OR = [
                { title: { contains: search } },
                { description: { contains: search } },
            ];
        }
        if (category) {
            where.category = category;
        }

        let orderBy: any = { created_at: 'desc' };
        if (sortBy === 'oldest') orderBy = { created_at: 'asc' };
        if (sortBy === 'alphabetical') orderBy = { title: 'asc' };

        const [subjects, total] = await Promise.all([
            prisma.subject.findMany({
                where,
                take: limit,
                skip,
                orderBy,
                include: {
                    instructor: {
                        select: {
                            id: true,
                            email: true,
                        }
                    },
                    reviews: {
                        select: { rating: true }
                    }
                }
            }),
            prisma.subject.count({ where }),
        ]);

        const subjectsWithRating = (subjects as any[]).map(s => {
            const avgRating = s.reviews.length > 0
                ? s.reviews.reduce((acc: number, r: any) => acc + r.rating, 0) / s.reviews.length
                : 0;
            const { reviews, ...subjectData } = s;
            return {
                ...subjectData,
                averageRating: Number(avgRating.toFixed(1)),
                reviewCount: s.reviews.length
            };
        });

        return {
            subjects: subjectsWithRating,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        };
    }

    static async createSection(subjectId: string, data: CreateSectionInput) {
        // Check if subject exists
        const subject = await prisma.subject.findUnique({
            where: { id: subjectId },
        });
        if (!subject) throw new Error('Subject not found');

        // Check if order_index is unique for this subject
        const existingSection = await prisma.section.findUnique({
            where: {
                subject_id_order_index: {
                    subject_id: subjectId,
                    order_index: data.order_index,
                },
            },
        });
        if (existingSection) throw new Error('Order index must be unique per subject');

        return prisma.section.create({
            data: {
                ...data,
                subject_id: subjectId,
            },
        });
    }

    static async createVideo(sectionId: string, data: CreateVideoInput) {
        // Check if section exists
        const section = await prisma.section.findUnique({
            where: { id: sectionId },
        });
        if (!section) throw new Error('Section not found');

        // Check if order_index is unique for this section
        const existingVideo = await prisma.video.findUnique({
            where: {
                section_id_order_index: {
                    section_id: sectionId,
                    order_index: data.order_index,
                },
            },
        });
        if (existingVideo) throw new Error('Order index must be unique per section');

        return prisma.video.create({
            data: {
                ...data,
                section_id: sectionId,
            },
        });
    }

    static async getSubjectStructure(subjectId: string) {
        const subject = await prisma.subject.findUnique({
            where: { id: subjectId },
            include: {
                sections: {
                    orderBy: { order_index: 'asc' },
                    include: {
                        videos: {
                            orderBy: { order_index: 'asc' },
                        },
                    },
                },
            },
        });

        if (!subject) throw new Error('Subject not found');
        return subject;
    }
}

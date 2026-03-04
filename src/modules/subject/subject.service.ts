import { prisma } from '../../config/db';
import { CreateSubjectInput, CreateSectionInput, CreateVideoInput } from './subject.schema';

export class SubjectService {
    static async createSubject(data: CreateSubjectInput) {
        return prisma.subject.create({
            data,
        });
    }

    static async getAllSubjects() {
        return prisma.subject.findMany({
            orderBy: { created_at: 'desc' },
        });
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

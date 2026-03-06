import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
    const passwordHash = await bcrypt.hash('password123', 10);

    // 1. Create Instructor
    const instructor = await prisma.user.upsert({
        where: { email: 'instructor@lms.com' },
        update: {},
        create: {
            email: 'instructor@lms.com',
            password_hash: passwordHash,
            role: 'INSTRUCTOR',
        },
    });

    // 2. Create Student
    await prisma.user.upsert({
        where: { email: 'student@example.com' },
        update: {},
        create: {
            email: 'student@example.com',
            password_hash: passwordHash,
            role: 'STUDENT',
        },
    });

    const subjects = [
        {
            id: 'course-java',
            title: 'Java Programming Masterclass',
            description: 'Learn Java from scratch to advanced concepts.',
            category: 'Java',
            thumbnail_url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2670&auto=format&fit=crop',
            is_published: true,
            instructor_id: instructor.id,
            sections: [
                {
                    title: 'Getting Started',
                    order_index: 0,
                    videos: [
                        { title: 'Java Introduction', video_url: 'https://www.youtube.com/embed/grEKMHGYyns', duration_seconds: 600, order_index: 0 },
                        { title: 'Setting up Environment', video_url: 'https://www.youtube.com/embed/DrTJVt7wMKg', duration_seconds: 900, order_index: 1 },
                        { title: 'First Java Program', video_url: 'https://www.youtube.com/embed/bm0OyhwFDuY', duration_seconds: 1200, order_index: 2 },
                        { title: 'Understanding JVM', video_url: 'https://www.youtube.com/embed/G1ubVOl9IBw', duration_seconds: 800, order_index: 3 },
                        { title: 'Java IDE Setup', video_url: 'https://www.youtube.com/embed/jOVUpQGRSCM', duration_seconds: 1000, order_index: 4 },
                    ]
                },
                {
                    title: 'Java Basics',
                    order_index: 1,
                    videos: [
                        { title: 'Variables & Data Types', video_url: 'https://www.youtube.com/embed/Le1O29RKSBo', duration_seconds: 1200, order_index: 0 },
                        { title: 'Operators & Expressions', video_url: 'https://www.youtube.com/embed/bnTEtcIkLnE', duration_seconds: 1500, order_index: 1 },
                        { title: 'Control Flow (If/Else)', video_url: 'https://www.youtube.com/embed/ldYLYRNaucM', duration_seconds: 1800, order_index: 2 },
                        { title: 'Switch Statements', video_url: 'https://www.youtube.com/embed/OQJWv0cNGsY', duration_seconds: 1400, order_index: 3 },
                        { title: 'Loops (For, While)', video_url: 'https://www.youtube.com/embed/6djggrlkHY8', duration_seconds: 2000, order_index: 4 },
                    ]
                },
                {
                    title: 'Object Oriented Programming',
                    order_index: 2,
                    videos: [
                        { title: 'Classes and Objects', video_url: 'https://www.youtube.com/embed/IUqKuGNasdM', duration_seconds: 1800, order_index: 0 },
                        { title: 'Inheritance and Polymorphism', video_url: 'https://www.youtube.com/embed/hxGOiiR9ZKg', duration_seconds: 2400, order_index: 1 },
                        { title: 'Interfaces and Abstract Classes', video_url: 'https://www.youtube.com/embed/HvPlEJ3LHgE', duration_seconds: 2000, order_index: 2 },
                    ]
                }
            ]
        },
        {
            id: 'course-python',
            title: 'Python for Data Science',
            description: 'Master Python and build powerful data models.',
            category: 'Python',
            thumbnail_url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=2670&auto=format&fit=crop',
            is_published: true,
            instructor_id: instructor.id,
            sections: [
                {
                    title: 'Python Essentials',
                    order_index: 0,
                    videos: [
                        { title: 'Python Crash Course', video_url: 'https://www.youtube.com/embed/rfscVS0vtbw', duration_seconds: 3600, order_index: 0 },
                        { title: 'Lists, Tuples & Sets', video_url: 'https://www.youtube.com/embed/gOMW_n2-2Mw', duration_seconds: 1800, order_index: 1 },
                        { title: 'Dictionaries & Loops', video_url: 'https://www.youtube.com/embed/XCcpzWs-CI4', duration_seconds: 2400, order_index: 2 },
                        { title: 'Functions and Modules', video_url: 'https://www.youtube.com/embed/9Os0o3wzS_I', duration_seconds: 2100, order_index: 3 },
                        { title: 'File Handling', video_url: 'https://www.youtube.com/embed/aequTxAvQq4', duration_seconds: 1500, order_index: 4 },
                    ]
                },
                {
                    title: 'Data Analysis Libraries',
                    order_index: 1,
                    videos: [
                        { title: 'Intro to NumPy', video_url: 'https://www.youtube.com/embed/QUT1VHiLmmI', duration_seconds: 2000, order_index: 0 },
                        { title: 'Pandas Dataframes', video_url: 'https://www.youtube.com/embed/vmEHCJofslg', duration_seconds: 2400, order_index: 1 },
                        { title: 'Data Visualization with Matplotlib', video_url: 'https://www.youtube.com/embed/3Xc3CA655Y4', duration_seconds: 1800, order_index: 2 },
                    ]
                }
            ]
        },
        {
            id: 'course-ml',
            title: 'Machine Learning A-Z',
            description: 'The complete guide to ML with hands-on projects.',
            category: 'ML',
            thumbnail_url: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=2670&auto=format&fit=crop',
            is_published: true,
            instructor_id: instructor.id,
            sections: [
                {
                    title: 'ML Foundations',
                    order_index: 0,
                    videos: [
                        { title: 'What is Machine Learning?', video_url: 'https://www.youtube.com/embed/ukzFI9rgwfU', duration_seconds: 1800, order_index: 0 },
                        { title: 'Linear Regression', video_url: 'https://www.youtube.com/embed/nk2CQITm_eo', duration_seconds: 2400, order_index: 1 },
                        { title: 'Logistic Regression', video_url: 'https://www.youtube.com/embed/yIYKR4sgzI8', duration_seconds: 2100, order_index: 2 },
                        { title: 'Decision Trees', video_url: 'https://www.youtube.com/embed/_L39rN6gz7Y', duration_seconds: 2300, order_index: 3 },
                        { title: 'Random Forests', video_url: 'https://www.youtube.com/embed/J4Wdy0Wc_xQ', duration_seconds: 2000, order_index: 4 },
                    ]
                },
                {
                    title: 'Deep Learning',
                    order_index: 1,
                    videos: [
                        { title: 'Neural Networks Basics', video_url: 'https://www.youtube.com/embed/aircAruvnKk', duration_seconds: 2000, order_index: 0 },
                        { title: 'Convolutional Neural Networks', video_url: 'https://www.youtube.com/embed/YRhxdVk_sIs', duration_seconds: 2400, order_index: 1 },
                        { title: 'Recurrent Neural Networks', video_url: 'https://www.youtube.com/embed/AsNTP8Kwu80', duration_seconds: 2200, order_index: 2 },
                    ]
                }
            ]
        },
        {
            id: 'course-dsa',
            title: 'DSA with C++',
            description: 'Ace your technical interviews with Data Structures and Algorithms.',
            category: 'DSA',
            thumbnail_url: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=2670&auto=format&fit=crop',
            is_published: true,
            instructor_id: instructor.id,
            sections: [
                {
                    title: 'Data Structures',
                    order_index: 0,
                    videos: [
                        { title: 'Introduction to Arrays', video_url: 'https://www.youtube.com/embed/QJNwK2uJyGs', duration_seconds: 2400, order_index: 0 },
                        { title: 'Linked Lists Explained', video_url: 'https://www.youtube.com/embed/WwfhLC16kp8', duration_seconds: 1800, order_index: 1 },
                        { title: 'Stacks & Queues', video_url: 'https://www.youtube.com/embed/wjI1WNcIntg', duration_seconds: 2100, order_index: 2 },
                        { title: 'Trees and Graphs', video_url: 'https://www.youtube.com/embed/oSWTXtMglKE', duration_seconds: 3000, order_index: 3 },
                        { title: 'Hash Tables', video_url: 'https://www.youtube.com/embed/shs0KM3wKv8', duration_seconds: 1600, order_index: 4 },
                    ]
                },
                {
                    title: 'Algorithms',
                    order_index: 1,
                    videos: [
                        { title: 'Sorting Algorithms', video_url: 'https://www.youtube.com/embed/kPRA0W1kECg', duration_seconds: 2600, order_index: 0 },
                        { title: 'Searching Algorithms', video_url: 'https://www.youtube.com/embed/KXJSjte_OAI', duration_seconds: 2000, order_index: 1 },
                        { title: 'Dynamic Programming intro', video_url: 'https://www.youtube.com/embed/oBt53YbR9Kk', duration_seconds: 2800, order_index: 2 },
                    ]
                }
            ]
        },
    ];

    for (const s of subjects) {
        const { sections, ...subjectData } = s;
        const subject = await prisma.subject.upsert({
            where: { id: s.id },
            update: subjectData,
            create: subjectData,
        });

        for (const sec of sections) {
            const { videos, ...sectionData } = sec;
            const section = await prisma.section.upsert({
                where: {
                    subject_id_order_index: {
                        subject_id: subject.id,
                        order_index: sec.order_index,
                    }
                },
                update: sectionData,
                create: { ...sectionData, subject_id: subject.id },
            });

            for (const vid of videos) {
                await prisma.video.upsert({
                    where: {
                        section_id_order_index: {
                            section_id: section.id,
                            order_index: vid.order_index,
                        }
                    },
                    update: vid,
                    create: { ...vid, section_id: section.id },
                });
            }
        }
        console.log(`Seeded full curriculum for: ${s.title}`);
    }
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });

import React, { useState, useEffect } from 'react';
import api from '../api';
import { PlayCircle, CheckCircle2, ChevronLeft } from 'lucide-react';

interface Video {
    id: string;
    title: string;
    video_url: string;
}

interface Section {
    id: string;
    title: string;
    videos: Video[];
}

interface CourseStructure {
    id: string;
    title: string;
    sections: Section[];
}

interface Props {
    courseId: string;
    onBack: () => void;
}

const CoursePlayer: React.FC<Props> = ({ courseId, onBack }) => {
    const [course, setCourse] = useState<CourseStructure | null>(null);
    const [activeVideo, setActiveVideo] = useState<Video | null>(null);
    const [completedVideos, setCompletedVideos] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);
    const [completing, setCompleting] = useState(false);

    useEffect(() => {
        const fetchStructure = async () => {
            try {
                const res = await api.get(`/subjects/${courseId}`);
                const subjectData = res.data.data.subject;
                setCourse(subjectData);

                // Fetch progress
                try {
                    const progressRes = await api.get(`/enrollments/progress/${courseId}`);
                    if (progressRes.data.data.progress) {
                        setCompletedVideos(progressRes.data.data.progress.completed_video_ids || []);
                    }
                } catch (pErr) {
                    console.log("No progress found or not enrolled yet.");
                }

                if (subjectData.sections?.[0]?.videos?.[0]) {
                    setActiveVideo(subjectData.sections[0].videos[0]);
                }
            } catch (error) {
                console.error('Failed to load course structure:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchStructure();
    }, [courseId]);

    const handleComplete = async () => {
        if (!activeVideo) return;
        setCompleting(true);
        try {
            await api.post(`/enrollments/progress/${activeVideo.id}`);
            if (!completedVideos.includes(activeVideo.id)) {
                setCompletedVideos([...completedVideos, activeVideo.id]);
            }
        } catch (error) {
            console.error('Failed to mark as completed', error);
        } finally {
            setCompleting(false);
        }
    };

    if (loading) return <div className="container" style={{ padding: '4rem' }}>Loading curriculum...</div>;
    if (!course) return <div className="container" style={{ padding: '4rem' }}>Course not found.</div>;

    return (
        <div className="player-layout" style={{ display: 'grid', gridTemplateColumns: '1fr 350px', height: 'calc(100vh - 80px)' }}>
            {/* Main Video Area */}
            <div className="video-main" style={{ background: '#000', position: 'relative', display: 'flex', flexDirection: 'column' }}>
                <button onClick={onBack} style={{ position: 'absolute', top: '1rem', left: '1rem', zIndex: 10, background: 'rgba(0,0,0,0.5)', color: 'white', border: 'none', padding: '0.5rem', borderRadius: '4px', cursor: 'pointer' }}>
                    <ChevronLeft size={24} />
                </button>

                {activeVideo ? (
                    <iframe
                        width="100%"
                        height="100%"
                        src={`${activeVideo.video_url}?autoplay=1`}
                        title={activeVideo.title}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    ></iframe>
                ) : (
                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
                        Select a video to start learning
                    </div>
                )}

                {/* Video Info & Actions */}
                {activeVideo && (
                    <div style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--glass-border)' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>{activeVideo.title}</h2>

                        <button
                            className={`btn ${completedVideos.includes(activeVideo.id) ? 'btn-secondary' : 'btn-primary'}`}
                            onClick={handleComplete}
                            disabled={completing || completedVideos.includes(activeVideo.id)}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                opacity: completing ? 0.7 : 1,
                                backgroundColor: completedVideos.includes(activeVideo.id) ? 'var(--success)' : undefined
                            }}
                        >
                            <CheckCircle2 size={18} />
                            {completedVideos.includes(activeVideo.id) ? 'Completed' : 'Mark as Completed'}
                        </button>
                    </div>
                )}
            </div>

            {/* Curriculum Sidebar */}
            <div className="sidebar" style={{ background: 'var(--secondary)', borderLeft: '1px solid var(--glass-border)', overflowY: 'auto' }}>
                <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--glass-border)' }}>
                    <h2 style={{ fontSize: '1.2rem' }}>Course Content</h2>
                </div>

                {course.sections?.map((section) => (
                    <div key={section.id} className="section-block">
                        <div style={{ padding: '1rem', background: 'rgba(0,0,0,0.2)', fontSize: '0.9rem', fontWeight: 700, borderBottom: '1px solid var(--glass-border)' }}>
                            {section.title}
                        </div>
                        {section.videos.map((video) => (
                            <div
                                key={video.id}
                                onClick={() => setActiveVideo(video)}
                                style={{
                                    padding: '1rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.75rem',
                                    cursor: 'pointer',
                                    background: activeVideo?.id === video.id ? 'var(--glass)' : 'transparent',
                                    borderBottom: '1px solid var(--glass-border)',
                                    transition: '0.2s'
                                }}
                            >
                                <div style={{
                                    color: activeVideo?.id === video.id
                                        ? 'var(--primary)'
                                        : completedVideos.includes(video.id) ? 'var(--success)' : 'var(--text-muted)'
                                }}>
                                    {activeVideo?.id === video.id ? <PlayCircle size={18} /> : <CheckCircle2 size={18} />}
                                </div>
                                <div style={{ fontSize: '0.85rem' }}>{video.title}</div>
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CoursePlayer;

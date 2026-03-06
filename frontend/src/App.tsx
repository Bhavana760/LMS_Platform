import React, { useEffect, useState } from 'react';
import api from './api';
import Navbar from './components/Navbar';
import CoursePlayer from './components/CoursePlayer';
import Login from './components/Login';
import Signup from './components/Signup';
import { useAuth } from './hooks/useAuth';
import { Star } from 'lucide-react';

interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail_url: string;
  category: string;
  averageRating: number;
  reviewCount: number;
  instructor: {
    email: string;
  };
}

const App: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [enrolledCourseIds, setEnrolledCourseIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [authModal, setAuthModal] = useState<'LOGIN' | 'SIGNUP' | null>(null);
  const { isAuthenticated } = useAuth();

  const handleEnroll = async (courseId: string) => {
    if (!isAuthenticated) {
      setAuthModal('LOGIN');
      return;
    }

    if (enrolledCourseIds.includes(courseId)) {
      setSelectedCourseId(courseId);
      return;
    }

    try {
      await api.post(`/enrollments/${courseId}`);
      alert("Successfully enrolled!");
      setEnrolledCourseIds((prev) => [...prev, courseId]);
      setSelectedCourseId(courseId);
    } catch (error: any) {
      alert(error.response?.data?.message || "Enrollment failed");
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await api.get('/subjects');
        setCourses(response.data.subjects);

        if (isAuthenticated) {
          const enrollmentsRes = await api.get('/enrollments/my-subjects');
          const enrolledIds = enrollmentsRes.data.data.enrollments.map((env: any) => env.subject_id);
          setEnrolledCourseIds(enrolledIds);
        } else {
          setEnrolledCourseIds([]);
        }
      } catch (error) {
        console.error('Failed to fetch data:', error);
      } finally {
        setLoading(false);
      }
    };
    if (!selectedCourseId) {
      fetchData();
    }
  }, [isAuthenticated, selectedCourseId]);

  if (selectedCourseId) {
    return (
      <div className="app">
        <Navbar onOpenLogin={() => setAuthModal('LOGIN')} onOpenSignup={() => setAuthModal('SIGNUP')} />
        <CoursePlayer
          courseId={selectedCourseId}
          onBack={() => setSelectedCourseId(null)}
        />
        {authModal === 'LOGIN' && <Login onClose={() => setAuthModal(null)} onSwitchToSignup={() => setAuthModal('SIGNUP')} />}
        {authModal === 'SIGNUP' && <Signup onClose={() => setAuthModal(null)} onSwitchToLogin={() => setAuthModal('LOGIN')} />}
      </div>
    );
  }

  return (
    <div className="app">
      <Navbar onOpenLogin={() => setAuthModal('LOGIN')} onOpenSignup={() => setAuthModal('SIGNUP')} />

      {authModal === 'LOGIN' && <Login onClose={() => setAuthModal(null)} onSwitchToSignup={() => setAuthModal('SIGNUP')} />}
      {authModal === 'SIGNUP' && <Signup onClose={() => setAuthModal(null)} onSwitchToLogin={() => setAuthModal('LOGIN')} />}

      <header className="hero">
        <div className="container">
          <h1>Learn from the Best</h1>
          <p>Master Java, Python, Machine Learning, and DSA with our expert-led courses.</p>
        </div>
      </header>

      <main className="container">
        {loading ? (
          <div style={{ padding: '4rem', textAlign: 'center' }}>Loading courses...</div>
        ) : (
          <div className="course-grid">
            {courses.map((course) => (
              <div key={course.id} className="course-card">
                <img
                  src={course.thumbnail_url || 'https://via.placeholder.com/300x160'}
                  alt={course.title}
                  className="course-thumb"
                />
                <div className="course-info">
                  <h3 className="course-title">{course.title}</h3>
                  <div className="instructor">By {course.instructor.email.split('@')[0]}</div>
                  <div className="rating-row">
                    <span className="rating-num">{course.averageRating || '0.0'}</span>
                    <Star size={16} fill="#f3ca8c" color="#f3ca8c" />
                    <span className="review-count">({course.reviewCount})</span>
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                    {course.description.substring(0, 100)}...
                  </p>
                  <button
                    className={`btn ${enrolledCourseIds.includes(course.id) ? 'btn-secondary' : 'btn-primary'} enroll-btn`}
                    style={enrolledCourseIds.includes(course.id) ? { background: 'var(--glass)', color: 'var(--text-main)' } : {}}
                    onClick={() => handleEnroll(course.id)}
                  >
                    {enrolledCourseIds.includes(course.id) ? 'Go to Course' : 'Enroll Now'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default App;

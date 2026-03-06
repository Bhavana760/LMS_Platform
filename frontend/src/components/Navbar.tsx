import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { LogOut, User as UserIcon } from 'lucide-react';

interface Props {
    onOpenLogin?: () => void;
    onOpenSignup?: () => void;
}

const Navbar: React.FC<Props> = ({ onOpenLogin, onOpenSignup }) => {
    const { isAuthenticated, user, logout } = useAuth();

    return (
        <nav className="navbar">
            <div className="container nav-content">
                <a href="/" className="logo">LMS Platform</a>

                <div className="nav-actions" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    {isAuthenticated ? (
                        <>
                            <div className="user-info" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <UserIcon size={18} />
                                <span style={{ fontSize: '0.9rem' }}>{user?.email.split('@')[0]}</span>
                            </div>
                            <button onClick={logout} className="btn" style={{ background: 'transparent', color: 'var(--text-muted)', border: '1px solid var(--glass-border)' }}>
                                <LogOut size={18} />
                            </button>
                        </>
                    ) : (
                        <>
                            <button className="btn" style={{ color: 'var(--text-main)' }} onClick={onOpenLogin}>Sign In</button>
                            <button className="btn btn-primary" onClick={onOpenSignup}>Join for Free</button>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

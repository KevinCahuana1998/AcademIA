import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, BookOpen, FileQuestion, LogOut, Plus } from 'lucide-react';

const Sidebar = ({ onLogout, user }) => {
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    return (
        <div className="sidebar glass">
            <div className="sidebar-header">
                <h3>Academia</h3>
                <p>Hola, {user.name}</p>
            </div>
            <nav>
                <Link to="/dashboard" className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}>
                    <Home size={20} /> <span>Inicio</span>
                </Link>
                <Link to="/dashboard/materials" className={`nav-link ${isActive('/dashboard/materials') ? 'active' : ''}`}>
                    <BookOpen size={20} /> <span>Materiales</span>
                </Link>
                <Link to="/dashboard/exams" className={`nav-link ${isActive('/dashboard/exams') ? 'active' : ''}`}>
                    <FileQuestion size={20} /> <span>Exámenes</span>
                </Link>
                {user.role === 'admin' && (
                    <Link to="/dashboard/create-exam" className={`nav-link ${isActive('/dashboard/create-exam') ? 'active' : ''}`}>
                        <Plus size={20} /> <span>Crear Examen</span>
                    </Link>
                )}
            </nav>
            <button onClick={onLogout} className="logout-btn">
                <LogOut size={20} /> <span>Cerrar Sesión</span>
            </button>
        </div>
    );
};

export default Sidebar;

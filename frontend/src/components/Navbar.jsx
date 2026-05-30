import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Briefcase, Users, Target, Hexagon } from 'lucide-react';

const navLinks = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/jobs', label: 'Jobs', icon: Briefcase },
    { path: '/candidates', label: 'Candidates', icon: Users },
    { path: '/matching', label: 'Matching', icon: Target },
];

const Navbar = () => {
    const location = useLocation();

    return (
        <div className="sticky top-0 z-50 px-6 pt-4 pb-2 bg-gradient-to-b from-[#f8fafc] to-transparent">
            <nav className="glass-card max-w-7xl mx-auto px-4 py-3 flex items-center justify-between border-white/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] animate-slide-up">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-3 group">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white bg-gradient-to-br from-brand-600 to-brand-400 shadow-lg shadow-brand-500/20 group-hover:shadow-brand-500/40 transition-all duration-300 group-hover:scale-105">
                        <Hexagon className="w-6 h-6 fill-white/20" />
                    </div>
                    <span className="text-xl font-bold bg-gradient-to-r from-brand-700 to-brand-500 bg-clip-text text-transparent group-hover:from-brand-600 group-hover:to-brand-400 transition-all duration-300">
                        CareerXel
                    </span>
                </Link>

                {/* Nav Links */}
                <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-surface-100/50">
                    {navLinks.map((link) => {
                        const isActive = location.pathname === link.path;
                        const Icon = link.icon;
                        
                        return (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 flex items-center gap-2 relative overflow-hidden group
                                    ${isActive
                                        ? 'text-brand-700 bg-white shadow-sm'
                                        : 'text-surface-500 hover:text-surface-900 hover:bg-surface-200/50'
                                    }`}
                            >
                                <Icon className={`w-4 h-4 transition-transform duration-300 ${isActive ? 'scale-110 text-brand-600' : 'group-hover:scale-110'}`} />
                                <span>{link.label}</span>
                            </Link>
                        );
                    })}
                </div>
            </nav>
        </div>
    );
};

export default Navbar;

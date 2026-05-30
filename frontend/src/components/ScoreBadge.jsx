const ScoreBadge = ({ score }) => {
    let colorClasses = '';
    let glowColor = '';

    if (score >= 80) {
        colorClasses = 'bg-emerald-100 text-emerald-700 border-emerald-200';
        glowColor = 'rgba(16, 185, 129, 0.1)';
    } else if (score >= 50) {
        colorClasses = 'bg-amber-100 text-amber-700 border-amber-200';
        glowColor = 'rgba(245, 158, 11, 0.1)';
    } else {
        colorClasses = 'bg-red-100 text-red-700 border-red-200';
        glowColor = 'rgba(239, 68, 68, 0.1)';
    }

    return (
        <span
            className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-bold border ${colorClasses}`}
            style={{ boxShadow: `0 0 15px ${glowColor}` }}
        >
            {score}%
        </span>
    );
};

export default ScoreBadge;

export const formatCurrency = (amount) => {
    if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)} Cr`;
    if (amount >= 100000) return `₹${(amount / 100000).toFixed(2)} L`;
    return `₹${amount?.toLocaleString('en-IN') || 0}`;
};

export const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    return new Date(dateStr).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
};

export const getStatusColor = (status) => {
    const map = { draft: 'draft', published: 'published', active: 'active', evaluation: 'evaluation', awarded: 'awarded', closed: 'closed', rejected: 'rejected', pending: 'pending', approved: 'approved' };
    return map[status] || 'draft';
};

export const getPriorityColor = (priority) => {
    const map = { high: 'high', medium: 'medium', low: 'low' };
    return map[priority] || 'medium';
};

export const getRandomGradient = (index) => {
    const gradients = [
        'linear-gradient(135deg, #6366f1, #8b5cf6)',
        'linear-gradient(135deg, #10b981, #34d399)',
        'linear-gradient(135deg, #f59e0b, #fbbf24)',
        'linear-gradient(135deg, #ef4444, #f87171)',
        'linear-gradient(135deg, #0ea5e9, #38bdf8)',
        'linear-gradient(135deg, #ec4899, #f472b6)',
    ];
    return gradients[index % gradients.length];
};

import { motion } from 'framer-motion';
import { Building2, Users, Eye, MessageSquare, TrendingUp, ArrowUpRight, ArrowDownRight, Clock } from 'lucide-react';

export default function AdminDashboard() {
    // Mock Data
    const stats = [
        {
            title: 'Total Properties',
            value: '124',
            change: '+12%',
            trend: 'up',
            icon: Building2,
            color: 'bg-blue-500'
        },
        {
            title: 'Active Users',
            value: '8,549',
            change: '+25%',
            trend: 'up',
            icon: Users,
            color: 'bg-[#d4a574]'
        },
        {
            title: 'Pending Inquiries',
            value: '18',
            change: '-5%',
            trend: 'down',
            icon: MessageSquare,
            color: 'bg-indigo-500'
        },
        {
            title: 'Total Views',
            value: '45.2k',
            change: '+8%',
            trend: 'up',
            icon: Eye,
            color: 'bg-green-500' // Green looks good for views/growth
        }
    ];

    const recentActivities = [
        {
            id: 1,
            user: 'Sarah Johnson',
            action: 'submitted an inquiry for',
            target: 'Penthouse text-Luxury Suite',
            time: '2 mins ago',
            avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop'
        },
        {
            id: 2,
            user: 'Michael Chen',
            action: 'favorited property',
            target: 'Modern Beachfront Villa',
            time: '15 mins ago',
            avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop'
        },
        {
            id: 3,
            user: 'Emma Wilson',
            action: 'registered new account',
            target: '',
            time: '1 hour ago',
            avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100&auto=format&fit=crop'
        },
        {
            id: 4,
            user: 'James Rodriguez',
            action: 'scheduled a viewing for',
            target: 'Downtown Loft',
            time: '3 hours ago',
            avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&auto=format&fit=crop'
        }
    ];

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="font-serif text-3xl text-[#0D0D0D] mb-2">Dashboard Overview</h1>
                <p className="text-[#0D0D0D]/60 text-sm">Welcome back, here's what's happening today.</p>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-white p-6 rounded-2xl border border-[#0D0D0D]/5 shadow-sm hover:shadow-lg transition-shadow"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className={`w-12 h-12 rounded-xl ${stat.color} bg-opacity-10 flex items-center justify-center text-${stat.color.replace('bg-', '')}`}>
                                <stat.icon size={24} className={stat.color.replace('bg-', 'text-')} />
                            </div>
                            <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${stat.trend === 'up' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                                {stat.trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                                {stat.change}
                            </div>
                        </div>
                        <h3 className="text-[#0D0D0D]/60 text-sm font-medium uppercase tracking-wider mb-1">{stat.title}</h3>
                        <p className="text-3xl font-serif text-[#0D0D0D]">{stat.value}</p>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Activity */}
                <div className="lg:col-span-2 bg-white rounded-2xl border border-[#0D0D0D]/5 shadow-sm p-8">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="font-serif text-xl text-[#0D0D0D]">Recent Activity</h2>
                        <button className="text-xs font-bold uppercase tracking-widest text-[#d4a574] hover:text-[#0D0D0D] transition-colors">View All</button>
                    </div>
                    <div className="space-y-6">
                        {recentActivities.map((activity, index) => (
                            <motion.div
                                key={activity.id}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.2 + (index * 0.05) }}
                                className="flex items-start gap-4 pb-6 border-b border-[#0D0D0D]/5 last:border-0 last:pb-0"
                            >
                                <img src={activity.avatar} alt={activity.user} className="w-10 h-10 rounded-full object-cover" />
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm text-[#0D0D0D] leading-relaxed">
                                        <span className="font-bold">{activity.user}</span> {activity.action} {activity.target && <span className="font-medium text-[#d4a574]">{activity.target}</span>}
                                    </p>
                                    <div className="flex items-center gap-2 mt-1">
                                        <Clock size={12} className="text-[#0D0D0D]/40" />
                                        <span className="text-xs text-[#0D0D0D]/40">{activity.time}</span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Quick Actions / Mini Stats */}
                <div className="space-y-6">
                    <div className="bg-[#0D0D0D] rounded-2xl p-8 text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-[#d4a574] rounded-full blur-[60px] opacity-20" />
                        <h3 className="font-serif text-xl mb-2 relative z-10">Add New Property</h3>
                        <p className="text-white/60 text-sm mb-6 relative z-10">Create a new listing for your portfolio.</p>
                        <button className="w-full bg-[#d4a574] text-[#0D0D0D] py-3 rounded-xl font-bold uppercase text-xs tracking-widest hover:bg-white transition-colors relative z-10">
                            Create Listing
                        </button>
                    </div>

                    <div className="bg-white rounded-2xl border border-[#0D0D0D]/5 p-8">
                        <h3 className="font-serif text-xl mb-4">Pending Tasks</h3>
                        <div className="space-y-3">
                            {['Review 3 new inquiries', 'Update price for #L-204', 'Approve user registration'].map((task, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <div className="w-2 h-2 rounded-full bg-red-400" />
                                    <span className="text-sm text-[#0D0D0D]/70">{task}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

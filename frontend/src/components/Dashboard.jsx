import React, { useState } from 'react';
import { LayoutDashboard, Cable, Box, FileText, BookOpen, Github } from 'lucide-react';
import Overview from './Dashboard/Overview';

const Dashboard = ({ data, repoUrl }) => {
    const [activeTab, setActiveTab] = useState('overview');

    const tabs = [
        { id: 'overview', label: 'Overview', icon: LayoutDashboard },
        { id: 'architecture', label: 'Architecture', icon: Cable },
        { id: 'modules', label: 'Modules', icon: Box },
        { id: 'docs', label: 'API Documentation', icon: FileText },
        { id: 'onboarding', label: 'Onboarding Guide', icon: BookOpen },
    ];

    const renderContent = () => {
        switch (activeTab) {
            case 'overview':
                return <Overview data={data} />;
            default:
                return (
                    <div className="flex flex-col items-center justify-center h-64 text-slate-500 animate-fade-in">
                        <Box className="w-12 h-12 mb-4 opacity-50" />
                        <p>This module is currently being generated...</p>
                    </div>
                );
        }
    };

    return (
        <div className="min-h-screen pt-20 pb-10 px-6 max-w-7xl mx-auto flex flex-col md:flex-row gap-8">
            {/* Sidebar */}
            <div className="w-full md:w-64 shrink-0">
                <div className="sticky top-24 space-y-2">

                    <div className="mb-6 px-4 py-3 glass-card rounded-lg flex items-center gap-3">
                        <Github className="w-5 h-5 text-slate-400" />
                        <div className="overflow-hidden">
                            <div className="text-xs text-slate-500 uppercase font-bold">Repository</div>
                            <div className="text-sm text-slate-200 truncate font-medium" title={repoUrl}>
                                {repoUrl.replace('https://github.com/', '')}
                            </div>
                        </div>
                    </div>

                    <nav className="space-y-1">
                        {tabs.map((tab) => {
                            const Icon = tab.icon;
                            const isActive = activeTab === tab.id;
                            return (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm ${isActive
                                            ? 'bg-brand-purple text-white shadow-lg shadow-brand-purple/20'
                                            : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50'
                                        }`}
                                >
                                    <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                                    {tab.label}
                                </button>
                            );
                        })}
                    </nav>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 min-w-0">
                {renderContent()}
            </div>
        </div>
    );
};

export default Dashboard;

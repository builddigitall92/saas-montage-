import React from 'react';
import { Clock, Download, MoreHorizontal, Play } from 'lucide-react';
import { Button } from '../components/Button';
import { AppView } from '../types';

interface DashboardProps {
    onNavigate: (view: AppView) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
    // Fake Data
    const videos = [
        { id: 1, name: 'Product_Launch_v1.mp4', date: '2 mins ago', status: 'Ready', thumbnail: 'https://picsum.photos/300/169' },
        { id: 2, name: 'TikTok_Dance_Raw.mov', date: '2 days ago', status: 'Ready', thumbnail: 'https://picsum.photos/300/170' },
        { id: 3, name: 'Tutorial_ScreenRec.mp4', date: '5 days ago', status: 'Ready', thumbnail: 'https://picsum.photos/300/171' },
    ];

    return (
        <div className="pt-12 px-4 pb-20 max-w-6xl mx-auto min-h-screen">
            <div className="flex justify-between items-center mb-10">
                <div>
                    <h1 className="font-display text-3xl font-bold text-slate-900">Your Videos</h1>
                    <p className="text-slate-500 mt-1">Manage your generated content.</p>
                </div>
                <Button onClick={() => onNavigate(AppView.UPLOAD)}>
                    New Project
                </Button>
            </div>

            {/* Quota Indicator */}
            <div className="mb-8 p-4 bg-gradient-to-r from-brand-50 to-blue-50 border border-brand-100 rounded-xl flex items-center justify-between">
                <div className="flex flex-col gap-1">
                    <span className="text-sm font-bold text-brand-900">Free Plan Usage</span>
                    <span className="text-xs text-brand-700">3 of 5 videos used this month</span>
                </div>
                <div className="w-32 h-2 bg-white/50 rounded-full overflow-hidden">
                    <div className="h-full w-[60%] bg-gradient-to-r from-brand-500 to-blue-500"></div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {videos.map((vid) => (
                    <div key={vid.id} className="group bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300">
                        <div className="relative aspect-video bg-slate-100 overflow-hidden">
                            <img src={vid.thumbnail} alt={vid.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <div className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center text-slate-900 shadow-lg">
                                    <Play size={18} fill="currentColor" className="ml-0.5" />
                                </div>
                            </div>
                        </div>
                        <div className="p-4">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="font-bold text-slate-900 truncate pr-2">{vid.name}</h3>
                                <button className="text-slate-400 hover:text-slate-600">
                                    <MoreHorizontal size={20} />
                                </button>
                            </div>
                            <div className="flex items-center justify-between mt-4">
                                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                                    <Clock size={14} />
                                    {vid.date}
                                </div>
                                <Button variant="ghost" size="sm" icon={<Download size={14} />}>
                                    Download
                                </Button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
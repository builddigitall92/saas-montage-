import React from 'react';
import { Download, RefreshCcw, Share2, Play } from 'lucide-react';
import { Button } from '../components/Button';
import { Steps } from '../components/Steps';
import { EditStyle, VideoFile } from '../types';

interface ResultProps {
  originalFile: VideoFile | null;
  style: EditStyle;
  onReset: () => void;
}

export const Result: React.FC<ResultProps> = ({ originalFile, style, onReset }) => {
  // Mock video URL (using a placeholder)
  // In a real app, this would be the URL from the processing backend
  // Since we are mocking, let's use the original file preview URL if available, otherwise a placeholder
  const videoUrl = originalFile?.previewUrl;

  return (
    <div className="flex flex-col items-center pt-12 px-4 pb-20 max-w-6xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="font-display text-3xl font-bold text-slate-900 mb-3">Your video is ready!</h2>
        <p className="text-slate-500">
            Processed with {style === EditStyle.SIMPLE ? 'Clean Cut' : 'Viral Style'} preset.
        </p>
      </div>

      <Steps currentStep={3} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full">
        {/* Video Player Section */}
        <div className="lg:col-span-2">
            <div className="relative w-full aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl shadow-slate-900/20 group border border-slate-800">
                {videoUrl ? (
                    <video 
                        src={videoUrl} 
                        controls 
                        className="w-full h-full object-contain"
                        autoPlay
                        loop
                    />
                ) : (
                    <div className="flex items-center justify-center h-full text-slate-500">
                        Video Placeholder
                    </div>
                )}
                
                {/* Watermark Overlay (Simulated) */}
                <div className="absolute top-4 right-4 px-3 py-1 bg-black/50 backdrop-blur-md rounded-full text-white text-[10px] font-medium pointer-events-none">
                    Made with AutoEdit
                </div>
            </div>
        </div>

        {/* Sidebar Actions */}
        <div className="flex flex-col gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-lg shadow-slate-200/50">
                <h3 className="font-bold text-slate-900 mb-4">Export Settings</h3>
                <div className="space-y-3 mb-6">
                    <div className="flex justify-between text-sm">
                        <span className="text-slate-500">Format</span>
                        <span className="font-medium text-slate-900">MP4 (H.264)</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-slate-500">Resolution</span>
                        <span className="font-medium text-slate-900">1080p HD</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-slate-500">Duration</span>
                        <span className="font-medium text-slate-900">00:45 <span className="text-green-500 text-xs">(-15s cut)</span></span>
                    </div>
                </div>

                <Button className="w-full mb-3" size="lg" icon={<Download size={18} />}>
                    Download Video
                </Button>
                <Button variant="outline" className="w-full" icon={<Share2 size={18} />}>
                    Share Link
                </Button>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 text-center">
                <p className="text-sm text-slate-600 mb-4">Want to edit another one?</p>
                <Button variant="ghost" onClick={onReset} icon={<RefreshCcw size={16} />}>
                    Start New Project
                </Button>
            </div>
        </div>
      </div>
    </div>
  );
};
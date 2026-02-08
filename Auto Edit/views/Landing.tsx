import React from 'react';
import { ArrowRight, Wand2, Zap, LayoutTemplate, PlayCircle } from 'lucide-react';
import { Button } from '../components/Button';
import { AppView } from '../types';

interface LandingProps {
  onNavigate: (view: AppView) => void;
}

export const Landing: React.FC<LandingProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col min-h-[calc(100vh-64px)]">
      {/* Hero Section */}
      <section className="flex-1 flex items-center justify-center pt-20 pb-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-brand-500/5 rounded-full blur-3xl -z-10 animate-pulse-slow"></div>
        <div className="absolute bottom-0 right-0 w-[800px] h-[500px] bg-blue-500/5 rounded-full blur-3xl -z-10"></div>

        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 border border-brand-100 text-brand-600 text-sm font-medium mb-8 animate-float">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
            </span>
            Now in Beta v1.0
          </div>
          
          <h1 className="font-display text-5xl sm:text-7xl font-bold tracking-tight text-slate-900 mb-6 leading-[1.1]">
            Transform your raw footage into
            <span className="block mt-2 bg-clip-text text-transparent bg-gradient-to-r from-brand-600 via-violet-600 to-blue-600">
              viral content in seconds.
            </span>
          </h1>
          
          <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            AutoEdit uses advanced AI to cut silence, add captions, and style your videos automatically. No editing skills required.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              size="lg" 
              onClick={() => onNavigate(AppView.UPLOAD)}
              icon={<Wand2 size={20} />}
              className="w-full sm:w-auto"
            >
              Start Editing for Free
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              icon={<PlayCircle size={20} />}
              className="w-full sm:w-auto"
            >
              Watch Demo
            </Button>
          </div>

          {/* Social Proof Placeholder */}
          <div className="mt-16 pt-8 border-t border-slate-100">
            <p className="text-sm font-medium text-slate-400 mb-4 uppercase tracking-wider">Trusted by creators from</p>
            <div className="flex justify-center items-center gap-8 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
               {/* Placeholders for logos */}
               <div className="h-8 w-24 bg-slate-800 rounded mask-logo"></div>
               <div className="h-8 w-24 bg-slate-800 rounded mask-logo"></div>
               <div className="h-8 w-24 bg-slate-800 rounded mask-logo"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="bg-white py-24 px-4 border-t border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Zap className="text-orange-500" size={32} />,
                title: "Smart Cuts",
                desc: "We detect and remove silence automatically, making your video concise and engaging."
              },
              {
                icon: <LayoutTemplate className="text-blue-500" size={32} />,
                title: "Auto Captions",
                desc: "Generate accurate subtitles in styles that match your brand identity instantly."
              },
              {
                icon: <Wand2 className="text-purple-500" size={32} />,
                title: "Dynamic Zoom",
                desc: "AI keeps the focus on you with subtle, cinematic zooms and reframing."
              }
            ].map((feature, i) => (
              <div key={i} className="p-8 rounded-2xl bg-slate-50 hover:bg-white hover:shadow-xl transition-all duration-300 border border-slate-100 group">
                <div className="mb-6 p-3 bg-white rounded-xl inline-block shadow-sm group-hover:scale-110 transition-transform duration-300 border border-slate-100">
                  {feature.icon}
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-500 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
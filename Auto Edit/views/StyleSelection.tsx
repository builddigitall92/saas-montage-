import React, { useState } from 'react';
import { Type, Sparkles, CheckCircle2, Music, Scissors, MonitorPlay } from 'lucide-react';
import { Button } from '../components/Button';
import { Steps } from '../components/Steps';
import { EditStyle } from '../types';

interface StyleSelectionProps {
  onNext: (style: EditStyle) => void;
  onBack: () => void;
}

export const StyleSelection: React.FC<StyleSelectionProps> = ({ onNext, onBack }) => {
  const [selected, setSelected] = useState<EditStyle>(EditStyle.SIMPLE);

  return (
    <div className="flex flex-col items-center pt-12 px-4 pb-20 max-w-5xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="font-display text-3xl font-bold text-slate-900 mb-3">Choose your editing style</h2>
        <p className="text-slate-500">Select how much magic you want us to apply.</p>
      </div>

      <Steps currentStep={1} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl mb-10">
        {/* Simple Style Card */}
        <div 
          onClick={() => setSelected(EditStyle.SIMPLE)}
          className={`
            relative p-6 rounded-3xl border-2 cursor-pointer transition-all duration-300 group
            ${selected === EditStyle.SIMPLE 
              ? 'border-brand-500 bg-white shadow-xl shadow-brand-500/10 scale-[1.02]' 
              : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
            }
          `}
        >
          <div className="flex justify-between items-start mb-6">
            <div className={`p-3 rounded-xl ${selected === EditStyle.SIMPLE ? 'bg-brand-100 text-brand-600' : 'bg-slate-100 text-slate-500'}`}>
              <Type size={24} />
            </div>
            {selected === EditStyle.SIMPLE && (
              <div className="text-brand-500 animate-in zoom-in duration-300">
                <CheckCircle2 size={24} fill="currentColor" className="text-white" />
              </div>
            )}
          </div>
          
          <h3 className="font-display text-xl font-bold text-slate-900 mb-2">Clean Cut</h3>
          <p className="text-slate-500 text-sm mb-6 leading-relaxed">
            Perfect for professional updates and tutorials. Focuses on clarity and readability.
          </p>

          <ul className="space-y-3">
            {[
              { icon: Type, text: "Accurate subtitles" },
              { icon: Scissors, text: "Silence removal" },
              { icon: MonitorPlay, text: "1080p Export" }
            ].map((feature, i) => (
              <li key={i} className="flex items-center gap-3 text-sm text-slate-600">
                <feature.icon size={16} className="text-slate-400" />
                {feature.text}
              </li>
            ))}
          </ul>
        </div>

        {/* Advanced Style Card */}
        <div 
          onClick={() => setSelected(EditStyle.ADVANCED)}
          className={`
            relative p-6 rounded-3xl border-2 cursor-pointer transition-all duration-300 group overflow-hidden
            ${selected === EditStyle.ADVANCED 
              ? 'border-blue-500 bg-white shadow-xl shadow-blue-500/10 scale-[1.02]' 
              : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
            }
          `}
        >
          {selected === EditStyle.ADVANCED && (
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-500/20 to-purple-500/20 blur-2xl rounded-bl-full -z-10"></div>
          )}
          
          <div className="flex justify-between items-start mb-6">
            <div className={`p-3 rounded-xl ${selected === EditStyle.ADVANCED ? 'bg-gradient-to-br from-blue-500 to-purple-500 text-white' : 'bg-slate-100 text-slate-500'}`}>
              <Sparkles size={24} />
            </div>
            {selected === EditStyle.ADVANCED && (
              <div className="text-blue-500 animate-in zoom-in duration-300">
                <CheckCircle2 size={24} fill="currentColor" className="text-white" />
              </div>
            )}
          </div>
          
          <h3 className="font-display text-xl font-bold text-slate-900 mb-2">Viral Style</h3>
          <p className="text-slate-500 text-sm mb-6 leading-relaxed">
            Designed for engagement. Ideal for TikTok, Reels, and Shorts.
          </p>

          <ul className="space-y-3">
            {[
              { icon: Type, text: "Animated captions with highlights" },
              { icon: Scissors, text: "Dynamic zooms & cuts" },
              { icon: Music, text: "Smart background music" }
            ].map((feature, i) => (
              <li key={i} className="flex items-center gap-3 text-sm text-slate-600">
                <feature.icon size={16} className={selected === EditStyle.ADVANCED ? "text-blue-500" : "text-slate-400"} />
                {feature.text}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex gap-4 w-full max-w-lg">
        <Button variant="outline" onClick={onBack} className="flex-1">
          Back
        </Button>
        <Button onClick={() => onNext(selected)} className="flex-1">
          Generate Video
        </Button>
      </div>
    </div>
  );
};
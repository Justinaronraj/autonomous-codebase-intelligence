import React, { useEffect, useState } from 'react';
import { Loader2, CheckCircle2, Circle } from 'lucide-react';

const steps = [
    { id: 1, label: 'Cloning repository' },
    { id: 2, label: 'Scanning file structure' },
    { id: 3, label: 'Understanding architecture' },
    { id: 4, label: 'Generating documentation' },
];

const LoadingScreen = () => {
    const [currentStep, setCurrentStep] = useState(0);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        // Simulate progress through steps
        const stepInterval = setInterval(() => {
            setCurrentStep((prev) => {
                if (prev < steps.length - 1) return prev + 1;
                return prev;
            });
        }, 2500); // Advance step every 2.5s

        // Smooth progress bar
        const progressInterval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 95) return 95; // Hold at 95% until complete
                return prev + 1;
            });
        }, 100);

        return () => {
            clearInterval(stepInterval);
            clearInterval(progressInterval);
        };
    }, []);

    return (
        <div className="flex flex-col items-center justify-center mt-16 min-h-[60vh] max-w-2xl mx-auto px-6 w-full animate-fade-in">
            <div className="glass-card w-full p-8 rounded-2xl">
                <div className="flex items-center gap-4 mb-8">
                    <div className="p-3 bg-brand-purple/10 rounded-xl relative">
                        <Loader2 className="w-6 h-6 text-brand-purple animate-spin" />

                    </div>
                    <div>
                        <h2 className="text-xl font-semibold text-slate-100">Analyzing Repository</h2>
                        <p className="text-slate-400 text-sm">Estimated time: ~45 seconds</p>
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full h-2 bg-slate-800 rounded-full mb-8 overflow-hidden">
                    <div
                        className="h-full bg-gradient-to-r from-brand-purple to-violet-400 transition-all duration-300 ease-out"
                        style={{ width: `${progress}%` }}
                    />
                </div>
                <div className="flex justify-end -mt-6 mb-8">
                    <span className="text-sm font-medium text-slate-400">{progress}%</span>
                </div>

                {/* Steps */}
                <div className="space-y-4">
                    {steps.map((step, index) => (
                        <div key={step.id} className="flex items-center gap-3">
                            {index < currentStep ? (
                                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                            ) : index === currentStep ? (
                                <Loader2 className="w-5 h-5 text-brand-purple animate-spin" />
                            ) : (
                                <Circle className="w-5 h-5 text-slate-700" />
                            )}

                            <span className={`text-sm ${index <= currentStep ? 'text-slate-200' : 'text-slate-600'
                                }`}>
                                {step.label}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default LoadingScreen;

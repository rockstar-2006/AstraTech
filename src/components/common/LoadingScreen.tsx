import { useEffect, useState } from 'react';

interface LoadingSpinnerProps {
  text?: string;
}

const LoadingSpinner = ({ text = "Loading..." }: LoadingSpinnerProps) => {
  const [dots, setDots] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => prev.length >= 3 ? '' : prev + '.');
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 bg-background/90 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="text-center space-y-6 animate-bounce-in">
        {/* IEEE Logo Animation */}
        <div className="relative">
          <div className="w-20 h-20 mx-auto bg-gradient-ieee rounded-full flex items-center justify-center animate-pulse-ieee">
            <span className="text-white text-2xl font-bold">IEEE</span>
          </div>
          <div className="absolute inset-0 rounded-full border-4 border-primary/20 animate-spin"></div>
        </div>
        
        {/* Loading Text */}
        <div className="space-y-2">
          <h3 className="text-xl font-semibold text-primary">
            {text}{dots}
          </h3>
          <div className="w-32 h-1 bg-secondary mx-auto rounded-full overflow-hidden">
            <div className="h-full bg-gradient-ieee animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingSpinner;
import { Loader2 } from 'lucide-react';

const LoadingSpinner = ({ size = 6, className = "" }) => {
  return (
    <div 
      className={`flex items-center justify-center py-4 ${className}`}
      data-testid="loading-spinner"
    >
      <Loader2 className={`h-${size} w-${size} animate-spin`} />
    </div>
  );
};

export default LoadingSpinner;
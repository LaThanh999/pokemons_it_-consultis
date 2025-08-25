interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  text?: string;
}

export default function Spinner({ 
  size = 'md', 
  showText = true, 
  text = 'Loading...' 
}: SpinnerProps) {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12'
  };

  const textSizes = {
    sm: 'text-sm',
    md: 'text-lg',
    lg: 'text-xl'
  };

  return (
    <div className="flex items-center justify-center">
      <div className={`animate-spin rounded-full border-b-2 border-blue-600 ${sizeClasses[size]}`}></div>
      {showText && (
        <span className={`ml-3 text-gray-600 dark:text-gray-400 ${textSizes[size]}`}>
          {text}
        </span>
      )}
    </div>
  );
}

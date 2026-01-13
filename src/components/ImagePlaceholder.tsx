interface ImagePlaceholderProps {
  text?: string;
  className?: string;
}

export default function ImagePlaceholder({ 
  text = 'Image', 
  className = '' 
}: ImagePlaceholderProps) {
  return (
    <div className={`bg-gray-300 flex items-center justify-center ${className}`}>
      <span className="text-gray-600">{text}</span>
    </div>
  );
}

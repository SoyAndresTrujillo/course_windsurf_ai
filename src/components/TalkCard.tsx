import { Talk } from '@/types';
import Button from './Button';
import ImagePlaceholder from './ImagePlaceholder';

interface TalkCardProps {
  talk: Talk;
}

export default function TalkCard({ talk }: TalkCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="flex flex-col sm:flex-row">
        <ImagePlaceholder className="w-full sm:w-48 h-48 sm:h-auto shrink-0" text="Talk Thumbnail" />
        <div className="p-6 flex flex-col justify-center">
          <h3 className="text-xl font-bold text-gray-900 mb-3">
            {talk.title}
          </h3>
          <p className="text-gray-700 mb-4">
            {talk.summary}
          </p>
          <Button href={talk.link} variant="secondary" className="px-5 py-2 self-start">
            Ver charla
          </Button>
        </div>
      </div>
    </div>
  );
}

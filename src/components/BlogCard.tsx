import { BlogPost } from '@/types';
import Button from './Button';
import ImagePlaceholder from './ImagePlaceholder';

interface BlogCardProps {
  post: BlogPost;
  variant?: 'default' | 'compact' | 'featured';
}

export default function BlogCard({ post, variant = 'default' }: BlogCardProps) {
  if (variant === 'featured') {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">
          {post.title}
        </h3>
        <p className="text-gray-700 mb-6">
          {post.summary}
        </p>
        <Button href={`/blog/${post.id}`}>
          Leer más
        </Button>
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div className="bg-white rounded-lg shadow-md p-4 flex gap-4 hover:shadow-lg transition-shadow">
        <ImagePlaceholder className="w-24 rounded shrink-0 self-stretch" text="Image" />
        <div className="grow">
          <h4 className="text-lg font-bold text-gray-900 mb-2">
            {post.title}
          </h4>
          <p className="text-gray-600 text-sm mb-3">
            {post.summary}
          </p>
          <Button href={`/blog/${post.id}`} variant="secondary" className="px-4 py-2 text-sm">
            Leer
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <ImagePlaceholder className="w-full h-48" text="Image" />
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-3">
          {post.title}
        </h3>
        <p className="text-gray-600 mb-4">
          {post.summary}
        </p>
        <Button href={`/blog/${post.id}`} variant="secondary" className="px-4 py-2 text-sm">
          Leer
        </Button>
      </div>
    </div>
  );
}

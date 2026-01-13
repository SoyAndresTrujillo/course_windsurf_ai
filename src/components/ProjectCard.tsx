import { Project } from '@/types';
import ImagePlaceholder from './ImagePlaceholder';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <ImagePlaceholder className="w-full h-48" text="Project Image" />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900">
          {project.title}
        </h3>
      </div>
    </div>
  );
}

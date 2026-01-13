import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Button from '@/components/Button';
import ProjectCard from '@/components/ProjectCard';
import TalkCard from '@/components/TalkCard';
import ImagePlaceholder from '@/components/ImagePlaceholder';
import { mockProjects, mockTalks } from '@/lib/data';

export default function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="grow">
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div className="flex justify-center lg:justify-start">
                  <ImagePlaceholder className="w-64 h-64 rounded-2xl overflow-hidden" text="Profile Image" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    About me
                  </h2>
                  <p className="text-gray-700 mb-3">
                    Hello! I&apos;m a passionate developer dedicated to creating innovative and user-friendly web applications.
                  </p>
                  <p className="text-gray-700 mb-3">
                    With expertise in modern technologies, I strive to build solutions that make a difference.
                  </p>
                  <p className="text-gray-700 mb-6">
                    My journey in software development has been driven by curiosity and a constant desire to learn and grow.
                  </p>
                  <Button href="/about#contact">
                    Contactar
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Projects</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {mockProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Talks</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {mockTalks.map((talk) => (
                <TalkCard key={talk.id} talk={talk} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Button from '@/components/Button';
import BlogCard from '@/components/BlogCard';
import ImagePlaceholder from '@/components/ImagePlaceholder';
import { getPosts } from '@/lib/api';

export default async function Home() {
  const posts = await getPosts();
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="grow">
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <ImagePlaceholder className="w-full h-64 lg:h-96 rounded-lg" text="Image Placeholder" />
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  About me
                </h2>
                <p className="text-gray-700 mb-4">
                  Hello! I&apos;m a passionate developer dedicated to creating innovative and user-friendly web applications. 
                  With expertise in modern technologies, I strive to build solutions that make a difference.
                </p>
                <p className="text-gray-700 mb-6">
                  My journey in software development has been driven by curiosity and a constant desire to learn. 
                  I believe in writing clean, maintainable code and following best practices to deliver exceptional results.
                </p>
                <Button href="/about">
                  Ver más
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Blog</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <BlogCard 
                post={{
                  id: 1,
                  title: "Building Modern Web Applications",
                  summary: "Explore the latest trends and techniques in web development. This comprehensive guide covers everything from architecture decisions to deployment strategies, helping you build scalable and maintainable applications that stand the test of time.",
                  thumbnail: "/featured.jpg"
                }}
                variant="featured"
              />

              <div className="space-y-6">
                {posts.map((post) => (
                  <BlogCard key={post.id} post={post} variant="compact" />
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

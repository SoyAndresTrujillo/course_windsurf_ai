import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Button from '@/components/Button';
import BlogCard from '@/components/BlogCard';
import ImagePlaceholder from '@/components/ImagePlaceholder';
import { getPosts } from '@/lib/api';

export default async function Blog() {
  const posts = await getPosts();
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="grow">
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <ImagePlaceholder className="w-full h-64 lg:h-96 rounded-lg" text="Hero Image" />
              <div>
                <h1 className="text-4xl font-bold text-gray-900 mb-4">
                  Building Modern Web Applications
                </h1>
                <p className="text-gray-700 mb-6">
                  Explore the latest trends and techniques in web development. This comprehensive guide covers 
                  everything from architecture decisions to deployment strategies, helping you build scalable 
                  and maintainable applications that stand the test of time.
                </p>
                <Button href="/blog/1">
                  Leer más
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {posts.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

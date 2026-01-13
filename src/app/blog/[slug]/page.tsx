import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BlogCard from '@/components/BlogCard';
import ImagePlaceholder from '@/components/ImagePlaceholder';
import { relatedPosts } from '@/lib/data';

export async function generateStaticParams() {
  return relatedPosts.map((post) => ({
    slug: post.id.toString(),
  }));
}

export async function generateMetadata({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}): Promise<Metadata> {
  const { slug } = await params;
  const postId = parseInt(slug);
  
  if (isNaN(postId)) {
    return {
      title: 'Post no encontrado',
    };
  }
  
  const post = relatedPosts.find(p => p.id === postId);
  
  if (!post) {
    return {
      title: 'Post no encontrado',
    };
  }

  return {
    title: `${post.title} | MyPortfolio`,
    description: post.summary,
  };
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  const postId = parseInt(slug);
  if (isNaN(postId)) {
    notFound();
  }
  
  const currentPost = relatedPosts.find(post => post.id === postId);
  if (!currentPost) {
    notFound();
  }
  
  const otherPosts = relatedPosts.filter(post => post.id !== postId);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="grow">
        <section className="py-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <ImagePlaceholder className="w-full h-64 sm:h-80 lg:h-96 rounded-lg mb-8" text="Hero Image" />

            <div className="mb-8">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                {currentPost.title}
              </h1>
              <p className="text-gray-600 text-sm sm:text-base mb-6">
                Published on {currentPost.date} • {currentPost.readTime}
              </p>
            </div>

            <article className="prose prose-lg max-w-none mb-16">
              <div className="space-y-4 text-gray-700 leading-relaxed">
                {currentPost.content.map((paragraph, index) => (
                  <p key={index}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </article>
          </div>
        </section>

        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">Related Posts</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {otherPosts.map((post) => (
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

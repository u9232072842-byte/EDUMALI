import Image from 'next/image';
import Link from 'next/link';
import { blogPosts } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'Actualités | Edu Mali',
  description: 'Suivez nos dernières actualités, découvrez nos histoires et comprenez notre impact sur l\'éducation au Mali.',
};

export default function BlogPage() {
  return (
    <>
      <section className="bg-secondary py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl font-headline font-bold text-primary">Nos Actualités</h1>
          <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
            Restez informé de nos actions, des progrès de nos projets et des histoires inspirantes de nos communautés.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => {
              const image = PlaceHolderImages.find(img => img.id === post.imageId);
              return (
                <Card key={post.id} className="flex flex-col overflow-hidden group shadow-lg transition-shadow hover:shadow-xl">
                  {image && (
                    <div className="relative h-56 w-full">
                      <Image
                        src={image.imageUrl}
                        alt={post.title}
                        fill
                        className="object-cover"
                        data-ai-hint={image.imageHint}
                      />
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="font-headline text-xl">{post.title}</CardTitle>
                    <CardDescription>{post.date} - par {post.author}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-muted-foreground line-clamp-3">
                      {post.excerpt}
                    </p>
                  </CardContent>
                  <CardFooter>
                    <Button asChild variant="link" className="px-0">
                      <Link href={`/actualites/${post.slug}`}>
                        Lire la suite <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

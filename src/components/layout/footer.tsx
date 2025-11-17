import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { Logo } from '@/components/logo';
import { footerNav } from '@/lib/data';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground border-t">
      <div className="container mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <Logo />
              <span className="text-xl font-bold font-headline">Edu Mali</span>
            </Link>
            <p className="max-w-xs text-sm text-muted-foreground">
              Offrir un avenir meilleur aux enfants du Mali grâce à l'éducation.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-muted-foreground hover:text-primary">
                <Facebook className="h-6 w-6" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary">
                <Twitter className="h-6 w-6" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary">
                <Instagram className="h-6 w-6" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary">
                <Linkedin className="h-6 w-6" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:col-span-2">
            <div>
              <p className="font-semibold font-headline">Navigation</p>
              <nav className="mt-4 space-y-2 text-sm">
                {footerNav.company.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="block text-muted-foreground hover:text-primary"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
            <div>
              <p className="font-semibold font-headline">Légal</p>
              <nav className="mt-4 space-y-2 text-sm">
                {footerNav.legal.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="block text-muted-foreground hover:text-primary"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
            <div className="col-span-full md:col-span-1">
              <p className="font-semibold font-headline">Newsletter</p>
              <p className="mt-4 text-sm text-muted-foreground">Restez informé de nos actions.</p>
              <form className="mt-2 flex gap-2">
                <Input type="email" placeholder="Votre email" className="w-full" />
                <Button type="submit" variant="default">S'inscrire</Button>
              </form>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Edu Mali. Par YATTARA Ousmane tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}

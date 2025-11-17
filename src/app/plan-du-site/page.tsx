import { mainNav } from "@/lib/data";
import { ChevronRight } from "lucide-react";
import Link from 'next/link';

export const metadata = {
  title: "Plan du Site | Edu Mali",
  description: "Retrouvez l'ensemble des pages et la structure de notre site pour une navigation facilitée.",
};

export default function SitemapPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 md:px-6 py-12 md:py-20">
      <header className="mb-8">
        <h1 className="text-4xl font-headline font-bold text-primary">Plan du Site</h1>
        <p className="mt-2 text-lg text-muted-foreground">Trouvez rapidement l'information que vous cherchez.</p>
      </header>
      <div className="space-y-6">
        {mainNav.map(navItem => (
          <div key={navItem.label} className="p-4 border rounded-lg">
            <Link href={navItem.href} className="text-xl font-semibold text-primary hover:underline">
              {navItem.label}
            </Link>
            {navItem.subItems && (
              <ul className="mt-4 pl-6 space-y-2">
                {navItem.subItems.map(subItem => (
                  <li key={subItem.label} className="flex items-center">
                    <ChevronRight className="w-4 h-4 mr-2 text-muted-foreground" />
                    <Link href={subItem.href} className="text-muted-foreground hover:text-primary hover:underline">
                      {subItem.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

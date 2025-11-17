"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Logo } from '@/components/logo';
import { mainNav, type NavItem } from '@/lib/data';
import { cn } from '@/lib/utils';

export function Header() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Logo />
          <span className="font-bold font-headline sm:inline-block">Edu Mali</span>
        </Link>
        
        {/* Mobile Menu */}
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Ouvrir le menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="pr-0">
              <div className="flex items-center justify-between p-4 border-b">
                 <Link href="/" className="flex items-center space-x-2" onClick={() => setIsOpen(false)}>
                    <Logo />
                    <span className="font-bold">Edu Mali</span>
                </Link>
                <SheetClose asChild>
                    <Button variant="ghost" size="icon">
                        <X className="h-6 w-6" />
                        <span className="sr-only">Fermer le menu</span>
                    </Button>
                </SheetClose>
              </div>
              <div className="mt-6 px-2">
                <MobileNav closeSheet={() => setIsOpen(false)} />
              </div>
            </SheetContent>
          </Sheet>
        </div>
        
        {/* Desktop Menu */}
        <nav className="hidden md:flex md:items-center md:gap-6 text-sm">
          {mainNav.map((item) =>
            item.subItems ? (
              <DesktopDropdown key={item.label} item={item} />
            ) : (
              <DesktopLink key={item.label} item={item} />
            )
          )}
        </nav>

        <div className="hidden md:flex items-center justify-end">
            <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Link href="/financement">Faire un don</Link>
            </Button>
        </div>
      </div>
    </header>
  );
}

function DesktopLink({ item }: { item: NavItem }) {
  const pathname = usePathname();
  const isActive = pathname === item.href;
  return (
    <Link
      href={item.href}
      className={cn(
        "transition-colors hover:text-primary",
        isActive ? "text-primary font-semibold" : "text-muted-foreground"
      )}
    >
      {item.label}
    </Link>
  );
}

function DesktopDropdown({ item }: { item: NavItem }) {
    const pathname = usePathname();
    const isParentActive = item.href ? pathname.startsWith(item.href) : false;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className={cn(
            "flex items-center gap-1 transition-colors hover:text-primary px-2",
             isParentActive ? "text-primary font-semibold" : "text-muted-foreground"
        )}>
          {item.label}
          <ChevronDown className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        {item.subItems?.map((subItem) => (
          <DropdownMenuItem key={subItem.label} asChild>
            <Link href={subItem.href}>{subItem.label}</Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}


function MobileNav({ closeSheet }: { closeSheet: () => void }) {
  const pathname = usePathname();

  return (
    <div className="flex flex-col gap-2">
      {mainNav.map((item) =>
        item.subItems ? (
          <Accordion type="single" collapsible className="w-full" key={item.label}>
            <AccordionItem value={item.label} className="border-b-0">
              <AccordionTrigger className="py-3 text-base hover:no-underline">
                {item.label}
              </AccordionTrigger>
              <AccordionContent className="pl-4">
                <div className="flex flex-col gap-1">
                  {item.subItems.map((subItem) => (
                    <Link
                      key={subItem.label}
                      href={subItem.href}
                      onClick={closeSheet}
                      className={cn(
                        "block rounded-md p-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                        pathname === subItem.href && "bg-accent text-accent-foreground"
                      )}
                    >
                      {subItem.label}
                    </Link>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        ) : (
          <Link
            key={item.label}
            href={item.href}
            onClick={closeSheet}
            className={cn(
              "block rounded-md py-3 text-base text-muted-foreground hover:bg-accent hover:text-accent-foreground px-3",
              pathname === item.href && "bg-accent text-accent-foreground"
            )}
          >
            {item.label}
          </Link>
        )
      )}
    </div>
  );
}

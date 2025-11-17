"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const WhatsAppIcon = () => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        className="w-8 h-8"
        fill="white"
    >
        <path d="M16.2 4.6c-6.2 0-11.2 5-11.2 11.2 0 2.1.6 4.1 1.6 5.8l-1.7 6.2 6.4-1.7c1.6.9 3.5 1.5 5.5 1.5h.1c6.2 0 11.2-5 11.2-11.2s-5-11.2-11.2-11.2zm5.8 15.8c-.3.3-.7.5-1.4.5s-1.4-.2-2.8-1-2.6-1.8-4.3-3.9-2.8-3.5-3-3.8c-.2-.3-.9-1.2-.9-2.2s.6-1.5.8-1.7c.2-.2.5-.3.7-.3h.1c.2 0 .4.0.6.0l.1.0c.3.1.7.9 1.9 2.2.3.4.5.7.5 1s.2 1.3 0 1.7c-.2.4-1.5 1.8-1.5 1.8s-.4.4 0 .9c.4.4 1.2 1.4 2.2 2.2 1.1.8 2.1 1.2 2.2 1.2s.9-.7.9-.7l.1-.1s1.1-1.3 1.5-1.5c.4-.2 1.2 0 1.7.2s1.8.8 2.2 1.2c.4 1.2-.3 1.9-1 2.5z" />
    </svg>
);


export function WhatsAppWidget() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.pageYOffset > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', toggleVisibility);

        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const phoneNumber = "+22300000000"; // Remplacez par votre numéro de téléphone
    const whatsappUrl = `https://wa.me/${phoneNumber.replace(/\D/g, '')}`;

    return (
        <Link
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
                "fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white rounded-full p-3 shadow-lg transition-transform duration-300 ease-in-out z-50 flex items-center justify-center",
                isVisible ? "scale-100" : "scale-0"
            )}
            aria-label="Contacter sur WhatsApp"
        >
            <WhatsAppIcon />
        </Link>
    );
}

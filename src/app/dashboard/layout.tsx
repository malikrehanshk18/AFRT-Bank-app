'use client';

import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button"
import { LogOut, Home, Send, Lock } from 'lucide-react';
import Link from 'next/link';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const router = useRouter();

    const handleLogout = async () => {
        // Just clear the cookie on the server side or just redirect for now
        // A proper logout would call an API to clear the cookie
        await fetch('/api/logout', { method: 'POST' });
        router.push('/');
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            {/* Minimalist Header inspired by SBI */}
            <header className="bg-blue-800 text-white shadow-md sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                        <div className="bg-white text-blue-800 font-bold p-1 rounded-sm text-xl tracking-tighter">AFRT</div>
                        <span className="text-xl font-semibold tracking-tight">Bank</span>
                    </div>
                    
                    <nav className="hidden md:flex space-x-6 text-sm font-medium">
                        <Link href="/dashboard" className="hover:text-blue-200 flex items-center gap-1 transition-colors">
                            <Home className="w-4 h-4" /> DASHBOARD
                        </Link>
                        <Link href="/dashboard/transfer" className="hover:text-blue-200 flex items-center gap-1 transition-colors">
                            <Send className="w-4 h-4" /> TRANSFER
                        </Link>
                        <Link href="/dashboard/password-change" className="hover:text-blue-200 flex items-center gap-1 transition-colors">
                            <Lock className="w-4 h-4" /> SECURITY
                        </Link>
                    </nav>

                    <div className="flex items-center gap-4">
                        <Button variant="ghost" className="text-white hover:bg-blue-700 font-semibold" onClick={handleLogout}>
                            <LogOut className="w-4 h-4 mr-2" /> LOGOUT
                        </Button>
                    </div>
                </div>
            </header>

            {/* Mobile Nav */}
            <div className="md:hidden bg-blue-900 text-white flex justify-around py-3 border-t border-blue-800 shadow-inner">
                 <Link href="/dashboard" className="flex flex-col items-center text-[10px] font-bold">
                    <Home className="w-5 h-5 mb-1" /> HOME
                </Link>
                <Link href="/dashboard/transfer" className="flex flex-col items-center text-[10px] font-bold">
                    <Send className="w-5 h-5 mb-1" /> SEND
                </Link>
                <Link href="/dashboard/password-change" className="flex flex-col items-center text-[10px] font-bold">
                    <Lock className="w-5 h-5 mb-1" /> SECURE
                </Link>
            </div>

            <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {children}
            </main>

            <footer className="bg-slate-800 text-slate-400 py-6 border-t border-slate-700">
                <div className="max-w-7xl mx-auto px-4 text-center text-xs space-y-2">
                    <p>© 2026 AFRT Bank. All Rights Reserved. Safe Banking is Happy Banking.</p>
                    <div className="flex justify-center space-x-4">
                        <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
                        <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
                        <span className="hover:text-white cursor-pointer transition-colors">Contact Support</span>
                    </div>
                </div>
            </footer>
        </div>
    );
}

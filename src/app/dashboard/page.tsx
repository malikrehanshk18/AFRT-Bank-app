'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Wallet, ArrowRightLeft, ShieldCheck, Clock, UserCheck } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
    const [user, setUser] = useState<any>(null);
    const [balance, setBalance] = useState<number | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const fetchUserData = async () => {
            try {
                // We'll need a route to get user data from the token
                const res = await fetch('/api/balance');
                if (res.ok) {
                    const data = await res.json();
                    setUser(data);
                    setBalance(data.balance);
                } else {
                    router.push('/');
                }
            } catch (error) {
                console.error('Error fetching dashboard data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchUserData();
    }, [router]);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-[50vh]">
                <div className="animate-spin h-8 w-8 border-4 border-blue-700 border-t-transparent rounded-full"></div>
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-blue-700 to-blue-900 rounded-2xl p-8 text-white shadow-lg overflow-hidden relative">
                <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="text-center md:text-left">
                        <h1 className="text-3xl font-extrabold tracking-tight mb-2">Hello, Welcome {user?.name}!</h1>
                        <p className="text-blue-100 font-medium">Ready for safe and secure banking today?</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 text-center md:text-right min-w-[240px]">
                        <p className="text-sm font-semibold text-blue-100 uppercase tracking-widest mb-1">Total Balance</p>
                        <h2 className="text-4xl font-bold font-mono">₹ {balance?.toLocaleString('en-IN') || '0.00'}</h2>
                    </div>
                </div>
                <div className="absolute top-0 right-0 -mr-16 -mt-16 bg-blue-600 w-64 h-64 rounded-full opacity-20 blur-3xl"></div>
                <div className="absolute bottom-0 left-0 -ml-16 -mb-16 bg-blue-500 w-64 h-64 rounded-full opacity-20 blur-3xl"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Quick Actions */}
                <Link href="/dashboard/transfer" className="group">
                    <Card className="hover:shadow-xl transition-all border-none ring-1 ring-slate-200 group-hover:ring-blue-500 h-full cursor-pointer overflow-hidden">
                        <CardHeader className="bg-blue-50 group-hover:bg-blue-100 transition-colors py-4">
                            <CardTitle className="text-blue-900 text-lg flex items-center gap-2">
                                <ArrowRightLeft className="w-5 h-5" /> Transfer Money
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-4">
                            <CardDescription className="text-slate-600 font-medium leading-relaxed">Send money instantly to any account within AFRT Bank using user email or mobile.</CardDescription>
                        </CardContent>
                    </Card>
                </Link>

                <Link href="/dashboard/password-change" className="group">
                    <Card className="hover:shadow-xl transition-all border-none ring-1 ring-slate-200 group-hover:ring-blue-500 h-full cursor-pointer overflow-hidden">
                        <CardHeader className="bg-emerald-50 group-hover:bg-emerald-100 transition-colors py-4">
                            <CardTitle className="text-emerald-900 text-lg flex items-center gap-2">
                                <ShieldCheck className="w-5 h-5" /> Change Password
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-4">
                            <CardDescription className="text-slate-600 font-medium leading-relaxed">Secure your account by updating your password regularly. Keep your finances safe.</CardDescription>
                        </CardContent>
                    </Card>
                </Link>

                <Card className="bg-slate-50 border-dashed border-2 border-slate-200 shadow-none h-full">
                   <CardHeader className="py-4">
                        <CardTitle className="text-slate-500 text-lg flex items-center gap-2">
                            <Clock className="w-5 h-5" /> Transaction History
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-4 flex items-center justify-center min-h-[100px]">
                        <p className="text-slate-400 text-sm italic font-medium">Coming soon: Detailed transaction logs</p>
                    </CardContent>
                </Card>
            </div>

            {/* Account Information Card */}
             <Card className="shadow-lg border-t-4 border-t-blue-700 bg-white">
                <CardHeader>
                    <CardTitle className="text-blue-900 flex items-center gap-2">
                        <UserCheck className="w-6 h-6" /> Account Overview
                    </CardTitle>
                    <CardDescription className="font-medium text-slate-500">Your registered profile details</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                        <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Full Name</p>
                            <p className="text-slate-800 font-semibold">{user?.name}</p>
                        </div>
                        <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Email ID</p>
                            <p className="text-slate-800 font-semibold">{user?.email}</p>
                        </div>
                        <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Mobile Number</p>
                            <p className="text-slate-800 font-semibold">+91 {user?.mobile}</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"
import { ShieldCheck, Lock, Eye, EyeOff } from 'lucide-react';

export default function PasswordChangePage() {
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });
    const router = useRouter();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (formData.newPassword !== formData.confirmPassword) {
            toast.error('New passwords do not match');
            return;
        }

        setLoading(true);

        try {
            const res = await fetch('/api/change-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    currentPassword: formData.currentPassword,
                    newPassword: formData.newPassword
                }),
            });

            const data = await res.json();

            if (res.ok) {
                toast.success('Password changed successfully!');
                setFormData({ currentPassword: '', newPassword: '', confirmPassword: '' });
                router.push('/dashboard');
            } else {
                toast.error(data.message || 'Password change failed');
            }
        } catch (error) {
            toast.error('An error occurred');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto animate-in slide-in-from-bottom-4 duration-500">
            <Card className="shadow-2xl border-t-4 border-t-emerald-600">
                <CardHeader className="text-center pb-2">
                    <div className="mx-auto bg-emerald-100 p-3 rounded-full w-fit mb-4">
                        <ShieldCheck className="w-8 h-8 text-emerald-600" />
                    </div>
                    <CardTitle className="text-2xl font-bold text-emerald-900">Change Password</CardTitle>
                    <CardDescription className="font-medium text-slate-500">Update your account security credentials</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6 pt-4">
                        <div className="space-y-2">
                            <Label htmlFor="currentPassword" className="text-slate-700 font-bold">Current Password</Label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                <Input 
                                    id="currentPassword" 
                                    name="currentPassword" 
                                    type={showPassword ? "text" : "password"} 
                                    required 
                                    value={formData.currentPassword}
                                    onChange={handleChange} 
                                    className="pl-10 border-slate-300 focus:border-emerald-500 py-6"
                                />
                            </div>
                        </div>
                        
                        <div className="space-y-2">
                            <Label htmlFor="newPassword" className="text-slate-700 font-bold">New Password</Label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                <Input 
                                    id="newPassword" 
                                    name="newPassword" 
                                    type={showPassword ? "text" : "password"} 
                                    required 
                                    value={formData.newPassword}
                                    onChange={handleChange} 
                                    className="pl-10 border-slate-300 focus:border-emerald-500 py-6"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="confirmPassword" className="text-slate-700 font-bold">Confirm New Password</Label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                <Input 
                                    id="confirmPassword" 
                                    name="confirmPassword" 
                                    type={showPassword ? "text" : "password"} 
                                    required 
                                    value={formData.confirmPassword}
                                    onChange={handleChange} 
                                    className="pl-10 border-slate-300 focus:border-emerald-500 py-6"
                                />
                            </div>
                        </div>

                        <div className="flex items-center space-x-2">
                            <Button 
                                type="button" 
                                variant="ghost" 
                                size="sm" 
                                onClick={() => setShowPassword(!showPassword)}
                                className="text-slate-500 hover:text-slate-700 font-medium"
                            >
                                {showPassword ? <EyeOff className="w-4 h-4 mr-2" /> : <Eye className="w-4 h-4 mr-2" />}
                                {showPassword ? 'Hide Passwords' : 'Show Passwords'}
                            </Button>
                        </div>

                        <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-6 text-lg shadow-lg transition-all active:scale-[0.98]" disabled={loading}>
                            {loading ? 'Updating Password...' : 'UPDATE PASSWORD'}
                        </Button>
                    </form>
                </CardContent>
                <CardFooter className="bg-slate-50 border-t border-slate-100 p-4">
                    <p className="text-xs text-slate-500 text-center w-full font-medium">
                        Strong passwords use a mix of letters, numbers, and symbols. Never share your password.
                    </p>
                </CardFooter>
            </Card>
        </div>
    );
}

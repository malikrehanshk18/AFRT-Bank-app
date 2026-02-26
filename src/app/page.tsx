'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"

export default function AuthPage() {
    const [isLogin, setIsLogin] = useState(true);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        mobile: '',
        password: '',
        confirmPassword: '',
        identifier: '' // for login
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            if (isLogin) {
                const res = await fetch('/api/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ identifier: formData.identifier, password: formData.password }),
                });
                const data = await res.json();
                if (res.ok) {
                    toast.success('Login successful!');
                    router.push('/dashboard');
                } else {
                    toast.error(data.message || 'Login failed');
                }
            } else {
                if (formData.password !== formData.confirmPassword) {
                    toast.error('Passwords do not match');
                    setLoading(false);
                    return;
                }
                const res = await fetch('/api/signup', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        name: formData.name,
                        email: formData.email,
                        mobile: formData.mobile,
                        password: formData.password
                    }),
                });
                const data = await res.json();
                if (res.status === 201) {
                    toast.success('Registration successful! Fields pre-filled.');
                    setFormData(prev => ({
                        ...prev,
                        identifier: prev.name || prev.email || prev.mobile
                    }));
                    setIsLogin(true);
                } else {
                    toast.error(data.message || 'Signup failed');
                }
            }
        } catch (error) {
            toast.error('An error occurred');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
            <Card className="w-full max-w-md shadow-lg border-t-4 border-t-blue-700">
                <CardHeader className="text-center space-y-1">
                    <CardTitle className="text-3xl font-extrabold text-blue-900 tracking-tight">AFRT Bank</CardTitle>
                    <CardDescription className="text-slate-500 font-medium">
                        {isLogin ? 'Safe. Secure. Simple.' : 'Open your account today'}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {!isLogin && (
                            <>
                                <div className="space-y-2">
                                    <Label htmlFor="name">User Name / Full Name</Label>
                                    <Input 
                                        id="name" 
                                        name="name" 
                                        placeholder="Enter your username or full name" 
                                        required 
                                        value={formData.name}
                                        onChange={handleChange} 
                                        className="border-slate-300 focus:border-blue-500" 
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email Address</Label>
                                    <Input 
                                        id="email" 
                                        name="email" 
                                        type="email" 
                                        placeholder="john@example.com" 
                                        required 
                                        value={formData.email}
                                        onChange={handleChange} 
                                        className="border-slate-300 focus:border-blue-500" 
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="mobile">Mobile Number</Label>
                                    <Input 
                                        id="mobile" 
                                        name="mobile" 
                                        placeholder="10-digit mobile number" 
                                        required 
                                        value={formData.mobile}
                                        onChange={handleChange} 
                                        className="border-slate-300 focus:border-blue-500" 
                                    />
                                </div>
                            </>
                        )}
                        {isLogin && (
                            <div className="space-y-2">
                                <Label htmlFor="identifier">User Name, Email or Mobile</Label>
                                <Input 
                                    id="identifier" 
                                    name="identifier" 
                                    placeholder="Enter your registered details" 
                                    required 
                                    value={formData.identifier}
                                    onChange={handleChange} 
                                    className="border-slate-300 focus:border-blue-500" 
                                />
                            </div>
                        )}
                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <Input 
                                id="password" 
                                name="password" 
                                type="password" 
                                required 
                                value={formData.password}
                                onChange={handleChange} 
                                className="border-slate-300 focus:border-blue-500" 
                            />
                        </div>
                        {!isLogin && (
                            <div className="space-y-2">
                                <Label htmlFor="confirmPassword">Confirm Password</Label>
                                <Input 
                                    id="confirmPassword" 
                                    name="confirmPassword" 
                                    type="password" 
                                    required 
                                    value={formData.confirmPassword}
                                    onChange={handleChange} 
                                    className="border-slate-300 focus:border-blue-500" 
                                />
                            </div>
                        )}
                        <Button type="submit" className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold py-6 mt-4" disabled={loading}>
                            {loading ? 'Processing...' : (isLogin ? 'SIGN IN' : 'CREATE ACCOUNT')}
                        </Button>
                    </form>
                </CardContent>
                <CardFooter className="justify-center border-t border-slate-100 mt-4 pt-4">
                    <Button variant="link" onClick={() => setIsLogin(!isLogin)} className="text-blue-700 font-medium">
                        {isLogin ? "New to AFRT Bank? Register here" : "Already have an account? Sign in"}
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"
import { ArrowRightLeft, User, IndianRupee } from 'lucide-react';

export default function TransferPage() {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        recipient: '',
        amount: ''
    });
    const router = useRouter();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch('/api/transfer', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    recipientIdentifier: formData.recipient,
                    amount: parseFloat(formData.amount)
                }),
            });

            const data = await res.json();

            if (res.ok) {
                toast.success('Transfer successful!');
                setFormData({ recipient: '', amount: '' });
                router.push('/dashboard');
            } else {
                toast.error(data.message || 'Transfer failed');
            }
        } catch (error) {
            toast.error('An error occurred');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto animate-in slide-in-from-bottom-4 duration-500">
            <Card className="shadow-2xl border-t-4 border-t-blue-700">
                <CardHeader className="text-center pb-2">
                    <div className="mx-auto bg-blue-100 p-3 rounded-full w-fit mb-4">
                        <ArrowRightLeft className="w-8 h-8 text-blue-700" />
                    </div>
                    <CardTitle className="text-2xl font-bold text-blue-900">Transfer Funds</CardTitle>
                    <CardDescription className="font-medium text-slate-500">Quickly send money to any AFRT Bank account</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6 pt-4">
                        <div className="space-y-2">
                            <Label htmlFor="recipient" className="text-slate-700 font-bold">Recipient Email or Mobile</Label>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                <Input 
                                    id="recipient" 
                                    name="recipient" 
                                    placeholder="Enter recipient's registered email or mobile" 
                                    required 
                                    value={formData.recipient}
                                    onChange={handleChange} 
                                    className="pl-10 border-slate-300 focus:border-blue-500 py-6"
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="amount" className="text-slate-700 font-bold">Amount (₹)</Label>
                            <div className="relative">
                                <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                <Input 
                                    id="amount" 
                                    name="amount" 
                                    type="number" 
                                    step="0.01"
                                    min="1"
                                    placeholder="0.00" 
                                    required 
                                    value={formData.amount}
                                    onChange={handleChange} 
                                    className="pl-10 border-slate-300 focus:border-blue-500 py-6 text-lg font-mono"
                                />
                            </div>
                        </div>
                        <Button type="submit" className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-6 text-lg shadow-lg transition-all active:scale-[0.98]" disabled={loading}>
                            {loading ? 'Processing Transfer...' : 'CONFIRM TRANSFER'}
                        </Button>
                    </form>
                </CardContent>
                <CardFooter className="bg-slate-50 border-t border-slate-100 p-4">
                    <p className="text-xs text-slate-500 text-center w-full font-medium">
                        Please verify the recipient details before confirming. Transfers are instant and irreversible.
                    </p>
                </CardFooter>
            </Card>
        </div>
    );
}

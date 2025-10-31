
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Rocket, Bot, Zap, BrainCircuit, CheckCircle2, Search, Workflow, ShieldCheck, LockKeyhole, GanttChartSquare } from 'lucide-react';
import { RoleEvolution } from './role-evolution';

const contactFormSchema = z.object({
  companyName: z.string().min(2, { message: 'Company name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email.' }),
  message: z.string().optional(),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

const stages = [
    {
        icon: Rocket,
        title: 'Stage 1: The Launchpad',
        description: 'We build and deploy a high-converting, custom-branded landing page for your seminar or event in record time. This is your foundation for growth.',
    },
    {
        icon: Bot,
        title: 'Stage 2: The AI Co-Pilot',
        description: 'Evolve your page into a full AI application. We integrate agentic workflows, custom knowledge bases with RAG, and powerful LLMs to create interactive experiences.',
    },
    {
        icon: Zap,
        title: 'Stage 3: The Automation Engine',
        description: 'Connect your AI to your sales and CRM platforms. Automate lead nurturing, schedule follow-ups, and gain deep insights into your pipeline.',
    },
];

const securityStages = [
    {
        icon: ShieldCheck,
        title: 'Secure Foundation',
        description: 'Prevent prompt injection and secure user data from day one. All inputs are sanitized to ensure the integrity of your data and future AI models.',
    },
    {
        icon: LockKeyhole,
        title: 'Data Governance',
        description: 'Implement strict access controls within your RAG pipeline. The AI can only access information that the specific user is authorized to see, preventing internal data leaks.',
    },
    {
        icon: GanttChartSquare,
        title: 'Agentic Auditing',
        description: 'Enforce the Principle of Least Privilege for AI agents and maintain immutable audit trails for every action, ensuring accountability and control.',
    },
]

const features = [
  { icon: BrainCircuit, title: 'Agentic Workflows', description: 'Deploy AI agents that can reason, interact, and perform tasks for you.' },
  { icon: Search, title: 'RAG Pipelines', description: 'Allow your AI to access and reason over your private documents and data.' },
  { icon: Workflow, title: 'Tool & CRM Integration', description: 'Connect seamlessly with the tools you already use, from Salesforce to Slack.' },
];

export default function WhitelabelPage() {
    const { toast } = useToast();
    const [isSubmitted, setIsSubmitted] = useState(false);

    const form = useForm<ContactFormValues>({
        resolver: zodResolver(contactFormSchema),
        defaultValues: {
            companyName: '',
            email: '',
            message: '',
        },
    });

    const onSubmit = (values: ContactFormValues) => {
        console.log('Whitelabel inquiry:', values);
        toast({
            title: 'Inquiry Sent!',
            description: "Thank you for your interest. We'll be in touch shortly.",
        });
        setIsSubmitted(true);
        form.reset();
    };

    return (
        <div className="flex flex-col min-h-screen bg-background text-foreground">
             <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-sm">
                <div className="container mx-auto px-4">
                    <div className="flex h-16 items-center justify-between">
                        <h1 className="text-xl font-bold text-primary font-headline">AI-Powered Growth</h1>
                        <Button variant="ghost" asChild>
                            <a href="/">EcoHome Demo</a>
                        </Button>
                    </div>
                </div>
            </header>

            <main className="flex-grow">
                {/* Hero Section */}
                <section className="py-20 md:py-28 text-center bg-card">
                    <div className="container mx-auto px-4">
                        <h2 className="text-4xl md:text-6xl font-headline font-bold mb-4">From Landing Page to AI Powerhouse</h2>
                        <p className="text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground">
                            We turn your event or product launch into a future-proofed, AI-driven sales engine. Start with a beautiful landing page, and evolve into a fully automated, intelligent platform.
                        </p>
                        <div className="mt-8 flex justify-center gap-4">
                            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
                                Get Started
                            </Button>
                            <Button size="lg" variant="outline" asChild>
                                <Link href="/howitworks">See It In Action</Link>
                            </Button>
                        </div>
                    </div>
                </section>

                {/* Role Evolution Section */}
                <section id="role-evolution" className="py-16 md:py-24">
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-12 md:mb-16">
                            <h3 className="text-3xl md:text-4xl font-headline font-bold">Everyone is an ML Architect</h3>
                            <p className="text-muted-foreground max-w-3xl mx-auto mt-2">
                                AI doesn't replace great people—it gives them superpowers. By learning to think strategically about the data you already have, your existing team can evolve into a force of AI-driven growth.
                            </p>
                        </div>
                        <RoleEvolution />
                    </div>
                </section>

                {/* How It Works Section */}
                <section id="how-it-works" className="py-16 md:py-24 bg-card">
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-12">
                            <h3 className="text-3xl font-headline font-bold">Your Journey to AI Automation</h3>
                            <p className="text-muted-foreground max-w-2xl mx-auto mt-2">A staged process designed for maximum impact with minimum upfront complexity.</p>
                        </div>
                        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                            {stages.map((stage) => (
                                <Card key={stage.title} className="text-center p-6 bg-background border-0 shadow-lg">
                                    <CardHeader className="flex flex-col items-center">
                                        <div className="p-4 bg-primary/20 rounded-full text-primary mb-4">
                                            <stage.icon className="w-8 h-8" />
                                        </div>
                                        <CardTitle className="font-headline text-2xl">{stage.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-muted-foreground">{stage.description}</p>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Security Section */}
                <section id="security" className="py-16 md:py-24">
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-12">
                            <h3 className="text-3xl font-headline font-bold">Security at Every Stage</h3>
                            <p className="text-muted-foreground max-w-2xl mx-auto mt-2">We build responsible, enterprise-ready AI systems with a security-first mindset.</p>
                        </div>
                        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                            {securityStages.map((stage) => (
                                <Card key={stage.title} className="text-center p-6 bg-card border-border/80 shadow-lg">
                                    <CardHeader className="flex flex-col items-center">
                                        <div className="p-4 bg-accent/20 rounded-full text-accent mb-4">
                                            <stage.icon className="w-8 h-8" />
                                        </div>
                                        <CardTitle className="font-headline text-2xl">{stage.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-muted-foreground">{stage.description}</p>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section id="features" className="py-16 md:py-24 bg-card">
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-12">
                            <h3 className="text-3xl font-headline font-bold">Powerful Capabilities</h3>
                            <p className="text-muted-foreground max-w-3xl mx-auto mt-2">
                                Your company is already collecting valuable data; it's just siloed across different departments. Our system teaches your staff how to intuitively apply these hidden assets to RAG and ML concepts, leading to organic innovation and even new ML-powered products.
                            </p>
                        </div>
                        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                            {features.map((feature) => (
                                <div key={feature.title} className="flex items-start gap-4">
                                    <div className="p-3 bg-primary/20 rounded-full text-primary mt-1">
                                        <feature.icon className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-headline font-semibold mb-1">{feature.title}</h4>
                                        <p className="text-muted-foreground">{feature.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Contact Section */}
                <section id="contact" className="py-16 md:py-24 bg-background">
                    <div className="container mx-auto px-4">
                        <div className="max-w-2xl mx-auto">
                            <Card className="p-8 md:p-10 shadow-2xl bg-card">
                                {isSubmitted ? (
                                    <div className="text-center">
                                        <CheckCircle2 className="mx-auto h-16 w-16 text-primary mb-4" />
                                        <h3 className="text-3xl font-headline font-bold mb-2">Thank You!</h3>
                                        <p className="text-muted-foreground">We've received your inquiry and will get back to you within 2 business days.</p>
                                    </div>
                                ) : (
                                    <>
                                        <div className="text-center mb-8">
                                            <h3 className="text-3xl font-headline font-bold mb-2">Ready to Build?</h3>
                                            <p className="text-muted-foreground">Tell us about your project, and we'll be in touch to discuss how we can help you grow.</p>
                                        </div>
                                        <Form {...form}>
                                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                                <FormField
                                                    control={form.control}
                                                    name="companyName"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>Company Name</FormLabel>
                                                            <FormControl><Input placeholder="Your Company Inc." {...field} /></FormControl>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />
                                                <FormField
                                                    control={form.control}
                                                    name="email"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>Work Email</FormLabel>
                                                            <FormControl><Input type="email" placeholder="you@company.com" {...field} /></FormControl>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />
                                                <FormField
                                                    control={form.control}
                                                    name="message"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>Tell us about your project (Optional)</FormLabel>
                                                            <FormControl><Textarea placeholder="We're launching a new product and need a powerful way to generate leads..." {...field} rows={4} /></FormControl>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />
                                                <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" size="lg">
                                                    Request a Consultation
                                                </Button>
                                            </form>
                                        </Form>
                                    </>
                                )}
                            </Card>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="py-6 bg-card">
                <div className="container mx-auto px-4 text-center text-muted-foreground">
                    <p>&copy; {new Date().getFullYear()} AI-Powered Growth. All Rights Reserved.</p>
                </div>
            </footer>
        </div>
    );
}

    
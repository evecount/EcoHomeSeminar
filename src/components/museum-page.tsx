
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { InteractiveTooltip } from './interactive-tooltip';
import { BarChart, Bot, BrainCircuit, CalendarCheck, FileText, GanttChartSquare, Handshake, HeartHandshake, LockKeyhole, ShieldCheck, Sparkles, Target, Trophy, Users, Workflow } from 'lucide-react';

const coreConcepts = [
    {
        icon: BrainCircuit,
        title: 'Every Interaction is Data',
        description: "A webpage isn't static; it's a dynamic data collection tool. Clicks, form entries, and even hesitations are signals that build a rich dataset about user intent and needs.",
    },
    {
        icon: Workflow,
        title: 'Fuel for Two AI Engines',
        description: 'This data powers two systems: Machine Learning (ML) to predict future trends and optimize for them, and Retrieval-Augmented Generation (RAG) to provide deep, contextual insights from your own knowledge base.',
    },
    {
        icon: Users,
        title: 'Empower Your Existing Team',
        description: 'This framework teaches your staff to think strategically about the data they already have, turning them into "ML Architects" who guide the AI and drive innovation from within.',
    },
];

export default function MuseumPage() {
    return (
        <div className="flex flex-col min-h-screen bg-background text-foreground">
             <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-sm">
                <div className="container mx-auto px-4">
                    <div className="flex h-16 items-center justify-between">
                        <h1 className="text-xl font-bold text-primary font-headline">The Grand Idea Museum</h1>
                        <Button variant="ghost" asChild>
                            <Link href="/">Home</Link>
                        </Button>
                    </div>
                </div>
            </header>

            <main className="flex-grow">
                {/* Hero Section */}
                <section className="py-20 md:py-28 text-center bg-card">
                    <div className="container mx-auto px-4">
                        <h2 className="text-4xl md:text-6xl font-headline font-bold mb-4">A Map for Your Next Project</h2>
                        <p className="text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground">
                            This page is a blueprint. It applies our "Grand Idea" to a new, more complex example: a customer acquisition platform for an insurance agency. Use this map to guide your next transformation.
                        </p>
                    </div>
                </section>

                {/* Core Concepts */}
                <section className="py-16 md:py-24">
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-12">
                            <h3 className="text-3xl font-headline font-bold">The Guiding Philosophy</h3>
                             <p className="text-muted-foreground max-w-2xl mx-auto mt-2">Every page is an ML dataset builder. Here are the core principles.</p>
                        </div>
                        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                            {coreConcepts.map((concept) => (
                                <Card key={concept.title} className="text-center p-6 bg-card border-0 shadow-lg">
                                    <CardHeader className="flex flex-col items-center">
                                        <div className="p-4 bg-primary/20 rounded-full text-primary mb-4">
                                            <concept.icon className="w-8 h-8" />
                                        </div>
                                        <CardTitle className="font-headline text-2xl">{concept.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-muted-foreground">{concept.description}</p>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Hypothetical Page Breakdown */}
                <section className="py-16 md:py-24 bg-card">
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-16">
                            <h3 className="text-3xl md:text-4xl font-headline font-bold">Blueprint: The "Inner Circle" Platform</h3>
                            <p className="text-muted-foreground max-w-3xl mx-auto mt-2">
                                Below is a breakdown of a hypothetical insurance agency page. Each section is analyzed to reveal its hidden potential as an ML and RAG data source.
                            </p>
                        </div>

                        <div className="space-y-12 max-w-4xl mx-auto">
                            {/* Section 1: Join the Inner Circle */}
                            <InteractiveTooltip
                                title="Lead Qualification & Personalized Onboarding"
                                icon={Bot}
                                description="The 'Join' form is an entry point for an agentic workflow. An ML model can score the lead based on their provided data (e.g., profession, assets). A high-scoring lead can trigger an immediate, automated alert to a human advisor, while a RAG-powered chatbot could engage other leads with a personalized welcome sequence, referencing relevant articles from your knowledge base."
                            >
                                <Card className="p-6">
                                    <h4 className="font-headline text-2xl mb-2">Section: Join the Inner Circle</h4>
                                    <p className="text-muted-foreground">A premium sign-up form for exclusive access to events and financial advice.</p>
                                </Card>
                            </InteractiveTooltip>

                             {/* Section 2: Financial Goals Profiler */}
                            <InteractiveTooltip
                                title="Needs Analysis & Product Recommendation"
                                icon={Target}
                                description={[
                                    { title: 'Needs Analysis (ML)', description: "User selections ('Retirement', 'Education', 'Legacy') are powerful features for an ML model. This data can predict the user's primary financial needs and automatically segment them into high-potential groups for specific insurance or investment products." },
                                    { title: 'Personalized Content (RAG)', description: "These selections feed a RAG system. When a user checks 'Retirement,' their dashboard could instantly populate with articles and advisor bios specifically related to retirement planning, drawn directly from your company's expert content."}
                                ]}
                            >
                                <Card className="p-6">
                                    <h4 className="font-headline text-2xl mb-2">Section: What are Your Financial Goals?</h4>
                                    <p className="text-muted-foreground">A simple checkbox-based profiler where users select their long-term financial objectives (e.g., Retirement, Education, Legacy Planning).</p>
                                </Card>
                            </InteractiveTooltip>

                            {/* Section 3: Upcoming Events */}
                            <InteractiveTooltip
                                title="Demand Forecasting & Content Strategy"
                                icon={CalendarCheck}
                                description="Tracking which events (e.g., 'Estate Planning 101' vs. 'Early Career Investing') get the most clicks or registrations provides a direct signal of market demand. An ML model can use this data to forecast attendance and suggest future event topics that are likely to be popular. This transforms your event calendar from a schedule into a strategic market research tool."
                            >
                                <Card className="p-6">
                                    <h4 className="font-headline text-2xl mb-2">Section: Exclusive Inner Circle Events</h4>
                                    <p className="text-muted-foreground">A list of upcoming webinars and seminars, each with a 'Register' button.</p>
                                </Card>
                            </InteractiveTooltip>

                            {/* Section 4: Client Success Stories */}
                            <InteractiveTooltip
                                title="Message Optimization & Persona Discovery"
                                icon={Trophy}
                                description="By A/B testing which stories are featured and tracking engagement, an ML Architect can identify which client narratives resonate most. Do stories about 'family protection' outperform 'wealth growth'? This data informs your core marketing message. It also helps build detailed ML-powered client personas, allowing you to tailor your outreach with surgical precision."
                            >
                                <Card className="p-6">
                                    <h4 className="font-headline text-2xl mb-2">Section: Our Member Success Stories</h4>
                                    <p className="text-muted-foreground">A collection of testimonials from satisfied clients.</p>
                                </Card>
                            </InteractiveTooltip>

                             {/* Section 5: Meet The Advisors */}
                            <InteractiveTooltip
                                title="Advisor Matching & Expertise Mapping"
                                icon={Handshake}
                                description="Tracking which advisor profiles are viewed most, especially in conjunction with the Financial Goals Profiler, creates a powerful dataset. An ML model can learn to match new leads with the advisor most likely to meet their needs. This data also feeds a RAG system, enabling questions like, 'Which of our advisors has the most experience with legacy planning for business owners?'"
                            >
                                <Card className="p-6">
                                    <h4 className="font-headline text-2xl mb-2">Section: Meet Your Financial Advisors</h4>
                                    <p className="text-muted-foreground">Profiles of the agency's expert financial advisors, detailing their specialties.</p>
                                </Card>
                            </InteractiveTooltip>

                        </div>
                    </div>
                </section>
            </main>

            <footer className="py-6 bg-background">
                <div className="container mx-auto px-4 text-center text-muted-foreground">
                    <p>&copy; {new Date().getFullYear()} AI-Powered Growth. Use this map wisely.</p>
                </div>
            </footer>
        </div>
    );
}


"use client";

import { useState, useEffect, useRef, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Image from 'next/image';
import { Leaf, Droplets, Sparkles, Home, Baby, PawPrint, Users, CheckCircle2, Mic, Handshake, Zap, Clock, UsersRound, MapPin, Presentation, Coffee, BrainCircuit, Workflow, TestTube2, Search, Link2, MessageSquareQuote, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Skeleton } from '@/components/ui/skeleton';
import { Label } from '@/components/ui/label';
import { getTargetedCopy } from '@/app/actions';
import { useToast } from "@/hooks/use-toast";
import { cn } from '@/lib/utils';
import { HeroGraphic, SpeakerGraphic1, SpeakerGraphic2, SpeakerGraphic3 } from './eco-graphics';
import Link from 'next/link';
import placeholderImages from '@/app/lib/placeholder-images.json';
import { JoinDialog } from './join-dialog';
import { StickyBrochureBanner } from './sticky-brochure-banner';
import { BrochureDialog } from './brochure-dialog';
import { InteractiveTooltip } from './interactive-tooltip';

const registrationFormSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
});

const speakers = [
  {
    name: 'Andrew Wei',
    title: 'Indoor Environment Specialist',
    bio: 'Andrew is a leading consultant on indoor air quality, with over 15 years of experience helping families in Singapore create healthier living spaces.',
    graphic: <SpeakerGraphic1 />,
  },
  {
    name: 'AK',
    title: 'GM, Healthy Homes Pte Ltd',
    bio: 'A consumer electronics industry veteran of 27 years, AK is dedicated to bringing technologies that promote healthier living into everyday homes.',
    graphic: <SpeakerGraphic2 />,
  },
  {
    name: 'Cindy Chia',
    title: 'Home Wellness Advocate',
    bio: 'Cindy specializes in practical, chemical-free home solutions. She provides actionable tips for a purer, healthier lifestyle using everyday technology.',
    graphic: <SpeakerGraphic3 />,
  },
];

const seminarTopics = [
    { icon: Leaf, title: 'Healthier Air', description: 'Techniques to improve indoor air quality and reduce allergens.', href: 'https://www.nea.gov.sg/our-services/pollution-control/air-pollution/indoor-air-quality' },
    { icon: Droplets, title: 'Enriched Water', description: "Discover the benefits of hydrogen-enriched water and how it can contribute to your family's wellness.", href: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5731988/' },
    { icon: Sparkles, title: 'Chemical-Free Cleaning', description: 'Learn to sanitize kitchens and bathrooms with dry steam, eliminating harsh chemicals.', href: 'https://www.straitstimes.com/life/home-design/steam-cleaners-a-breath-of-fresh-air' },
];

const eventDetails = [
  { icon: Clock, label: "Duration", value: "1 Hour", tooltip: {
      title: "A/B Testing & Lead Scoring",
      description: "Is a 1-hour seminar more appealing than 90 minutes? A/B test this simple detail to see what converts better. This data becomes a feature in an ML model to score leads, prioritizing those who match the profile of your ideal attendee.",
      icon: TestTube2,
  } },
  { icon: UsersRound, label: "Speakers", value: "3 Experts" },
  { icon: MapPin, label: "Venue", value: "Central Singapore" },
  { icon: Coffee, label: "Reception", value: "Tea Provided" },
];

const technologies = [
  {
    name: 'Rainbow Cleaning Systems',
    description: 'A unique water-based filtration system that traps dirt and airborne particles, leaving your home environment cleaner and fresher.',
    logo: placeholderImages.sponsor_rainbow,
  },
  {
    name: 'Thermostar',
    description: 'Harness the power of dry steam for deep cleaning and sanitization without any chemical detergents. Ideal for kitchens, bathrooms, and more.',
    logo: placeholderImages.sponsor_thermostar,
  },
  {
    name: 'HH Lifestyle',
    description: 'A curated selection of innovative products and solutions designed to promote a healthier, more sustainable lifestyle for modern families.',
    logo: placeholderImages.sponsor_hhlifestyle,
  }
]

const baseCopy = "Join our free seminar to discover how to transform your home into a healthier, safer, and more sustainable environment. Learn from leading experts about clean air, pure water, and non-toxic materials to enhance your family's well-being and protect the planet.";

type UserProfile = {
  isHomeowner: boolean;
  hasChildren: boolean;
  isExpecting: boolean;
  hasPets: boolean;
}

type DialogMode = 'speaker' | 'partner' | null;

export default function HowItWorksPage() {
  const { toast } = useToast();
  const heroRef = useRef<HTMLDivElement>(null);
  const [isRegistered, setIsRegistered] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [showStickyBanner, setShowStickyBanner] = useState(false);
  const [isBrochureDialogOpen, setIsBrochureDialogOpen] = useState(false);

  const [dialogMode, setDialogMode] = useState<DialogMode>(null);

  const [userProfile, setUserProfile] = useState<UserProfile>({
    isHomeowner: false,
    hasChildren: false,
    isExpecting: false,
    hasPets: false,
  });

  const [seminarCopy, setSeminarCopy] = useState(baseCopy);
  const [isCopyLoading, setIsCopyLoading] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const { bottom } = heroRef.current.getBoundingClientRect();
        setShowStickyBanner(bottom < 0);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const hasProfileSelections = Object.values(userProfile).some(v => v);
    if (!hasProfileSelections) {
      setSeminarCopy(baseCopy);
      return;
    }

    setIsCopyLoading(true);
    startTransition(async () => {
      const result = await getTargetedCopy({ ...userProfile, baseCopy });
      if (result.success && result.data) {
        setSeminarCopy(result.data.targetedCopy);
      } else {
        toast({
          variant: "destructive",
          title: "Error",
          description: result.error,
        });
      }
      setIsCopyLoading(false);
    });
  }, [userProfile, toast]);

  const form = useForm<z.infer<typeof registrationFormSchema>>({
    resolver: zodResolver(registrationFormSchema),
    defaultValues: { name: "", email: "" },
  });

  function onRegisterSubmit(values: z.infer<typeof registrationFormSchema>) {
    // This is a demo page, so we don't submit.
    console.log("Registration form submission prevented on demo page.");
    toast({
      title: "Illustrative Action",
      description: "On a live page, this would register the user.",
    });
  }
  
  const handleProfileChange = (field: keyof UserProfile, checked: boolean) => {
    setUserProfile(prev => ({ ...prev, [field]: checked }));
  };

  const handleInquirySubmit = (values: { name: string; email: string; message: string; }) => {
    console.log(`New inquiry for ${dialogMode}:`, values);
    setDialogMode(null);
    toast({
      title: "Inquiry Sent!",
      description: "Thank you for your interest. We'll be in touch with you shortly.",
    });
  };

  const handleBrochureSubmit = (values: { name: string; email: string }) => {
    console.log("Brochure request:", values);
    setIsBrochureDialogOpen(false);
    toast({
      title: "Thank You!",
      description: "The brochure will be sent to your email address shortly.",
    });
  };

  const personalizationOptions = [
    { id: 'isHomeowner', label: 'Homeowner', icon: Home, field: 'isHomeowner' as keyof UserProfile },
    { id: 'hasChildren', label: 'Have Children', icon: Users, field: 'hasChildren' as keyof UserProfile },
    { id: 'isExpecting', label: 'Expecting', icon: Baby, field: 'isExpecting' as keyof UserProfile },
    { id: 'hasPets', label: 'Have Pets', icon: PawPrint, field: 'hasPets' as keyof UserProfile },
  ];

  return (
    <div className="flex flex-col min-h-screen">
       <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <h1 className="text-xl font-bold text-primary font-headline">EcoHome Seminar SG</h1>
             <Button variant="outline" asChild>
                <Link href="/whitelabel">Your AI Growth Engine &rarr;</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        <section ref={heroRef} id="register" className="py-20 md:py-24 bg-card">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="text-center md:text-left">
                 <div className="md:hidden mb-8">
                  <HeroGraphic />
                </div>
                <h2 className="text-4xl md:text-6xl font-headline font-bold mb-4 text-foreground leading-tight">
                  A Healthier Home for Your Family in Singapore
                </h2>
                <p className="text-lg md:text-xl max-w-2xl mx-auto md:mx-0 text-muted-foreground mb-8">
                  A FREE seminar on simple, effective ways to build a non-toxic and sustainable living environment in SG.
                </p>
              </div>
              <div>
                <InteractiveTooltip
                    title="AI-Powered Lead Capture & CRM Integration"
                    description="This simple form is the start of an automated sales pipeline. Your ML Architect can see how long it takes a user to fill this out, triggering an agentic workflow that qualifies the lead, adds them to your CRM (like Salesforce), and schedules a follow-up, all automatically."
                    icon={Workflow}
                >
                    <Card className="p-8 md:p-10 shadow-2xl">
                        {isRegistered ? (
                          <div className="text-center">
                              <CheckCircle2 className="mx-auto h-16 w-16 text-primary mb-4" />
                              <h3 className="text-3xl font-headline font-bold mb-2">You're Registered!</h3>
                              <p className="text-muted-foreground mb-4">Thank you! We've sent a confirmation to your email. We look forward to seeing you at the seminar!</p>
                              <p className="text-sm text-muted-foreground/80">Date: Saturday, Nov 23, 2024 | 10:00 AM SGT</p>
                          </div>
                        ) : (
                          <>
                            <div className="text-center mb-8">
                              <h3 className="text-3xl font-headline font-bold mb-2">Reserve Your FREE Spot!</h3>
                              <p className="text-muted-foreground">Spaces are limited. A complimentary tea reception will be provided.</p>
                            </div>
                            <Form {...form}>
                              <form onSubmit={form.handleSubmit(onRegisterSubmit)} className="space-y-6">
                                <FormField
                                  control={form.control}
                                  name="name"
                                  render={({ field }) => (
                                    <FormItem>
                                      <FormLabel>Full Name</FormLabel>
                                      <FormControl>
                                        <Input placeholder="Jane Doe" {...field} disabled />
                                      </FormControl>
                                      <FormMessage />
                                    </FormItem>
                                  )}
                                />
                                <FormField
                                  control={form.control}
                                  name="email"
                                  render={({ field }) => (
                                    <FormItem>
                                      <FormLabel>Email Address</FormLabel>
                                      <FormControl>
                                        <Input type="email" placeholder="you@example.com" {...field} disabled />
                                      </FormControl>
                                      <FormMessage />
                                    </FormItem>
                                  )}
                                />
                                 <p className="text-xs text-muted-foreground text-center px-4">
                                    We'll only contact you with essential communications about this one seminar. We will not share or sell your personal information.
                                </p>
                                <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" size="lg" disabled>
                                  Complete Registration
                                </Button>
                              </form>
                            </Form>
                          </>
                        )}
                    </Card>
                </InteractiveTooltip>
              </div>
            </div>
          </div>
        </section>
        
        <section id="event-details" className="bg-primary text-primary-foreground py-12">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {eventDetails.map((detail) => (
                detail.tooltip ? (
                  <InteractiveTooltip
                    key={detail.label}
                    title={detail.tooltip.title}
                    description={detail.tooltip.description}
                    icon={detail.tooltip.icon}
                  >
                    <div className="flex flex-col items-center">
                      <detail.icon className="w-8 h-8 mb-2 opacity-80" />
                      <p className="text-sm uppercase font-bold tracking-wider opacity-80">{detail.label}</p>
                      <p className="text-xl font-headline font-semibold">{detail.value}</p>
                    </div>
                  </InteractiveTooltip>
                ) : (
                  <div key={detail.label} className="flex flex-col items-center">
                    <detail.icon className="w-8 h-8 mb-2 opacity-80" />
                    <p className="text-sm uppercase font-bold tracking-wider opacity-80">{detail.label}</p>
                    <p className="text-xl font-headline font-semibold">{detail.value}</p>
                  </div>
                )
              ))}
            </div>
          </div>
        </section>

        <section id="details" className="py-16 bg-background">
          <div className="container mx-auto px-4">
             <div className="text-center mb-12">
                <h3 className="text-3xl font-headline font-bold mb-2">Get Info Tailored To You</h3>
                <p className="text-muted-foreground max-w-2xl mx-auto">Tell us a bit about yourself to get a personalized overview of what you'll learn.</p>
            </div>
            <InteractiveTooltip
                title="Generative AI & User Personalization"
                description="Each checkbox selection is a direct signal of user intent. An AI can use this data to instantly rewrite the marketing copy below using a Genkit flow, creating a personalized message that resonates with the user's specific life stage (e.g., emphasizing child safety for new parents). This is a simple, powerful example of a RAG pipeline in action."
                icon={BrainCircuit}
            >
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-12">
                  {personalizationOptions.map(({ id, label, icon: Icon, field }) => (
                    <div key={id} className="flex items-center">
                        <Checkbox id={id} onCheckedChange={(checked) => handleProfileChange(field, !!checked)} className="peer hidden" />
                        <Label htmlFor={id} className="flex flex-col items-center justify-center w-full p-4 text-foreground bg-card rounded-lg border-2 border-muted hover:text-accent-foreground hover:bg-accent/20 peer-data-[state=checked]:border-accent peer-data-[state=checked]:text-accent-foreground peer-data-[state=checked]:bg-accent/20 cursor-pointer transition-colors">
                            <Icon className="mb-2 h-8 w-8" />
                            <span className="text-center font-semibold">{label}</span>
                        </Label>
                    </div>
                  ))}
                </div>
            </InteractiveTooltip>
            <div className="max-w-3xl mx-auto text-center">
              <h4 className="text-2xl font-headline font-bold mb-4">Why This Seminar Is For You</h4>
              {isCopyLoading ? (
                <div className="space-y-3">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                </div>
              ) : (
                <p className="text-lg text-muted-foreground whitespace-pre-wrap">{seminarCopy}</p>
              )}
            </div>
          </div>
        </section>
        
        <section id="topics" className="py-16 bg-card">
          <InteractiveTooltip
              title="Content Strategy & Business Development"
              icon={Target}
              description={[
                  {
                      title: "Content Strategy Goldmine (RAG)",
                      description: "By tracking which of these topics receives the most user interaction, the communications team gets a clear, data-driven mandate for their content calendar. The RAG system can be populated with this engagement data, allowing the team to ask, 'What was our most popular educational topic this month?' and use that to generate targeted blog posts, social media campaigns, and newsletters that are guaranteed to resonate."
                  },
                  {
                      title: "Strategic Recruitment & BD Compass (ML)",
                      description: "These topics act as a barometer for market demand. If engagement for 'Chemical-Free Cleaning' spikes, an ML model can correlate this trend with market data, suggesting strategic moves like prioritizing recruitment of experts in dry steam sanitization or seeking partnerships in the eco-friendly cleaning product space. It turns a simple topic list into a strategic compass for the entire organization."
                  }
              ]}
          >
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h3 className="text-3xl font-headline font-bold mb-2">What You'll Learn</h3>
                    <p className="text-muted-foreground max-w-2xl mx-auto">Actionable advice from leading experts in health and sustainability, relevant for Singapore living.</p>
                </div>
                <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {seminarTopics.map((topic) => (
                      <div key={topic.title} className="block text-center p-6 rounded-lg bg-background transition-colors shadow-lg cursor-default">
                          <div className="flex justify-center mb-4">
                              <div className="p-4 bg-primary/20 rounded-full text-primary">
                                  <topic.icon className="w-8 h-8" />
                              </div>
                          </div>
                          <h4 className="text-xl font-headline font-semibold mb-2">{topic.title}</h4>
                          <p className="text-muted-foreground">{topic.description}</p>
                      </div>
                    ))}
                </div>
            </div>
          </InteractiveTooltip>
        </section>

        <section id="speakers" className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-headline font-bold mb-2">Meet Your Experts</h3>
              <p className="text-muted-foreground">Learn from the best in the industry.</p>
            </div>
            <InteractiveTooltip
                title="Messaging Strategy & Content Generation"
                description="This isn't just a gallery; it's a messaging testbed. Your ML Architect can analyze which speaker profiles convert best to inform your core messaging. A RAG pipeline can then use the bios of your most popular experts to generate new, highly-relevant content ideas for blog posts or social media, turning your expert roster into a source of marketing inspiration."
                icon={MessageSquareQuote}
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {speakers.map((speaker) => (
                  <Card key={speaker.name} className="text-center border-2 border-transparent bg-card overflow-hidden">
                    <CardHeader className="p-0">
                      <div className="w-full h-48 flex items-center justify-center bg-primary/10">
                          {speaker.graphic}
                      </div>
                      <div className="p-6">
                          <CardTitle className="font-headline text-2xl">{speaker.name}</CardTitle>
                          <CardDescription className="text-accent font-semibold">{speaker.title}</CardDescription>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{speaker.bio}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </InteractiveTooltip>
          </div>
        </section>

        <section id="technologies" className="py-16 bg-card">
          <div className="container mx-auto px-4">
            <InteractiveTooltip
              title="Product & Service Validation Engine"
              description="This section acts as a live research panel for your business. Your ML Architect can A/B test different products to gauge audience interest before a full launch. Clicks and interactions feed an ML model that predicts product-market fit, enabling agile, data-driven decisions and turning your landing page into an engine for innovation."
              icon={TestTube2}
            >
              <div>
                <div className="text-center mb-12">
                  <div className="inline-block bg-primary/20 text-primary p-3 rounded-full mb-4">
                      <Zap className="w-8 h-8" />
                  </div>
                  <h3 className="text-3xl font-headline font-bold mb-2">Featured Technologies</h3>
                  <p className="text-muted-foreground max-w-2xl mx-auto">Discover the innovative systems our experts will be demonstrating.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {technologies.map((tech) => (
                    <Card key={tech.name} className="flex flex-col text-center bg-background p-6">
                      <CardHeader className="p-0">
                          <div className="relative h-24 mb-4 w-full">
                            <Image
                                src={tech.logo.src}
                                alt={`${tech.name} logo`}
                                fill
                                style={{ objectFit: 'contain' }}
                                data-ai-hint={tech.logo.hint}
                                sizes="(max-width: 768px) 100vw, 33vw"
                            />
                          </div>
                          <CardTitle className="font-headline text-xl mb-2">{tech.name}</CardTitle>
                      </CardHeader>
                      <CardContent className="p-0 flex-grow">
                        <p className="text-muted-foreground">{tech.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </InteractiveTooltip>
          </div>
        </section>

        <section id="join" className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-headline font-bold mb-2">Join Our Stage</h3>
              <p className="text-muted-foreground max-w-2xl mx-auto">Are you a service-based expert in Singapore ready to share your knowledge? We're looking for speakers and partners.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <InteractiveTooltip
                title="Speaker Applications as Market Research"
                description="This isn't just a form; it's a data goldmine. Applications from experts reveal industry trends and help you discover future brand ambassadors. Your ML Architect can analyze this data, enriching your knowledge base (RAG) and identifying high-value partners (ML), turning a simple form into a powerful market research tool."
                icon={Search}
              >
                <Card className="p-8 flex flex-col items-start text-left">
                  <div className="p-3 bg-accent/20 rounded-full text-accent mb-4">
                      <Mic className="w-8 h-8" />
                  </div>
                  <h4 className="text-2xl font-headline font-bold mb-2">Apply as a Speaker</h4>
                  <p className="text-muted-foreground mb-4 flex-grow">Share your expertise with an engaged audience of homeowners, parents, and pet owners looking to create healthier living environments.</p>
                  <Button variant="outline" disabled>Learn More &rarr;</Button>
                </Card>
              </InteractiveTooltip>
              <InteractiveTooltip
                title="Partnership Inquiries as Ecosystem Mapping"
                description="This form is a listening post for your market ecosystem. Each inquiry provides data to map your competitive landscape and identify strategic alliances. An ML model can even score partnership potential, allowing your team to focus on the highest-value opportunities first. It's how I help turn your website into a strategic asset."
                icon={Link2}
              >
                <Card className="p-8 flex flex-col items-start text-left">
                  <div className="p-3 bg-primary/20 rounded-full text-primary mb-4">
                      <Handshake className="w-8 h-8" />
                  </div>
                  <h4 className="text-2xl font-headline font-bold mb-2">Become a Partner</h4>
                  <p className="text-muted-foreground mb-4 flex-grow">Align your brand with health, sustainability, and family wellness. Connect with a dedicated community in Singapore and showcase your products or services.</p>
                  <Button variant="outline" disabled>Contact Us &rarr;</Button>
                </Card>
              </InteractiveTooltip>
            </div>
          </div>
        </section>

      </main>

      <JoinDialog
        mode={dialogMode}
        open={false}
        onOpenChange={() => {}}
        onSubmit={handleInquirySubmit}
      />

      <BrochureDialog
        open={isBrochureDialogOpen}
        onOpenChange={setIsBrochureDialogOpen}
        onSubmit={handleBrochureSubmit}
      />

      <StickyBrochureBanner
        show={showStickyBanner}
        onOpenDialog={() => {
            toast({
                title: "Illustrative Action",
                description: "On a live page, this would open a brochure download form.",
            });
        }}
      />

      <footer className="py-6 bg-background">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} EcoHome Seminar. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}

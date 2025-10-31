
"use client";

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';
import { Briefcase, Target, LineChart, Users, ShoppingCart, Settings } from 'lucide-react';
import { type LucideIcon } from 'lucide-react';

interface Role {
  icon: LucideIcon;
  traditional: string;
  evolved: string;
  description: string;
}

const roles: Role[] = [
  {
    icon: Target,
    traditional: 'Marketing Manager',
    evolved: 'Content Strategy Architect',
    description: 'Uses audience engagement data to build hyper-targeted content.',
  },
  {
    icon: LineChart,
    traditional: 'Sales Manager',
    evolved: 'Pipeline ML Architect',
    description: 'Builds models to predict lead quality and automate outreach.',
  },
  {
    icon: Briefcase,
    traditional: 'Business Analyst',
    evolved: 'Market Insights Architect',
    description: 'Mines competitor and customer data to predict market shifts.',
  },
  {
    icon: Users,
    traditional: 'HR Manager',
    evolved: 'Talent & Trend Architect',
    description: 'Analyzes skill trends to guide strategic hiring and team growth.',
  },
  {
    icon: ShoppingCart,
    traditional: 'Product Manager',
    evolved: 'Product Validation Architect',
    description: 'Uses live user data to A/B test features and predict product-market fit.',
  },
  {
    icon: Settings,
    traditional: 'Operations Manager',
    evolved: 'Efficiency ML Architect',
    description: 'Models internal workflows to identify and eliminate bottlenecks.',
  },
];

export function RoleEvolution() {
  const [activeRoleIndex, setActiveRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveRoleIndex((prevIndex) => (prevIndex + 1) % 2);
    }, 4000); // Change role every 4 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
      {roles.map((role, index) => (
        <Card
          key={index}
          className="p-4 sm:p-6 bg-card border-border/80 shadow-md flex flex-col justify-center items-center text-center overflow-hidden h-48 sm:h-56"
        >
          <role.icon className="w-8 h-8 sm:w-10 sm:h-10 text-primary mb-3 sm:mb-4" />
          <div className="relative w-full h-24 sm:h-28 flex items-center justify-center">
            {/* Traditional Role */}
            <div
              className={cn(
                "absolute transition-all duration-500 ease-in-out w-full",
                activeRoleIndex === 0
                  ? "opacity-100 transform-none"
                  : "opacity-0 -translate-y-6"
              )}
            >
              <h3 className="font-bold text-lg sm:text-xl font-headline text-foreground">
                {role.traditional}
              </h3>
            </div>

            {/* Evolved Role */}
            <div
              className={cn(
                "absolute transition-all duration-500 ease-in-out w-full",
                activeRoleIndex === 1
                  ? "opacity-100 transform-none"
                  : "opacity-0 translate-y-6"
              )}
            >
              <h3 className="font-bold text-lg sm:text-xl font-headline text-accent-foreground">
                {role.evolved}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1 px-2">
                {role.description}
              </p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}

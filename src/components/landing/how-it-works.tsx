import { FilePlus2, Telescope, BotMessageSquare } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const steps = [
  {
    name: '1. Log Your Meals',
    description: 'Quickly add what your household eats for breakfast, lunch, and dinner. The more you track, the smarter it gets.',
    icon: FilePlus2,
  },
  {
    name: '2. Discover Patterns',
    description: 'MealFlow analyzes your entries to learn your family’s preferences, favorite ingredients, and eating schedules.',
    icon: Telescope,
  },
  {
    name: '3. Get Smart Suggestions',
    description: 'Receive personalized recipe ideas and meal plans that fit your lifestyle, save you time, and delight your family.',
    icon: BotMessageSquare,
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 sm:py-32 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            As easy as 1, 2, 3
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Transform your meal planning from a daily chore into a delightful discovery process.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-3 lg:gap-y-16">
            {steps.map((step) => (
              <div key={step.name} className="flex flex-col">
                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-foreground">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <step.icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  {step.name}
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-muted-foreground">
                  <p className="flex-auto">{step.description}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

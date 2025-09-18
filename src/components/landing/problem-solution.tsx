import { Clock, Lightbulb, ClipboardList } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const features = [
  {
    name: 'Track Meals',
    description: 'Easily log breakfast, lunch, and dinner to build a clear picture of your household\'s eating habits.',
    icon: ClipboardList,
  },
  {
    name: 'Smart Suggestions',
    description: 'Get intelligent meal ideas based on past patterns, saving you from the daily "what to cook" dilemma.',
    icon: Lightbulb,
  },
  {
    name: 'Save Time',
    description: 'Automate your meal planning process and free up valuable time for what truly matters.',
    icon: Clock,
  },
];

export default function ProblemSolution() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Meal planning shouldn’t be a daily struggle.
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Cooking for a household can be chaotic. MealFlow brings order to the chaos by learning what your family loves to eat and helping you effortlessly plan your week.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.name} className="flex flex-col items-center text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <feature.icon className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <CardTitle className="font-headline text-xl">{feature.name}</CardTitle>
                  <CardDescription className="mt-2 text-base leading-7">{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

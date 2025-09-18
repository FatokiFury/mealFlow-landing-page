'use client';

import {
  PersonalizedRecipeSuggestionsInput,
  PersonalizedRecipeSuggestionsOutput,
  personalizedRecipeSuggestions,
} from '@/ai/flows/personalized-recipe-suggestions';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

const formSchema = z.object({
  availableIngredients: z
    .string()
    .min(3, 'Please list at least one ingredient.'),
  dietaryRestrictions: z.string().optional(),
  pastMealPatterns: z
    .string()
    .min(10, 'Please describe your meal patterns a bit more.'),
});

export default function RecipeGenerator() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] =
    useState<PersonalizedRecipeSuggestionsOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      availableIngredients: 'Chicken breast, broccoli, rice',
      dietaryRestrictions: 'Lactose intolerant',
      pastMealPatterns:
        'We eat a lot of chicken and fish. We enjoy spicy food but try to eat healthy during the week. We have pasta about once a week.',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);

    try {
      const output = await personalizedRecipeSuggestions(
        values as PersonalizedRecipeSuggestionsInput
      );
      setResult(output);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'An error occurred.',
        description:
          'Could not generate recipes. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="bg-secondary/50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Discover Your Next Favorite Meal
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Let our AI assistant whip up some personalized recipe ideas based on
            what you have on hand and what your family loves to eat.
          </p>
        </div>

        <Card className="mx-auto mt-16 max-w-4xl">
          <CardHeader>
            <CardTitle>Personalized Recipe Generator</CardTitle>
            <CardDescription>
              Fill out the details below to get started.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-8"
              >
                <FormField
                  control={form.control}
                  name="availableIngredients"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Available Ingredients</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g., chicken, tomatoes, pasta"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        List ingredients you have, separated by commas.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="dietaryRestrictions"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Dietary Restrictions</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g., vegetarian, gluten-free"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        List any dietary needs or preferences.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="pastMealPatterns"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Meal Habits & Preferences</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Describe what your household typically eats..."
                          className="resize-none"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        The more detail, the better the suggestions!
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={loading} className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90">
                  {loading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Sparkles className="mr-2 h-4 w-4" />
                  )}
                  Generate Recipes
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        {loading && (
          <div className="mt-10 text-center">
            <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
            <p className="mt-2 text-muted-foreground">
              Generating your personalized recipes...
            </p>
          </div>
        )}

        {result && (
          <div className="mx-auto mt-16 max-w-4xl">
            <h3 className="text-center font-headline text-2xl font-bold text-foreground">
              Your Suggested Recipes
            </h3>
            <div className="mt-8 grid gap-8 md:grid-cols-1">
              {result.recipes.map((recipe, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle>{recipe.name}</CardTitle>
                    <CardDescription className="!mt-4 italic">
                      {recipe.reason}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold">Ingredients:</h4>
                      <p className="text-muted-foreground">
                        {recipe.ingredients}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold">Instructions:</h4>
                      <p className="whitespace-pre-line text-muted-foreground">
                        {recipe.instructions}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

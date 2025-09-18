import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

const testimonials = [
  {
    body: 'MealFlow has been a game-changer for our family. I used to spend hours figuring out what to cook. Now, I get great suggestions and have more time to spend with my kids.',
    author: {
      name: 'Sarah L.',
      handle: 'Happy Mom',
      imageId: 'testimonial-1',
    },
  },
  {
    body: 'As someone who is not a confident cook, the smart suggestions are a lifesaver. The app learns what we like and gives me simple, delicious recipes I can actually make!',
    author: {
      name: 'David R.',
      handle: 'Newbie Cook',
      imageId: 'testimonial-2',
    },
  },
  {
    body: "I love that MealFlow helps us reduce food waste. By suggesting recipes with ingredients I already have, we're saving money and eating better. It's a win-win.",
    author: {
      name: 'Jessica M.',
      handle: 'Eco-conscious Eater',
      imageId: 'testimonial-3',
    },
  },
  {
    body: 'This app is brilliant! It took the stress out of my weekly meal prep. The recipes are easy to follow and my family has loved everything I’ve made so far.',
    author: {
      name: 'Michael B.',
      handle: 'Weekend Chef',
      imageId: 'testimonial-4',
    },
  },
];

export default function Testimonials() {
  const getImage = (id: string) => PlaceHolderImages.find((img) => img.id === id);

  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Built for real households, by food lovers
          </h2>
          <p className="mt-2 text-lg leading-8 text-muted-foreground">
            MealFlow is developed by KodeHaus with love, for families who want to bring joy back to the dinner table.
          </p>
        </div>
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mx-0 lg:max-w-none"
        >
          <CarouselContent>
            {testimonials.map((testimonial) => {
              const image = getImage(testimonial.author.imageId);
              return (
                <CarouselItem key={testimonial.author.handle} className="lg:basis-1/3">
                  <div className="p-1">
                    <Card className="h-full">
                      <CardContent className="pt-6 h-full flex flex-col justify-between">
                        <blockquote className="text-muted-foreground">“{testimonial.body}”</blockquote>
                        <figcaption className="mt-6 flex items-center gap-x-4">
                          {image && (
                            <Image
                              className="h-10 w-10 rounded-full bg-gray-50 object-cover"
                              src={image.imageUrl}
                              alt={image.description}
                              width={40}
                              height={40}
                              data-ai-hint={image.imageHint}
                            />
                          )}
                          <div>
                            <div className="font-semibold">{testimonial.author.name}</div>
                            <div className="text-muted-foreground">{`${testimonial.author.handle}`}</div>
                          </div>
                        </figcaption>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}

import { CheckCircle } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const features = [
  'Morning & night meal tracking',
  'Pattern learning & smart suggestions',
  'Healthier alternatives & new recipe ideas',
  'Shared household access (coming soon)',
];

export default function FeatureList() {
  const featureImage = PlaceHolderImages.find(
    (img) => img.id === 'feature-list-image'
  );

  return (
    <section id="features" className="bg-card py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2">
          <div className="lg:pr-8 lg:pt-4">
            <div className="lg:max-w-lg">
              <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Everything you need for stress-free meal planning
              </h2>
              <ul role="list" className="mt-8 space-y-4 text-lg leading-6 text-muted-foreground">
                {features.map((feature) => (
                  <li key={feature} className="flex items-start gap-x-3">
                    <CheckCircle
                      className="mt-1 h-5 w-5 flex-none text-primary"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="flex items-center justify-center">
            {featureImage && (
              <Image
                src={featureImage.imageUrl}
                alt={featureImage.description}
                className="w-[48rem] max-w-none rounded-xl shadow-xl ring-1 ring-gray-400/10 sm:w-[57rem] md:-ml-4 lg:-ml-0"
                width={600}
                height={400}
                data-ai-hint={featureImage.imageHint}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

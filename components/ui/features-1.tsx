import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Settings2, Sparkles, Zap } from 'lucide-react'
import { ReactNode } from 'react'

export interface FeatureItem {
  icon?: ReactNode;
  title: string;
  description: string;
}

export interface FeaturesProps {
  title?: string;
  description?: string;
  items?: FeatureItem[];
  className?: string;
}

export function Features({ title, description, items, className }: FeaturesProps = {}) {
  const displayTitle = title ?? "Built to cover your needs";
  const displayDesc = description ?? "Libero sapiente aliquam quibusdam aspernatur, praesentium iusto repellendus.";

  const defaultItems: FeatureItem[] = [
    {
      icon: <Zap className="size-6" aria-hidden />,
      title: "Customizable",
      description: "Extensive customization options, allowing you to tailor every aspect to meet your specific needs.",
    },
    {
      icon: <Settings2 className="size-6" aria-hidden />,
      title: "You have full control",
      description: "From design elements to functionality, you have complete control to create a unique and personalized experience.",
    },
    {
      icon: <Sparkles className="size-6" aria-hidden />,
      title: "Powered By AI",
      description: "Elements to functionality, you have complete control to create a unique experience.",
    },
  ];

  const displayItems = items && items.length > 0 ? items : defaultItems;

  return (
    <section className={`bg-zinc-50 py-16 md:py-32 dark:bg-transparent ${className ?? ''}`}>
      <div className="@container mx-auto max-w-5xl px-6">
        <div className="text-center">
          <h2 className="text-balance text-4xl font-semibold lg:text-5xl">{displayTitle}</h2>
          <p className="mt-4">{displayDesc}</p>
        </div>
        <div className="@min-4xl:max-w-full @min-4xl:grid-cols-3 mx-auto mt-8 grid max-w-sm md:max-w-full md:grid-cols-3 gap-6 *:text-center md:mt-16">
          {displayItems.map((item, idx) => (
            <Card key={idx} className="group shadow-black-950/5">
              <CardHeader className="pb-3">
                <CardDecorator>
                  {item.icon}
                </CardDecorator>

                <h3 className="mt-6 font-medium">{item.title}</h3>
              </CardHeader>

              <CardContent>
                <p className="text-sm">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export const CardDecorator = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div aria-hidden className={`relative mx-auto size-20 [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] ${className ?? ''}`}>
    <div className="absolute inset-0 [--border:black] dark:[--border:white] bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:16px_16px] opacity-15"/>
    <div className="absolute inset-0 m-auto flex size-10 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] text-[var(--text-primary)] shadow-sm">{children}</div>
  </div>
)

export default Features;

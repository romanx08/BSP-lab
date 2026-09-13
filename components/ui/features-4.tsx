import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Activity, HeartPulse, Sparkles } from 'lucide-react';
import React, { ReactNode } from 'react';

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

export const CardDecorator = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div aria-hidden className={`relative mx-auto size-20 [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] ${className ?? ''}`}>
    <div className="absolute inset-0 [--border:black] dark:[--border:white] bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:16px_16px] opacity-15" />
    <div className="absolute inset-0 m-auto flex size-10 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] text-[var(--text-primary)] shadow-sm">{children}</div>
  </div>
);

export function Features4({ title, description, items, className }: FeaturesProps = {}) {
  const defaultItems: FeatureItem[] = [
    {
      icon: <Activity className="size-5 text-[var(--text-primary)]" strokeWidth={2} aria-hidden />,
      title: 'Sleep & Acoustic Diagnostics',
      description: 'Screening obstructive sleep apnea through non-contact acoustic analysis of nocturnal breathing sounds.',
    },
    {
      icon: <HeartPulse className="size-5 text-[var(--text-primary)]" strokeWidth={2} aria-hidden />,
      title: 'Cardiac & Voice Biomarkers',
      description: 'Decoding ECG waveforms and speech phonation patterns to detect heart failure and neurological conditions early.',
    },
    {
      icon: <Sparkles className="size-5 text-[var(--text-primary)]" strokeWidth={2} aria-hidden />,
      title: 'Powered By AI & Sensing',
      description: 'Continuous, touchless vital sign tracking using ambient radar and optical sensors without wearable attachments.',
    },
  ];

  const displayItems = items && items.length > 0 ? items : defaultItems;

  return (
    <div id="features-4" className={`features-4 w-full max-w-4xl mx-auto flex flex-col items-center justify-center ${className ?? ''}`}>
      {title && (
        <div className="text-center mb-20 sm:mb-28 md:mb-36 lg:mb-40 flex flex-col items-center justify-center w-full">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[var(--text-primary)] leading-[120%] mb-10 sm:mb-14 md:mb-16 text-center">
            {title}
          </h2>
          {description && (
            <p className="text-[var(--text-secondary)] text-sm sm:text-base md:text-[17px] max-w-2xl mx-auto leading-relaxed text-center">
              {description}
            </p>
          )}
        </div>
      )}

      {/* Horizontally centered 3-column grid with balanced icon-to-text spacing */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 w-full items-stretch justify-center text-center mt-6 sm:mt-10 md:mt-14 mb-16 sm:mb-24">
        {displayItems.map((item, idx) => (
          <Card
            key={idx}
            className="features-4-card group flex flex-col justify-between rounded-2xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-7 sm:px-8 py-10 sm:py-12 md:py-14 text-center shadow-xs hover:border-[var(--border-strong)] transition-all duration-200 h-full mx-auto w-full"
          >
            <CardHeader className="p-0 pb-4 flex flex-col items-center text-center w-full">
              <CardDecorator className="mb-6 sm:mb-7">
                {item.icon}
              </CardDecorator>

              <h3 className="font-semibold text-base sm:text-[17px] text-[var(--text-primary)] tracking-tight mb-3 sm:mb-4">
                {item.title}
              </h3>
            </CardHeader>

            <CardContent className="p-0 pb-2 sm:pb-4 flex-1 flex items-center justify-center w-full">
              <p className="text-xs sm:text-[13px] text-[var(--text-secondary)] leading-relaxed max-w-[270px] mx-auto">
                {item.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default Features4;

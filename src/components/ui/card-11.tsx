import React from 'react';
import { motion } from 'framer-motion';

// --- TYPE DEFINITIONS ---
// Defines the shape of a single news item object
export interface NewsItem {
  id: string | number;
  imageUrl?: string;
  title: string;
  date: string;
  source: string;
  href: string;
}

// Defines the props for the main component
export interface LatestNewsCardProps {
  /** The main title for the card, e.g., "Latest News" */
  title: string;
  /** The text for the "View All" link */
  viewAllText?: string;
  /** The URL for the "View All" link */
  viewAllHref?: string;
  /** Optional custom handler for the "View All" link/button */
  onViewAll?: () => void;
  /** When true or when borderless is desired, removes card borders and card background */
  borderless?: boolean;
  /** Optional additional class names */
  className?: string;
  /** An array of news items to display */
  newsItems: NewsItem[];
}

// --- FRAMER MOTION VARIANTS ---
// Animation variants for the list container to stagger children
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

// Animation variants for each list item
const itemVariants = {
  hidden: { y: 15, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 12,
    },
  },
};

/**
 * A responsive and theme-adaptive component to display a list of news articles.
 * Includes animations for item loading. Supports borderless mode and optional imagery.
 */
export const LatestNewsCard: React.FC<LatestNewsCardProps> = ({
  title,
  viewAllText = 'View all',
  viewAllHref = '#',
  onViewAll,
  borderless = true,
  className = '',
  newsItems,
}) => {
  const containerClasses = borderless
    ? `w-full text-card-foreground ${className}`.trim()
    : `w-full max-w-md rounded-xl border bg-card p-6 text-card-foreground shadow-sm ${className}`.trim();

  return (
    <div className={containerClasses}>
      {/* Card Header */}
      <div className="mb-4 flex items-center justify-between pb-2 border-b border-[var(--border-color)]">
        <h2 className="text-lg font-medium text-[var(--text-primary)]">{title}</h2>
        {onViewAll ? (
          <button
            type="button"
            onClick={onViewAll}
            className="text-xs font-mono text-[#6F9CAF] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            aria-label={`View all for ${title}`}
          >
            {viewAllText} &rarr;
          </button>
        ) : (
          <a
            href={viewAllHref}
            className="text-xs font-mono text-[#6F9CAF] hover:text-[var(--text-primary)] transition-colors"
            aria-label={`View all for ${title}`}
          >
            {viewAllText} &rarr;
          </a>
        )}
      </div>

      {/* News List */}
      <motion.ul
        className="space-y-2"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        aria-label={`${title} list`}
      >
        {newsItems.map((item) => (
          <motion.li key={item.id} variants={itemVariants}>
            <a
              href={item.href}
              target={item.href.startsWith('http') ? '_blank' : '_self'}
              rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="group flex items-start gap-3 rounded-lg p-3 -mx-3 transition-colors hover:bg-[rgba(111,156,175,0.08)]"
            >
              {item.imageUrl && (
                <img
                  src={item.imageUrl}
                  alt={`Image for ${item.title}`}
                  className="h-16 w-16 flex-shrink-0 rounded-md object-cover"
                />
              )}
              <div className="flex-grow">
                <h3 className="font-normal text-[15px] leading-snug text-[var(--text-primary)] group-hover:text-[#6F9CAF] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs text-[var(--text-muted)] font-mono">
                  {item.date} &bull; {item.source}
                </p>
              </div>
            </a>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  );
};

"use client";
import React, { useState } from 'react';
import { cn } from '@/lib/utils';

// Define the type for a single category item
export interface Category {
  id: string | number;
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  onClick?: () => void;
  href?: string;
  featured?: boolean;
}

// Define the props for the CategoryList component
export interface CategoryListProps {
  title?: string;
  subtitle?: string;
  categories: Category[];
  headerIcon?: React.ReactNode;
  className?: string;
  containerClassName?: string;
  headerAlign?: 'center' | 'left';
  showHeader?: boolean;
}

export const CategoryList = ({
  title,
  subtitle,
  categories,
  headerIcon,
  className,
  containerClassName,
  headerAlign = 'left',
  showHeader = true,
}: CategoryListProps) => {
  const [hoveredItem, setHoveredItem] = useState<string | number | null>(null);

  const handleItemClick = (category: Category) => {
    if (category.onClick) {
      category.onClick();
    } else if (category.href) {
      window.open(category.href, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className={cn("w-full bg-background text-foreground", className)}>
      <div className={cn("max-w-5xl mx-auto w-full", containerClassName)}>
        {/* Header Section */}
        {showHeader && (title || subtitle) && (
          <div className={cn(
            "mb-8 md:mb-10",
            headerAlign === 'center' ? "text-center" : "text-left"
          )}>
            {headerIcon && (
              <div className={cn(
                "inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-primary/80 to-primary mb-5 text-primary-foreground shadow-sm",
                headerAlign === 'center' ? "mx-auto" : ""
              )}>
                {headerIcon}
              </div>
            )}
            {title && (
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-1 tracking-tight text-foreground">{title}</h1>
            )}
            {subtitle && (
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-muted-foreground tracking-tight">{subtitle}</h2>
            )}
          </div>
        )}

        {/* Categories List */}
        <div className="space-y-3">
          {categories.map((category) => (
            <div
              key={category.id}
              className="relative group"
              onMouseEnter={() => setHoveredItem(category.id)}
              onMouseLeave={() => setHoveredItem(null)}
              onClick={() => handleItemClick(category)}
            >
              <div
                className={cn(
                  "relative overflow-hidden border bg-card cursor-pointer",
                  "transition-[height,border-color,background-color,box-shadow] duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]",
                  // Hover state styles with buttery smooth height expansion
                  hoveredItem === category.id
                    ? 'h-28 sm:h-[7.25rem] border-primary shadow-lg shadow-primary/15 bg-primary/[0.04]'
                    : 'h-20 sm:h-[5.25rem] border-border hover:border-primary/50'
                )}
              >
                {/* Corner brackets that smoothly fade and scale into view on hover */}
                <div
                  className={cn(
                    "absolute top-3 left-3 w-6 h-6 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none",
                    hoveredItem === category.id ? "opacity-100 scale-100" : "opacity-0 scale-75"
                  )}
                >
                  <div className="absolute top-0 left-0 w-4 h-0.5 bg-primary" />
                  <div className="absolute top-0 left-0 w-0.5 h-4 bg-primary" />
                </div>
                <div
                  className={cn(
                    "absolute bottom-3 right-3 w-6 h-6 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none",
                    hoveredItem === category.id ? "opacity-100 scale-100" : "opacity-0 scale-75"
                  )}
                >
                  <div className="absolute bottom-0 right-0 w-4 h-0.5 bg-primary" />
                  <div className="absolute bottom-0 right-0 w-0.5 h-4 bg-primary" />
                </div>

                {/* Content */}
                <div className="flex items-center justify-between h-full px-6 md:px-8">
                  <div className="flex-1 min-w-0 pr-4">
                    <h3
                      className={cn(
                        "font-semibold leading-snug transition-colors duration-300",
                        "text-[14px] sm:text-[15px] md:text-[15.5px] lg:text-[16px]",
                        "truncate",
                        hoveredItem === category.id ? 'text-primary' : 'text-foreground'
                      )}
                      title={category.title}
                    >
                      {category.title}
                    </h3>
                    {category.subtitle && (
                      <p
                        className={cn(
                          "mt-1.5 transition-colors duration-300 text-xs sm:text-[13px] font-mono leading-normal truncate",
                          hoveredItem === category.id ? 'text-foreground/90' : 'text-muted-foreground'
                        )}
                        title={category.subtitle}
                      >
                        {category.subtitle}
                      </p>
                    )}
                  </div>

                  {/* Icon smoothly glides and fades in on hover */}
                  {category.icon && (
                    <div
                      className={cn(
                        "text-primary transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] shrink-0 ml-4 pointer-events-none",
                        hoveredItem === category.id
                          ? "opacity-100 translate-x-0 scale-100"
                          : "opacity-0 -translate-x-3 scale-90"
                      )}
                    >
                      {category.icon}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryList;

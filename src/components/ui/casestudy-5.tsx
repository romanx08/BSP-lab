import { MoveRight } from "lucide-react";
import React from "react";
import { cn } from "@/lib/utils";

export interface CasestudyItem {
  logo: string;
  company: string;
  tags: string;
  title: string;
  subtitle: string;
  image: string;
  link?: string;
}

export interface Casestudy5Props {
  featuredCasestudy?: CasestudyItem;
  casestudies?: CasestudyItem[];
  className?: string;
}

const defaultFeaturedCasestudy: CasestudyItem = {
  logo: "https://cdn.21st.dev/assets/mirror/06/067c72836298829da27d230af61c2b4be0e09da5103dc2789639d18beea789f4.svg",
  company: "Acme",
  tags: "ARTIFICIAL INTELLIGENCE / ENTERPRISE SOLUTIONS",
  title: "Workflow Automation for the Digital Age.",
  subtitle: "How to automate your workflow with AI.",
  image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1200&auto=format&fit=crop",
  link: "https://shadcnblocks.com",
};

const defaultCasestudies: CasestudyItem[] = [
  {
    logo: "https://cdn.21st.dev/assets/mirror/04/042e0245f463452963c1dbc884a3734ac2dd7deb38af2e61e82cb6e1c72b7b8c.svg",
    company: "Super",
    tags: "DATA MIGRATION / SOFTWARE SOLUTIONS",
    title: "Enhance data migration with AI.",
    subtitle: "A data migration platform toward a data-driven future.",
    image: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=1200&auto=format&fit=crop",
    link: "https://shadcnblocks.com",
  },
  {
    logo: "https://cdn.21st.dev/assets/mirror/42/426d79d413ab59fb7ab7d4da1a2385f246f19a5e303a32bef273316549355ec2.svg",
    company: "Advent",
    tags: "ARTIFICIAL INTELLIGENCE / DATA SOLUTIONS",
    title: "Strategic AI for a future-proof business.",
    subtitle: "Mastering AI for more efficient operations.",
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?q=80&w=1200&auto=format&fit=crop",
    link: "https://shadcnblocks.com",
  },
];

export const Casestudy5 = ({
  featuredCasestudy = defaultFeaturedCasestudy,
  casestudies = defaultCasestudies,
  className,
}: Casestudy5Props) => {
  return (
    <section className={cn("py-4 sm:py-6", className)}>
      <div className="w-full">
        <div className="border border-border bg-card/40 rounded-xl overflow-hidden shadow-sm">
          {/* Featured Story */}
          <a
            href={featuredCasestudy.link || "#"}
            target={featuredCasestudy.link?.startsWith("http") ? "_blank" : undefined}
            rel={featuredCasestudy.link?.startsWith("http") ? "noopener noreferrer" : undefined}
            className="group grid gap-6 p-5 sm:p-7 md:p-8 transition-colors duration-300 ease-out hover:bg-muted/30 lg:grid-cols-12 items-center"
          >
            {/* Left Info Column */}
            <div className="lg:col-span-7 flex flex-col justify-between h-full gap-3">
              <div>
                <div className="flex items-center gap-2.5 text-base sm:text-lg font-semibold text-foreground mb-2">
                  {featuredCasestudy.logo && (
                    <img
                      src={featuredCasestudy.logo}
                      alt={featuredCasestudy.company}
                      className="h-6 w-6 object-contain shrink-0"
                    />
                  )}
                  <span>{featuredCasestudy.company}</span>
                </div>
                <span className="text-[11px] font-mono text-[#6F9CAF] uppercase tracking-wider block mb-2">
                  {featuredCasestudy.tags}
                </span>
                <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-foreground tracking-tight leading-snug">
                  {featuredCasestudy.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {featuredCasestudy.subtitle}
                </p>
              </div>

              <div className="pt-2 flex items-center gap-2 text-xs sm:text-sm font-mono font-medium text-[#6F9CAF] group-hover:underline">
                <span>Read case study</span>
                <MoveRight className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1" />
              </div>
            </div>

            {/* Right Image Column */}
            <div className="lg:col-span-5 relative overflow-hidden rounded-lg border border-border/80 bg-background/80 shadow-sm">
              <img
                src={featuredCasestudy.image}
                alt={featuredCasestudy.title}
                className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>
          </a>

          {/* Secondary Stories Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-border divide-y md:divide-y-0 md:divide-x divide-border">
            {casestudies.map((item) => (
              <a
                key={item.company}
                href={item.link || "#"}
                target={item.link?.startsWith("http") ? "_blank" : undefined}
                rel={item.link?.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group flex flex-col justify-between p-5 sm:p-6 transition-colors duration-300 ease-out hover:bg-muted/30 bg-background/40 gap-4"
              >
                <div>
                  <div className="flex items-center gap-2 text-sm sm:text-base font-semibold text-foreground mb-1.5">
                    {item.logo && (
                      <img
                        src={item.logo}
                        alt={item.company}
                        className="h-5 w-5 object-contain shrink-0"
                      />
                    )}
                    <span>{item.company}</span>
                  </div>
                  <span className="text-[10px] sm:text-[11px] font-mono text-[#6F9CAF] uppercase tracking-wider block mb-1.5">
                    {item.tags}
                  </span>
                  <h4 className="text-sm sm:text-base font-semibold text-foreground leading-snug tracking-tight">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-xs sm:text-[13px] text-muted-foreground leading-relaxed line-clamp-2">
                    {item.subtitle}
                  </p>
                </div>

                <div className="pt-2 flex items-center gap-2 text-xs font-mono font-medium text-[#6F9CAF] group-hover:underline">
                  <span>Read case study</span>
                  <MoveRight className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Casestudy5;

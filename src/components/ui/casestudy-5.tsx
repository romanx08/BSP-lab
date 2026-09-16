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
    <section className={cn("py-8", className)}>
      <div className="w-full">
        <div className="border border-border bg-card/40 rounded-xl overflow-hidden shadow-sm">
          <a
            href={featuredCasestudy.link || "#"}
            target={featuredCasestudy.link?.startsWith("http") ? "_blank" : undefined}
            rel={featuredCasestudy.link?.startsWith("http") ? "noopener noreferrer" : undefined}
            className="group grid gap-4 overflow-hidden px-6 transition-colors duration-500 ease-out hover:bg-muted/40 lg:grid-cols-2 xl:px-16"
          >
            <div className="flex flex-col justify-between gap-4 pt-8 md:pt-14 lg:pb-14">
              <div className="flex items-center gap-3 text-2xl font-medium text-foreground">
                {featuredCasestudy.logo && (
                  <img src={featuredCasestudy.logo} alt={featuredCasestudy.company} className="h-9 w-9 object-contain shrink-0" />
                )}
                <span>{featuredCasestudy.company}</span>
              </div>
              <div>
                <span className="text-xs font-mono text-[#6F9CAF] sm:text-sm uppercase tracking-wider">
                  {featuredCasestudy.tags}
                </span>
                <h2 className="mt-4 mb-5 text-2xl font-semibold text-balance sm:text-3xl sm:leading-10 text-foreground">
                  {featuredCasestudy.title}
                  <span className="font-medium text-muted-foreground transition-colors duration-500 ease-out group-hover:text-primary">
                    {" "}
                    {featuredCasestudy.subtitle}
                  </span>
                </h2>
                <div className="flex items-center gap-2 font-medium text-sm sm:text-base text-[#6F9CAF] group-hover:underline">
                  <span>Read case study</span>
                  <MoveRight className="h-4 w-4 transition-transform duration-500 ease-out group-hover:translate-x-1.5" />
                </div>
              </div>
            </div>
            <div className="relative isolate py-8 lg:py-12">
              <div className="relative isolate h-full border border-border bg-background rounded-lg p-2 shadow-inner">
                <div className="h-full overflow-hidden rounded">
                  <img
                    src={featuredCasestudy.image}
                    alt={featuredCasestudy.title}
                    className="aspect-[14/9] h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </a>
          <div className="flex border-t border-border">
            <div className="hidden w-16 shrink-0 bg-[radial-gradient(var(--muted-foreground)_1px,transparent_1px)] [background-size:10px_10px] opacity-15 xl:block"></div>
            <div className="grid lg:grid-cols-2 w-full">
              {casestudies.map((item, idx) => (
                <a
                  key={item.company}
                  href={item.link || "#"}
                  target={item.link?.startsWith("http") ? "_blank" : undefined}
                  rel={item.link?.startsWith("http") ? "noopener noreferrer" : undefined}
                  className={`group flex flex-col justify-between gap-8 border-border bg-background/60 px-6 py-8 transition-colors duration-500 ease-out hover:bg-muted/40 md:py-12 lg:pb-12 xl:gap-12 ${
                    idx === 0
                      ? "xl:border-l xl:pl-8"
                      : "border-t lg:border-t-0 lg:border-l xl:border-r xl:pl-8"
                  }`}
                >
                  <div className="flex items-center gap-3 text-2xl font-medium text-foreground">
                    {item.logo && (
                      <img src={item.logo} alt={item.company} className="h-9 w-9 object-contain shrink-0" />
                    )}
                    <span>{item.company}</span>
                  </div>
                  <div>
                    <span className="text-xs font-mono text-[#6F9CAF] sm:text-sm uppercase tracking-wider">
                      {item.tags}
                    </span>
                    <h2 className="mt-4 mb-5 text-xl font-semibold text-balance sm:text-2xl sm:leading-9 text-foreground">
                      {item.title}
                      <span className="font-medium text-muted-foreground transition-colors duration-500 ease-out group-hover:text-primary">
                        {" "}
                        {item.subtitle}
                      </span>
                    </h2>
                    <div className="flex items-center gap-2 font-medium text-sm sm:text-base text-[#6F9CAF] group-hover:underline">
                      <span>Read case study</span>
                      <MoveRight className="h-4 w-4 transition-transform duration-500 ease-out group-hover:translate-x-1.5" />
                    </div>
                  </div>
                </a>
              ))}
            </div>
            <div className="hidden w-16 shrink-0 bg-[radial-gradient(var(--muted-foreground)_1px,transparent_1px)] [background-size:10px_10px] opacity-15 xl:block"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Casestudy5;

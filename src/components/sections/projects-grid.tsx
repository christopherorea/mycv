'use client';
import { useState, useRef } from "react";
import { PORTFOLIO_DATA } from "@/lib/data";
import { ProjectCard } from "@/components/project-card";
import type { Project } from "@/lib/types";
import { getSkillIcon, slugify } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp } from "lucide-react";

export function ProjectsGrid() {
  const { description, projects } = PORTFOLIO_DATA.featured_projects;
  const [showAll, setShowAll] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const projectsSectionRef = useRef<HTMLElement>(null);

  const FILTERS = ["All", "MCP & Agents", "Enterprise AI", "Data & Auditing", "Open Source", "Apps & Math"];

  const matchesFilter = (p: Project, filter: string) => {
    if (filter === "All") return true;
    const cat = (p.category || "").toLowerCase();
    const stack = p.technologies.map((t) => t.name.toLowerCase()).join(" ");
    if (filter === "MCP & Agents") return cat.includes("agent") || stack.includes("mcp");
    if (filter === "Enterprise AI") return cat.includes("enterprise") || cat.includes("consulting") || cat.includes("legal");
    if (filter === "Data & Auditing") return cat.includes("data") || cat.includes("statistical") || cat.includes("telemetry") || cat.includes("fintech");
    if (filter === "Open Source") return cat.includes("open source");
    if (filter === "Apps & Math") return cat.includes("math") || cat.includes("phygital") || cat.includes("social") || cat.includes("health");
    return true;
  };

  const PROJECTS: Project[] = projects.map((p, index) => {
      const technologies = p.tech_stack ? p.tech_stack.map((tech: string) => ({
          name: tech,
          icon: getSkillIcon(tech)
      })) : [];

      let projectDescription = p.description;
      if (p.business_impact) {
          projectDescription += `\n\n${p.business_impact}`;
      }

      const links = p.links || [];

      return {
          ...p,
          id: p.id,
          title: p.title,
          category: p.category || '',
          year: p.year || 2024,
          src: p.src || '',
          slug: slugify(p.title),
          description: projectDescription,
          technologies: technologies,
          links: links,
          imageId: `project${index + 1}`,
      };
  });

  const filteredProjects = PROJECTS.filter((p) => matchesFilter(p, activeFilter));
  const projectsToShow = (showAll || activeFilter !== "All") ? filteredProjects : filteredProjects.slice(0, 6);

  const handleToggleShowAll = () => {
    if (showAll) {
      projectsSectionRef.current?.scrollIntoView({ behavior: "smooth" });
    }
    setShowAll(!showAll);
  };

  return (
    <section id="projects" ref={projectsSectionRef} className="bg-secondary py-12 md:py-20">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
            Featured Projects
          </h2>
          <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-xl/relaxed">
            {description}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {FILTERS.map((f) => (
              <Button
                key={f}
                size="sm"
                variant={activeFilter === f ? "default" : "outline"}
                onClick={() => setActiveFilter(f)}
                className="rounded-full text-xs"
              >
                {f}
              </Button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projectsToShow.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
        {activeFilter === "All" && filteredProjects.length > 6 && (
          <div className="mt-12 text-center">
            <Button variant="outline" onClick={handleToggleShowAll}>
              {showAll ? "Show Less" : "View More Projects"}
              {showAll ? <ChevronUp className="ml-2 h-4 w-4" /> : <ChevronDown className="ml-2 h-4 w-4" />}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}

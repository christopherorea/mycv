import Link from "next/link";
import Image from "next/image";
import { type Project } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getIcon } from "@/lib/utils";
import { PlayCircle, Layers } from "lucide-react";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const isVideo = project.src && (project.src.includes('youtube') || project.src.includes('youtu.be'));
  const imageUrl = project.src && !isVideo ? project.src : null;
  const PrimaryIcon = project.technologies[0] ? getIcon(project.technologies[0].icon) : Layers;

  return (
    <Link href={`/projects/${project.slug}`} className="group block h-full">
      <Card className="flex h-full flex-col overflow-hidden border-white/10 bg-card/80 transition-all duration-300 ease-in-out hover:border-primary/40 hover:shadow-lg hover:shadow-primary/15 hover:-translate-y-1">
        {imageUrl ? (
          <div className="relative aspect-video overflow-hidden bg-secondary/40">
            <Image
              src={imageUrl}
              alt={project.title}
              fill
              className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
            />
            {isVideo && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                <PlayCircle className="h-16 w-16 text-white/80" />
              </div>
            )}
          </div>
        ) : (
          <div className="relative aspect-video overflow-hidden border-b border-white/5 bg-gradient-to-br from-slate-900 via-secondary/70 to-primary/15 p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2">
              <Badge variant="secondary" className="bg-background/60 text-primary border border-primary/20 text-[10px] uppercase tracking-wider">
                {project.category || "Engineering"}
              </Badge>
              <span className="text-xs font-mono text-muted-foreground">{project.year}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="h-11 w-11 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                {PrimaryIcon ? <PrimaryIcon className="h-6 w-6" /> : <Layers className="h-6 w-6" />}
              </div>
              <span className="text-[11px] text-muted-foreground font-mono">
                {project.technologies.slice(0, 2).map((t) => t.name).join(" · ")}
              </span>
            </div>
          </div>
        )}
        <CardHeader>
          <CardTitle className="text-xl group-hover:text-primary transition-colors">{project.title}</CardTitle>
          <CardDescription className="line-clamp-2">{project.description}</CardDescription>
        </CardHeader>
        <CardFooter className="mt-auto flex-wrap gap-2 pt-4">
          {project.technologies.map((tech) => {
            const Icon = getIcon(tech.icon);
            return (
              <Badge key={tech.name} variant="outline" className="gap-1 text-xs">
                 {Icon && <Icon className="h-3 w-3" />}
                 {tech.name}
              </Badge>
            );
          })}
        </CardFooter>
      </Card>
    </Link>
  );
}

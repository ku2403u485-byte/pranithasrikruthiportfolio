import React from 'react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  onClick: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick }) => {
  return (
    <div 
      onClick={() => onClick(project)}
      className="group relative cursor-pointer"
    >
      <div className="overflow-hidden rounded-[1.5rem] bg-zinc-200 aspect-[4/5] shadow-sm transition-all duration-700 group-hover:-translate-y-4 group-hover:shadow-2xl">
        <img 
          src={project.imageUrl} 
          alt={project.title} 
          className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      
      <div className="mt-6 mb-4 px-2">
        <p className="font-sketch text-zinc-400 text-lg font-bold mb-1 tracking-wider uppercase">{project.category}</p>
        <h3 className="font-display text-2xl md:text-3xl font-bold text-inherit tracking-tight transition-colors group-hover:text-zinc-500">{project.title}</h3>
      </div>
      
      {/* Decorative dot */}
      <div className="absolute top-6 right-6 w-2 h-2 rounded-full bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
  );
};
import { ExternalLink, Github, Calendar, Clock } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  startDate: string;
  endDate?: string;
  timeSpent?: string;
  githubUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
}

const projects: Project[] = [
  {
    id: '1',
    title: 'E-commerce Platform',
    description:
      'A full-stack e-commerce platform with payment integration, inventory management, and admin dashboard. Built with React, Node.js, and PostgreSQL.',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'Tailwind CSS'],
    startDate: 'Mar 2024',
    endDate: 'Aug 2024',
    timeSpent: '~200 hours',
    githubUrl: 'https://github.com/yourusername/ecommerce',
    liveUrl: 'https://demo-ecommerce.com',
    imageUrl: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80',
  },
  {
    id: '2',
    title: 'Task Management App',
    description:
      'A collaborative task management application with real-time updates, team workspaces, and productivity analytics.',
    technologies: ['React', 'Firebase', 'TypeScript', 'Material-UI'],
    startDate: 'Jan 2024',
    endDate: 'Feb 2024',
    timeSpent: '~80 hours',
    githubUrl: 'https://github.com/yourusername/taskmanager',
    liveUrl: 'https://demo-tasks.com',
    imageUrl: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=80',
  },
  {
    id: '3',
    title: 'Weather Dashboard',
    description:
      'A beautiful weather dashboard that shows current conditions, forecasts, and historical data with interactive charts.',
    technologies: ['React', 'OpenWeather API', 'Recharts', 'Tailwind CSS'],
    startDate: 'Nov 2023',
    endDate: 'Dec 2023',
    timeSpent: '~40 hours',
    githubUrl: 'https://github.com/yourusername/weather',
    imageUrl: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?w=800&q=80',
  },
  {
    id: '4',
    title: 'Personal Blog Engine',
    description:
      'A custom-built blog engine with markdown support, tags, categories, and SEO optimization. Currently in active development.',
    technologies: ['Next.js', 'MDX', 'Supabase', 'Vercel'],
    startDate: 'Oct 2024',
    timeSpent: '~120 hours (ongoing)',
    githubUrl: 'https://github.com/yourusername/blog',
  },
];

export function Projects() {
  return (
    <div className="space-y-8">
      <div className="bg-white rounded-lg shadow-sm p-8">
        <h1 className="text-gray-900 mb-2">Projects</h1>
        <p className="text-gray-600">
          A collection of projects I've built to solve problems and learn new technologies.
          Track time spent on each to understand my productivity.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <div
            key={project.id}
            className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow"
          >
            {project.imageUrl && (
              <ImageWithFallback
                src={project.imageUrl}
                alt={project.title}
                className="w-full h-48 object-cover"
              />
            )}
            <div className="p-6">
              <h3 className="text-gray-900 mb-2">{project.title}</h3>
              <p className="text-gray-600 mb-4">{project.description}</p>

              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-2 text-gray-600 text-sm">
                  <Calendar size={16} />
                  <span>
                    {project.startDate}
                    {project.endDate ? ` - ${project.endDate}` : ' - Present'}
                  </span>
                </div>
                {project.timeSpent && (
                  <div className="flex items-center gap-2 text-gray-600 text-sm">
                    <Clock size={16} />
                    <span>Time invested: {project.timeSpent}</span>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors"
                  >
                    <Github size={18} />
                    <span>Code</span>
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors"
                  >
                    <ExternalLink size={18} />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
        <p className="text-gray-700">
          💡 <span>Tip:</span> Time tracking helps me understand how I spend my time and estimate future projects better.
          Each project includes approximate hours invested.
        </p>
      </div>
    </div>
  );
}
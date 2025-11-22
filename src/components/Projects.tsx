import { motion } from 'framer-motion';
import { ExternalLink, Github, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

const projects = [
  {
    title: 'FMS v2 - Robot Fleet Management',
    description: 'A comprehensive fleet management system for robots featuring drag-and-drop capabilities, real-time analytics, and advanced data visualization using TanStack Table.',
    tags: ['React', 'TypeScript', 'Vite', 'Bun', 'Tailwind CSS', 'Hono', 'TanStack'],
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800',
    links: {
      demo: '#',
      github: '#'
    },
    details: [
      'Developed and maintained real-time robotics web app using React, TypeScript, Vite, and Bun, improving performance and scalability',
      'Built responsive, user-friendly interfaces with Tailwind CSS to enhance usability and ensure consistent cross-platform design',
      'Integrated the Hono framework for efficient backend-frontend communication, reducing API response times and improving reliability',
      'Collaborated with robotics engineers to design and implement interactive dashboards visualizing real-time robot operations',
      'Implemented dashboard features including model data visualization, process flow monitoring, and heatmap analytics',
      'Optimized the frontend build pipeline with Vite and Bun, accelerating development cycles and reducing deployment times',
      'Wrote clean, reusable, and maintainable TypeScript components, enhancing code quality and minimizing bugs across the codebase',
      'Implemented robust state management and performance tuning in React to ensure smooth real-time data rendering',
      'Contributed to agile sprints by developing features, fixing bugs, and conducting peer reviews to ensure timely delivery'
    ]
  },
  {
    title: 'School Website - Model Middle School',
    description: 'Modern, responsive school website featuring student portals, event management, and administrative dashboards with a clean, accessible design.',
    tags: ['React', 'TypeScript', 'Responsive', 'UI/UX', 'Tailwind CSS'],
    image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=1200',
    links: {
      demo: 'https://modelmiddleschool.vercel.app/',
      github: 'https://github.com/Nitinneyoo/school_website'
    },
    details: [
      'Designed and developed a fully responsive school website using React and TypeScript for optimal performance',
      'Implemented modern UI/UX principles with Tailwind CSS to create an intuitive and accessible interface',
      'Built student portal features for accessing academic information, schedules, and announcements',
      'Created event management system for school activities, calendar integration, and notifications',
      'Developed administrative dashboards for managing student data, attendance, and academic records',
      'Ensured cross-browser compatibility and mobile responsiveness for seamless user experience',
      'Optimized website performance with code splitting and lazy loading techniques',
      'Implemented SEO best practices to improve search engine visibility and accessibility'
    ]
  }
];

export function Projects() {
  const [expandedProject, setExpandedProject] = useState<number | null>(null);

  const toggleProject = (index: number) => {
    setExpandedProject(expandedProject === index ? null : index);
  };

  return (
    <section id="projects" className="py-20 bg-surface/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">Featured Projects</h2>
          <p className="text-gray-400">Highlights of my technical work and contributions.</p>
        </motion.div>

        <div className="space-y-8 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-surface border border-white/10 rounded-xl overflow-hidden hover:border-primary/50 transition-all"
            >
              {/* Project Header */}
              <div className="grid md:grid-cols-2 gap-6 p-6">
                {/* Image */}
                <div className="aspect-video overflow-hidden rounded-lg">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* Info */}
                <div className="flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl font-bold mb-2 text-white">{project.title}</h3>
                    <p className="text-gray-400 mb-4">{project.description}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map((tag) => (
                        <span key={tag} className="px-3 py-1 rounded-full text-xs font-medium bg-primary/20 text-primary border border-primary/20">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <a 
                      href={project.links.demo} 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-black font-semibold hover:bg-primary/90 transition-colors"
                    >
                      <ExternalLink size={18} />
                      Live Demo
                    </a>
                    <a 
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer" 
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 text-white font-semibold hover:bg-white/10 transition-colors border border-white/10"
                    >
                      <Github size={18} />
                      Code
                    </a>
                  </div>
                </div>
              </div>

              {/* Expandable Details */}
              <div className="border-t border-white/10">
                <button
                  onClick={() => toggleProject(index)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-white/5 transition-colors"
                >
                  <span className="font-semibold text-primary">
                    {expandedProject === index ? 'Hide' : 'View'} Project Details
                  </span>
                  {expandedProject === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>

                {expandedProject === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-6 pb-6"
                  >
                    <h4 className="font-semibold text-lg mb-4 text-white">Key Contributions & Achievements:</h4>
                    <ul className="space-y-3">
                      {project.details.map((detail, idx) => (
                        <li key={idx} className="flex gap-3 text-gray-300">
                          <span className="text-primary mt-1">•</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

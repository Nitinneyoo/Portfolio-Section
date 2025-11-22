import { motion } from 'framer-motion';
import { Code2, Database, Layout, Server, Zap, Terminal } from 'lucide-react';

const technologies = [
  { name: 'React', icon: Code2, description: 'UI Library', color: 'text-blue-400' },
  { name: 'JavaScript', icon: Code2, description: 'Programming Language', color: 'text-yellow-400' },
  { name: 'TypeScript', icon: Terminal, description: 'Type Safety', color: 'text-blue-500' },
  { name: 'Tailwind CSS', icon: Layout, description: 'Styling', color: 'text-cyan-400' },
  { name: 'Hono', icon: Server, description: 'Backend Framework', color: 'text-orange-400' },
  { name: 'TanStack', icon: Database, description: 'Query, Table, Router', color: 'text-red-400' },
  { name: 'Zustand', icon: Zap, description: 'State Management', color: 'text-amber-400' },
  { name: 'Redux', icon: Database, description: 'State Management', color: 'text-purple-500' },
  { name: 'Shadcn UI', icon: Layout, description: 'Component Library', color: 'text-slate-400' },
  { name: 'Framer Motion', icon: Zap, description: 'Animations', color: 'text-purple-400' },
];

export function TechStack() {
  return (
    <section id="tech" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">Tech Stack</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            The modern tools and technologies I use to build scalable applications.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {technologies.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8, scale: 1.05 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 rounded-xl bg-surface border border-white/5 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/20 transition-all group cursor-pointer"
            >
              <div className={`mb-4 p-3 rounded-lg bg-white/5 w-fit ${tech.color} group-hover:scale-110 transition-transform`}>
                <tech.icon size={24} />
              </div>
              <h3 className="font-semibold text-lg mb-1">{tech.name}</h3>
              <p className="text-sm text-gray-500">{tech.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

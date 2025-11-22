import { motion } from 'framer-motion';
import { Calendar, MapPin, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

const experiences = [
  {
    company: 'Anscer Robotics',
    role: 'Frontend Developer',
    period: 'Apr 2025 - Present',
    location: 'Bengaluru',
    description: 'Leading manufacturer of electrical equipment',
    details: [
      'Developed and maintained FMS v2 (Fleet Management System) for real-time robot monitoring and control',
      'Built interactive dashboards for visualizing robot operations, model data, and process flows',
      'Implemented heatmap analytics for tracking robot performance and identifying optimization opportunities',
      'Integrated Hono framework for efficient backend-frontend communication and real-time data synchronization',
      'Created responsive UI components using React, TypeScript, and Tailwind CSS for cross-platform compatibility',
      'Optimized frontend build pipeline with Vite and Bun, reducing deployment times significantly',
      'Collaborated with robotics engineers to translate technical requirements into user-friendly interfaces',
      'Implemented TanStack Table for advanced data visualization and drag-and-drop functionality'
    ],
    skills: ['React', 'TypeScript', 'Hono', 'Vite', 'Bun', 'TanStack', 'Real-time Dashboards']
  },
  {
    company: 'BHEL (Bharat Heavy Electricals Limited)',
    role: 'Intern / Trainee',
    period: 'Feb 2023 - Sep 2023',
    location: 'India',
    description: 'A leading manufacturer of electrical equipment',
    details: [
      'Enhanced the reliability of heavy machinery by assisting in the maintenance and troubleshooting of electrical systems',
      'Contributed to significantly increasing system reliability and minimizing machinery downtime',
      'Conducted detailed system analyses to identify and resolve issues, ensuring minimal downtime',
      'Participated in the implementation of process improvements that enhanced operational efficiency by 10%',
      'Collaborated with senior engineers on preventive maintenance schedules and protocols',
      'Documented technical procedures and maintenance logs for knowledge transfer and compliance'
    ],
    skills: ['System Reliability', 'Operations', 'Troubleshooting', 'Process Improvement']
  }
];

export function Experience() {
  const [expandedExp, setExpandedExp] = useState<number | null>(null);

  const toggleExperience = (index: number) => {
    setExpandedExp(expandedExp === index ? null : index);
  };

  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">Experience</h2>
          <p className="text-gray-400">My professional journey and contributions.</p>
        </motion.div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-surface/50 rounded-xl p-6 border border-white/10 hover:border-primary/50 transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold mb-1">{exp.role}</h3>
                  <p className="text-xl text-primary mb-2">{exp.company}</p>
                  <p className="text-sm text-gray-500 mb-2">{exp.description}</p>
                </div>
                <div className="text-sm text-gray-400 md:text-right">
                  <div className="flex items-center gap-1 mb-1">
                    <Calendar size={14} className="text-primary" />
                    {exp.period}
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin size={14} className="text-primary" />
                    {exp.location}
                  </div>
                </div>
              </div>

              <button
                onClick={() => toggleExperience(index)}
                className="mb-4 text-primary hover:text-primary/80 transition-colors flex items-center gap-2"
              >
                {expandedExp === index ? (
                  <>
                    <ChevronUp size={18} />
                    Hide Details
                  </>
                ) : (
                  <>
                    <ChevronDown size={18} />
                    View Details
                  </>
                )}
              </button>

              {expandedExp === index && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="mb-4"
                >
                  <h4 className="font-semibold mb-3 text-white">Key Responsibilities & Achievements:</h4>
                  <ul className="space-y-2 mb-4">
                    {exp.details.map((detail, idx) => (
                      <li key={idx} className="flex gap-3 text-gray-300">
                        <span className="text-primary mt-1">•</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}

              <div className="flex flex-wrap gap-2">
                {exp.skills.map((skill) => (
                  <span key={skill} className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 text-gray-300 border border-white/10">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

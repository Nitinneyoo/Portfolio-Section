import { motion } from 'framer-motion';
import { Headphones, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

export function Extra() {
  const [isExpanded, setIsExpanded] = useState(false);

  const details = [
    'Provided technical support for hardware and software issues, ensuring quick resolution and high customer satisfaction',
    'Troubleshot complex technical problems across various Acer products and systems',
    'Maintained detailed documentation of customer interactions and technical solutions',
    'Collaborated with technical teams to escalate and resolve critical issues efficiently',
    'Achieved high customer satisfaction ratings through effective communication and problem-solving',
    'Contributed to process improvements in support workflows and knowledge base management'
  ];

  return (
    <section className="py-20 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="text-2xl md:text-3xl font-bold font-display mb-4 flex items-center gap-2">
            <Headphones className="text-secondary" />
            Technical Support & Operations
          </h2>
          <div className="h-px w-full bg-white/10" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-surface/50 rounded-xl p-6 border border-white/5 hover:border-secondary/50 transition-colors"
        >
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-xl font-bold">Acer India</h3>
              <p className="text-gray-400 text-sm">Aug 2024 - Feb 2025</p>
              <p className="text-gray-500 text-sm mt-1">Technical Support Specialist</p>
            </div>
            <div className="px-3 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-medium">
              Support
            </div>
          </div>
          
          <p className="text-gray-300 mb-4">
            Focused on troubleshooting complex technical issues and ensuring high levels of customer satisfaction through effective operational support.
          </p>

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="mb-4 text-secondary hover:text-secondary/80 transition-colors flex items-center gap-2"
          >
            {isExpanded ? (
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

          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="mb-4"
            >
              <h4 className="font-semibold mb-3 text-white">Key Responsibilities & Achievements:</h4>
              <ul className="space-y-2 mb-4">
                {details.map((detail, idx) => (
                  <li key={idx} className="flex gap-3 text-gray-300">
                    <span className="text-secondary mt-1">•</span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}

          <div className="flex gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 text-gray-400">Troubleshooting</span>
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 text-gray-400">Customer Success</span>
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 text-gray-400">Technical Support</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

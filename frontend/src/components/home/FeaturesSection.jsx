import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiEdit3, 
  FiBookOpen, 
  FiTrendingUp, 
  FiAward, 
  FiCpu, 
  FiStar,
  FiClock,
  FiBarChart2
} from 'react-icons/fi';

const features = [
  {
    icon: FiEdit3,
    title: 'Create Quizzes',
    description: 'Build custom quizzes with multiple question types and difficulty levels.',
    color: 'from-blue-500 to-blue-400'
  },
  {
    icon: FiBookOpen,
    title: 'Take Quizzes',
    description: 'Challenge yourself with quizzes from various categories and topics.',
    color: 'from-cyan-500 to-cyan-400'
  },
  {
    icon: FiTrendingUp,
    title: 'Track Scores',
    description: 'Monitor your progress with detailed statistics and performance analytics.',
    color: 'from-purple-500 to-purple-400'
  },
  {
    icon: FiAward,
    title: 'Leaderboards',
    description: 'Compete with others and see where you rank on the global leaderboard.',
    color: 'from-yellow-500 to-yellow-400'
  },
  {
    icon: FiCpu,
    title: 'AI Quiz Generator',
    description: 'Generate intelligent quizzes instantly using our AI technology.',
    color: 'from-green-500 to-green-400'
  },
  {
    icon: FiStar,
    title: 'Achievement Badges',
    description: 'Earn badges and achievements as you progress through your learning journey.',
    color: 'from-red-500 to-red-400'
  }
];

const FeaturesSection = () => {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Powerful Features for{' '}
            <span className="gradient-text">Quiz Enthusiasts</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Everything you need to create, take, and track quizzes in one place
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative"
              >
                <div className="glass rounded-2xl p-8 h-full border border-white/5 hover:border-white/10 transition-all duration-300 card-hover">
                  {/* Glow Effect */}
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500" />
                  
                  <div className="relative z-10">
                    {/* Icon */}
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg`}>
                      <Icon className="text-white text-2xl" />
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-semibold text-white mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed">
                      {feature.description}
                    </p>

                    {/* Learn More Link */}
                    <div className="mt-4 flex items-center gap-2 text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="text-sm font-medium">Learn more</span>
                      <FiBarChart2 className="group-hover:translate-x-1 transition-transform duration-300" />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="glass rounded-2xl p-8 md:p-12 border border-white/5 inline-block">
            <h3 className="text-2xl font-bold mb-3">
              Ready to start your quiz journey?
            </h3>
            <p className="text-gray-400 mb-6">
              Join thousands of users already creating and taking quizzes
            </p>
            <button className="px-8 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-semibold hover:shadow-2xl hover:shadow-blue-500/25 transition-all duration-300">
              Get Started Now
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
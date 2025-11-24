interface Project {
  title: string
  description: string
  technologies: string[]
  link?: string
  demoLink?: string
  github?: string
}

const projects: Project[] = [
  {
    title: 'Szépségszalon Landing',
    description:
      'Prémium szépségszalon landing page letisztult, modern designnal.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Responsive'],
    demoLink: '/demos/salon',
    github: '#',
  },
  {
    title: 'Személyi Edző Landing',
    description:
      'Prémium személyi edző landing page energikus, modern designnal.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Responsive'],
    demoLink: '/demos/edzo',
    github: '#',
  },
  {
    title: 'Autószerviz Landing',
    description:
      'Prémium autószerviz landing page autós hangulatú, modern designnal.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Responsive'],
    demoLink: '/demos/autoszerviz',
    github: '#',
  },
  {
    title: 'SimRacing Webshop',
    description:
      'Prémium SimRacing webshop dark motorsport theme-mel, gamer stílusban.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'E-commerce'],
    demoLink: '/demos/simracing',
    github: '#',
  },
  {
    title: 'Webshop Felújítás',
    description:
      'Prémium webshop redesign és felújítás szolgáltatás modern, üzleti designnal.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Redesign'],
    demoLink: '/demos/webshop-felujitas',
    github: '#',
  },
  {
    title: 'AI Chatbot Telepítés',
    description:
      'Prémium AI chatbot telepítés és üzemeltetés vállalkozásoknak, tech-clean designnal.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'AI'],
    demoLink: '/demos/ai-chatbot',
    github: '#',
  },
]

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 dark:text-white mb-12">
          Projektek
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-900 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 transform-3d hover:translate-y-[-4px] hover:scale-[1.02]"
            >
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3">
                {project.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-md text-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex gap-4 flex-wrap">
                {project.demoLink && (
                  <a
                    href={project.demoLink}
                    className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg transform hover:scale-105 transition-all duration-200 text-sm"
                  >
                    Megnézem a demót
                  </a>
                )}
                {project.link && !project.demoLink && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
                  >
                    Élő demo →
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 dark:text-gray-400 hover:underline font-medium"
                  >
                    GitHub →
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}


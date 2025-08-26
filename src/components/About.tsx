'use client'

import { motion } from 'framer-motion'

export default function About() {
  const values = [
    {
      icon: '🎯',
      title: 'Dedicación',
      description: 'Nos comprometemos a superar las expectativas en cada proyecto'
    },
    {
      icon: '🤝',
      title: 'Confianza',
      description: 'Construimos relaciones duraderas basadas en la transparencia'
    },
    {
      icon: '💡',
      title: 'Innovación',
      description: 'Utilizamos las últimas técnicas y materiales del mercado'
    },
    {
      icon: '❤️',
      title: 'Pasión',
      description: 'Amamos lo que hacemos y se refleja en cada detalle'
    }
  ]

  return (
    <section id="about" className="section-padding bg-gradient-to-br from-secondary-50 to-primary-50">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Sobre <span className="text-gradient">Nosotros</span>
            </h2>
            
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Somos un equipo apasionado por transformar espacios exteriores en lugares extraordinarios. 
              Con más de 5 años de experiencia, hemos ayudado a cientos de familias a crear sus terrazas de ensueño.
            </p>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Nuestra misión es simple: convertir tu visión en realidad, creando espacios que no solo se vean hermosos, 
              sino que también mejoren tu calidad de vida y el valor de tu propiedad.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                <div className="text-2xl font-bold text-primary-600 mb-1">5+</div>
                <div className="text-sm text-gray-600">Años de Experiencia</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                <div className="text-2xl font-bold text-primary-600 mb-1">150+</div>
                <div className="text-sm text-gray-600">Proyectos Completados</div>
              </div>
            </div>
          </motion.div>

          {/* Values Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="text-3xl mb-3">{value.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Nuestro Equipo
          </h3>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            Contamos con arquitectos, ingenieros y artesanos especializados que trabajan en conjunto 
            para crear terrazas excepcionales.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { name: 'Carlos Méndez', role: 'Arquitecto Principal', experience: '8 años' },
              { name: 'Ana Rodríguez', role: 'Ingeniera Civil', experience: '6 años' },
              { name: 'Luis Torres', role: 'Maestro Constructor', experience: '12 años' }
            ].map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-xl shadow-sm"
              >
                <div className="w-20 h-20 bg-primary-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary-600">
                    {member.name.charAt(0)}
                  </span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">{member.name}</h4>
                <p className="text-primary-600 text-sm mb-2">{member.role}</p>
                <p className="text-gray-500 text-xs">{member.experience} de experiencia</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

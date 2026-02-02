import React from 'react'
import Title from './Title'
import { assets } from '../assets/assets'
import { motion } from 'motion/react'

const WhyChooseUs = () => {
  const highlights = [
    {
      title: 'Verified hosts',
      description: 'Every owner is ID-checked and reviewed, so you always book with confidence.',
      icon: assets.check_icon,
    },
    {
      title: '24/7 roadside support',
      description: 'Help is available anytime with instant chat and roadside assistance.',
      icon: assets.users_icon,
    },
    {
      title: 'Curated luxury fleet',
      description: 'Premium models with transparent pricing and flexible pickup times.',
      icon: assets.car_icon,
    },
    {
      title: 'Nationwide coverage',
      description: 'Pick up in major cities with convenient local drop-off options.',
      icon: assets.location_icon,
    },
  ]

  return (
    <section className="py-24 px-6 md:px-16 lg:px-24 xl:px-32 bg-white">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-16 items-center">
        <div>
          <Title
            title="Why travelers choose CarRental"
            subTitle="Premium service and curated vehicles designed to make every trip feel effortless."
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.3 }}
            className="text-gray-500 max-w-xl mt-6"
          >
            From instant booking to easy pick-ups, we focus on the details that make a luxury
            rental experience feel seamless, safe, and exclusive.
          </motion.p>
          <div className="mt-10 flex flex-wrap gap-6">
            {[
              { label: '4.9/5 rating', value: '2k+ reviews' },
              { label: 'Premium inventory', value: '120+ cars' },
              { label: 'Repeat renters', value: '68% loyalty' },
            ].map((stat) => (
              <div key={stat.label} className="bg-light rounded-xl px-6 py-4">
                <p className="text-lg font-semibold text-gray-900">{stat.label}</p>
                <p className="text-sm text-gray-500">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              viewport={{ once: true, amount: 0.3 }}
              className="bg-white border border-borderColor/60 rounded-2xl p-6 shadow-[0_10px_30px_rgba(15,23,42,0.08)]"
            >
              <div className="h-12 w-12 rounded-full bg-light flex items-center justify-center mb-4">
                <img src={item.icon} alt="" className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
              <p className="text-sm text-gray-500 mt-2">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs

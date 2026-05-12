import { motion } from 'framer-motion'
import { cn } from '../../utils/cn.js'

export function FoodCard({
  name,
  description,
  price,
  image,
  index = 0,
  className,
}) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        type: 'spring',
        stiffness: 380,
        damping: 32,
        delay: index * 0.06,
      }}
      whileHover={{ y: -10 }}
      className={cn(
        'group overflow-hidden rounded-[var(--radius-card)] border border-black/[0.06] bg-surface shadow-soft transition-shadow duration-300 hover:shadow-soft-xl',
        className
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-primary/10 to-accent/20">
        <motion.img
          src={image}
          alt={name}
          className="h-full w-full object-cover"
          loading="lazy"
          decoding="async"
          whileHover={{ scale: 1.09 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-secondary/55 via-transparent to-transparent opacity-90" />
        <motion.span
          className="absolute bottom-3 start-3 rounded-full bg-white/95 px-3 py-1.5 text-sm font-bold text-primary shadow-soft backdrop-blur-sm"
          whileHover={{ scale: 1.05 }}
        >
          {price}
        </motion.span>
      </div>
      <div className="p-5 sm:p-6">
        <h3 className="text-lg font-bold tracking-tight text-secondary transition-colors group-hover:text-primary sm:text-xl">
          {name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-gray-text sm:text-base">
          {description}
        </p>
      </div>
    </motion.article>
  )
}

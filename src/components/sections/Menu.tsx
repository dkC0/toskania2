import React, { useState, useCallback } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { EyebrowLabel } from '@/components/ui/EyebrowLabel'
import { LazyImage } from '@/components/ui/LazyImage'
import { MENU_ITEMS, MENU_CATEGORIES, type MenuCategory, type MenuItem } from '@/data/content'
import { fadeUp, stagger } from '@/lib/motion'
import { useInView } from '@/hooks/useInView'
import { formatPrice, cn } from '@/lib/utils'

const BADGE_STYLES: Record<string, string> = {
  vegetarian: 'border-green-700 text-green-700 bg-green-50',
  spicy: 'border-red-600 text-red-600 bg-red-50',
  popular: 'border-acc text-acc bg-acc/5',
}

const BADGE_LABELS: Record<string, string> = {
  vegetarian: 'Wegetariańskie',
  spicy: 'Ostre',
  popular: 'Polecane',
}

function MenuBadge({ type }: { type: string }) {
  return (
    <span className={cn('text-[9px] uppercase tracking-[0.1em] font-body font-500 border px-2 py-0.5 rounded-pill', BADGE_STYLES[type])}>
      {BADGE_LABELS[type]}
    </span>
  )
}

function FeaturedCard({ item }: { item: MenuItem }) {
  return (
    <motion.div
      layout
      className="grid md:grid-cols-[40%_1fr] gap-0 bg-surf border border-brd rounded-card overflow-hidden group mb-8"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <LazyImage
        src={
          item.category === 'pizza'
            ? 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=82'
            : item.category === 'makarony'
            ? 'https://images.unsplash.com/photo-1481931098730-318b6f776db0?auto=format&fit=crop&w=700&q=82'
            : 'https://images.unsplash.com/photo-1551183053-bf91798d765c?auto=format&fit=crop&w=700&q=82'
        }
        alt={item.name}
        aspectRatio="3/2"
        wrapperClassName="h-full min-h-[220px]"
        className="group-hover:scale-[1.03] transition-transform duration-500"
      />
      <div className="p-8 flex flex-col justify-center">
        <div className="flex items-center gap-3 mb-3">
          <EyebrowLabel>Polecamy</EyebrowLabel>
          {item.badge && <MenuBadge type={item.badge} />}
        </div>
        <h3 className="font-display text-title text-txt mb-3">{item.name}</h3>
        <p className="font-body text-body text-mut mb-6 leading-relaxed">{item.description}</p>
        <p className="font-display text-[1.75rem] text-acc">{formatPrice(item.price)}</p>
      </div>
    </motion.div>
  )
}

function MenuItem_({ item }: { item: MenuItem }) {
  return (
    <motion.div
      layout
      className="relative bg-surf border border-brd rounded-card overflow-hidden group cursor-default hover:-translate-y-1 hover:border-acc/40 hover:shadow-sm transition-all duration-300"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8, transition: { duration: 0.18 } }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="p-0">
        <LazyImage
          src={
            item.category === 'pizza'
              ? 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=500&q=75'
              : item.category === 'makarony'
              ? 'https://images.unsplash.com/photo-1481931098730-318b6f776db0?auto=format&fit=crop&w=500&q=75'
              : item.category === 'salads'
              ? 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=500&q=75'
              : item.category === 'desserts'
              ? 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=500&q=75'
              : item.category === 'soups'
              ? 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=500&q=75'
              : 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=500&q=75'
          }
          alt={item.name}
          aspectRatio="4/3"
          className="group-hover:scale-[1.03] transition-transform duration-500"
        />
        {item.badge && (
          <div className="absolute top-3 right-3">
            <MenuBadge type={item.badge} />
          </div>
        )}
      </div>
      <div className="p-6">
        <div className="flex justify-between items-start gap-3">
          <h3 className="font-display text-[1.1rem] text-txt leading-snug">{item.name}</h3>
          <span className="font-body font-500 text-body text-txt whitespace-nowrap flex-shrink-0">{formatPrice(item.price)}</span>
        </div>
        <p className="font-body text-small text-mut mt-2 line-clamp-2">{item.description}</p>
      </div>
    </motion.div>
  )
}

export function Menu() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('pizza')
  const { ref, inView } = useInView()
  const prefersReduced = useReducedMotion()

  const filteredItems = MENU_ITEMS.filter((item) => item.category === activeCategory)
  const featuredItem = filteredItems.find((item) => item.featured)
  const gridItems = filteredItems.filter((item) => !item.featured)

  const handleCategoryChange = useCallback((id: MenuCategory) => {
    setActiveCategory(id)
  }, [])

  return (
    <SectionWrapper id="menu" className="bg-bg">
      <div ref={ref as React.RefObject<HTMLDivElement>}>
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <motion.div
            variants={prefersReduced ? undefined : stagger}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <motion.div variants={fadeUp} className="mb-3">
              <EyebrowLabel withBorder>02 — Nasze menu</EyebrowLabel>
            </motion.div>
            <motion.h2 variants={fadeUp} className="font-display text-display text-txt tracking-[-0.01em]">
              Autentyczne smaki <em className="italic">Włoch</em>
            </motion.h2>
          </motion.div>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            transition={{ delay: 0.2 }}
            className="font-body text-small text-mut max-w-xs md:text-right"
          >
            Każde danie przygotowywane na zamówienie ze świeżych składników.
          </motion.p>
        </div>

        {/* Category tabs */}
        <motion.div
          className="flex flex-wrap gap-2 mb-10"
          variants={prefersReduced ? undefined : stagger}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {MENU_CATEGORIES.map((cat) => (
            <motion.button
              key={cat.id}
              variants={fadeUp}
              onClick={() => handleCategoryChange(cat.id)}
              className={cn(
                'px-5 py-2 rounded-pill font-body text-small tracking-[0.04em] border transition-all duration-200 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-acc',
                activeCategory === cat.id
                  ? 'bg-acc text-bg border-acc'
                  : 'bg-transparent text-mut border-brd hover:border-acc hover:text-txt'
              )}
            >
              {cat.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Items */}
        <AnimatePresence mode="wait">
          <motion.div key={activeCategory}>
            {featuredItem && <FeaturedCard item={featuredItem} />}
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
              variants={stagger}
              initial="hidden"
              animate="visible"
            >
              {gridItems.map((item) => (
                <MenuItem_ key={item.id} item={item} />
              ))}
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
    </SectionWrapper>
  )
}

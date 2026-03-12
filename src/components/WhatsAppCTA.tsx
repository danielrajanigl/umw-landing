import { motion } from 'motion/react'
import { MessageCircle } from 'lucide-react'
import { trackEvent } from '../lib/analytics'

interface WhatsAppCTAProps {
  phoneNumber?: string
  message?: string
  className?: string
  floating?: boolean
}

export function WhatsAppCTA({ 
  phoneNumber,
  message,
  className = '',
  floating = false
}: WhatsAppCTAProps) {
  const defaultPhone = import.meta.env.VITE_WHATSAPP_NUMBER || '49123456789'
  const defaultMessage = import.meta.env.VITE_WHATSAPP_MESSAGE || 'Hallo! Ich interessiere mich für Umweltschutztechnik.'
  
  const phone = phoneNumber || defaultPhone
  const msg = encodeURIComponent(message || defaultMessage)
  const whatsappUrl = `https://wa.me/${phone}?text=${msg}`

  const handleClick = () => {
    trackEvent('whatsapp_opened', {
      source: floating ? 'floating_button' : 'inline_cta',
      phone_number: phone
    })
    window.open(whatsappUrl, '_blank')
  }

  if (floating) {
    return (
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: 'spring', stiffness: 200 }}
        onClick={handleClick}
        className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-gradient-to-r from-[#25D366] to-[#128C7E] shadow-2xl hover:shadow-[#25D366]/50 hover:scale-110 transition-all duration-300 flex items-center justify-center group"
        aria-label="WhatsApp Kontakt"
      >
        <MessageCircle className="w-8 h-8 text-white" />
        <span className="absolute -top-2 -right-2 w-4 h-4 bg-red-500 rounded-full animate-pulse" />
      </motion.button>
    )
  }

  return (
    <button
      onClick={handleClick}
      className={`inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white font-semibold hover:opacity-90 transition-all hover:scale-105 ${className}`}
    >
      <MessageCircle className="w-5 h-5" />
      WhatsApp Beratung
    </button>
  )
}


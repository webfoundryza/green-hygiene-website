import { company } from "@/data/site"

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden>
      <path d="M16.04 4C9.93 4 4.97 8.96 4.97 15.07c0 2.13.6 4.12 1.64 5.81L4.5 28l7.3-2.06a11 11 0 0 0 4.24.84h.01c6.11 0 11.07-4.96 11.07-11.07C27.12 8.96 22.15 4 16.04 4Zm6.48 15.62c-.27.77-1.6 1.48-2.2 1.53-.56.05-1.07.25-3.62-.76-3.06-1.2-5-4.3-5.15-4.5-.15-.2-1.23-1.64-1.23-3.13 0-1.5.78-2.23 1.06-2.54.27-.3.6-.38.8-.38.2 0 .4 0 .57.01.18.01.43-.07.67.51.27.64.92 2.2.99 2.36.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.53-.15.15-.3.31-.13.6.18.3.8 1.32 1.72 2.13 1.18 1.05 2.18 1.38 2.48 1.53.3.15.48.13.65-.08.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.72.81 2.01.96.3.15.5.22.57.34.07.13.07.73-.2 1.5Z" />
    </svg>
  )
}

export function WhatsAppButton() {
  const href = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(
    company.whatsappMessage
  )}`
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-white shadow-lg shadow-black/15 transition-transform hover:scale-105 sm:bottom-6 sm:right-6"
    >
      <WhatsAppIcon className="size-6" />
      <span className="hidden text-sm font-semibold sm:inline">
        Chat with us
      </span>
    </a>
  )
}

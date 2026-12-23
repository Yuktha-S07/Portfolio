"use client"

import { Github, Linkedin, Check, ArrowUp, Mail } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/Button"

const EMAIL = "yuktha4416@gmail.com"

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/Yuktha-S07",
    icon: <Github size={20} />,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/yuktha-s07/",
    icon: <Linkedin size={20} />,
  },
]

export function Footer() {
  const year = new Date().getFullYear()
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
    } catch {
      // Fallback for environments where clipboard API is unavailable
      const textarea = document.createElement("textarea")
      textarea.value = EMAIL
      textarea.style.position = "fixed"
      textarea.style.opacity = "0"
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand("copy")
      document.body.removeChild(textarea)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer
      id="contact"
      className="relative scroll-mt-24 border-t border-neutral-200/60 bg-white dark:border-neutral-800/60 dark:bg-neutral-950"
    >
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute left-1/2 top-0 h-px w-1/3 bg-gradient-to-r from-transparent via-emerald-400/30 to-transparent" />
      </div>

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
            Get In Touch
          </h2>
          <p className="mt-3 text-lg text-neutral-600 dark:text-neutral-400">
            I&apos;m currently open to internship opportunities. Feel free to reach out!
          </p>
          <div className="mt-5 flex items-center justify-center gap-2">
            <div className="h-1 w-16 rounded-full bg-gradient-to-r from-emerald-500 to-teal-400" />
            <div className="h-1 w-3 rounded-full bg-emerald-300 dark:bg-emerald-700" />
          </div>
        </div>

        <div className="mx-auto mb-10 flex flex-wrap items-center justify-center gap-4">
          <Button
            onClick={handleCopyEmail}
            size="sm"
            icon={copied ? <Check size={16} /> : <Mail size={16} />}
            aria-label={copied ? "Email copied" : "Copy email address"}
            title={copied ? "Copied!" : "Email"}
          >
            {copied ? "Copied!" : "Email"}
          </Button>

          {socialLinks.map((link) => (
            <Button
              as="a"
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              size="sm"
              icon={link.icon}
              aria-label={`Open ${link.label}`}
              title={link.label}
            >
              {link.label}
            </Button>
          ))}
        </div>

        <div className="flex flex-col items-center gap-6 border-t border-neutral-200/60 pt-8 dark:border-neutral-800/60">
          <button
            onClick={scrollToTop}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 text-neutral-500 transition-all hover:border-emerald-400 hover:text-emerald-600 hover:shadow-sm dark:border-neutral-700 dark:text-neutral-400 dark:hover:border-emerald-600 dark:hover:text-emerald-400"
            aria-label="Scroll to top"
          >
            <ArrowUp size={18} />
          </button>
          <p className="text-sm text-neutral-500">
            &copy; {year} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

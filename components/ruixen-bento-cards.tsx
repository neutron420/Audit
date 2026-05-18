"use client"

import React from "react"
import { cn } from "@/lib/utils"
import Link from "next/link"

const cardContents = [
  {
    title: "100% Local-First Auditing",
    description:
      "No data leaves your machine. StackAudit scans codebases, databases, and Docker configurations completely locally to ensure zero credentials or configuration files leak to the cloud.",
  },
  {
    title: "Interactive TUI Console",
    description:
      "Launch a rich keyboard-driven dashboard right in your terminal. Drill down into security warnings, check service health metrics, and trace credentials without switching windows.",
  },
  {
    title: "Credentials Leak Auditing",
    description:
      "Scan configs, YAMLs, environment files, and scripts to instantly intercept unencrypted database passwords, exposed API keys, and SSH credentials before they cause damage. StackAudit uses high-fidelity rule matching to check thousands of combinations across your local directories, ensuring zero-overhead scans that fit perfectly into your daily developer workflow. Run interactive diagnostics on your local ports, verify Docker container health, and keep your workspace secure and standardized.",
  },  
  {
    title: "Automatic Git Safety Hooks",
    description:
      "Ensure security checks are built directly into your developer lifecycle. Automatically injects zero-overhead pre-commit hooks to block unsafe code from ever hitting remote repositories.",
  },
  {
    title: "Compiled Go Engine",
    description:
      "Engineered with a compiled native Go core. StackAudit evaluates thousands of complex rules, environment patterns, and container configs in a few milliseconds.",
  },
]

const PlusCard: React.FC<{
  className?: string
  title: string
  description: string
}> = ({
  className = "",
  title,
  description,
}) => {
  return (
    <div
      className={cn(
        "relative border border-dashed border-zinc-200 rounded-2xl p-6 bg-white flex flex-col justify-between",
        "hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/[0.02] transition-all duration-300 ease-out group h-full",
        className
      )}
    >
      <Link href="https://github.com/neutron420/StackAudit" className="h-full flex flex-col justify-between cursor-pointer">
        <CornerPlusIcons />
        {/* Content */}
        <div className="relative z-10 space-y-3">
          <h3 className="text-lg font-bold text-zinc-900 font-sans group-hover:text-blue-600 transition-colors duration-200">
            {title}
          </h3>
          <p className="text-zinc-500 text-sm leading-relaxed font-sans">{description}</p>
        </div>
      </Link>
    </div>
  )
}

const CornerPlusIcons = () => (
  <>
    <PlusIcon className="absolute -top-3 -left-3" />
    <PlusIcon className="absolute -top-3 -right-3" />
    <PlusIcon className="absolute -bottom-3 -left-3" />
    <PlusIcon className="absolute -bottom-3 -right-3" />
  </>
)

const PlusIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    width={24}
    height={24}
    strokeWidth="1.2"
    stroke="currentColor"
    className={`text-zinc-200 size-6 group-hover:text-blue-500 group-hover:rotate-90 transition-all duration-300 ease-out ${className}`}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
  </svg>
)

export default function RuixenBentoCards() {
  return (
    <section className="bg-white border-x border-b border-zinc-200 py-20">
      <div className="mx-auto container px-4 max-w-5xl">
        {/* Section Header at the Top */}
        <div className="max-w-3xl mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold text-zinc-900 tracking-tight leading-tight font-sans">
            Secure local environments.<br />
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Automate safety.</span>
          </h2>
          <p className="text-zinc-500 text-sm md:text-base leading-relaxed font-sans max-w-2xl">
            StackAudit brings production-grade compliance directly to your local workstation. Secure your containers, inspect configuration files, and protect your stack without friction.
          </p>
        </div>

        {/* Symmetric Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <PlusCard {...cardContents[0]} className="lg:col-span-1" />
          <PlusCard {...cardContents[1]} className="lg:col-span-1" />
          <PlusCard {...cardContents[4]} className="lg:col-span-1" />
          
          <PlusCard {...cardContents[2]} className="lg:col-span-2" />
          <PlusCard {...cardContents[3]} className="lg:col-span-1" />
        </div>
      </div>
    </section>
  )
}

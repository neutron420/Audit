"use client";

import Link from "next/link";
import {
  Mail,
  Shield,
  Terminal,
  Code
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const GithubIcon = (props: React.ComponentProps<"svg">) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const footerConfig = {
  description:
    "StackAudit empowers developers with modern terminal and dashboard diagnostics to scan, audit, and secure local development stacks instantly with zero external dependencies.",
  contact: {
    email: "support@stackaudit.sh",
  },
  socials: [
    { icon: GithubIcon, href: "https://github.com/neutron420/StackAudit" },
    { icon: Mail, href: "mailto:support@stackaudit.sh" },
  ],
  columns: [
    {
      title: "Product",
      links: [
        { label: "Features", href: "#" },
        { label: "Pricing", href: "#" },
        { label: "CLI Interface", href: "#" },
        { label: "Security Engine", href: "#" },
        { label: "Changelog", href: "#" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Documentation", href: "https://github.com/neutron420/StackAudit#readme" },
        { label: "GitHub Repository", href: "https://github.com/neutron420/StackAudit" },
        { label: "NPM Package", href: "https://www.npmjs.com/package/@riteshkumar04/stack-audit" },
        { label: "Installation Guide", href: "#" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", href: "#" },
        { label: "Terms of Service", href: "#" },
        { label: "Security Policy", href: "#" },
      ],
    },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-white border-t border-zinc-200 text-zinc-900 px-6 py-14">
      <div className="max-w-5xl mx-auto">
        {/* Top Section: Logo and Description */}
        <div className="mb-12">
          {/* Styled Wordmark Logo */}
          <div className="flex items-center gap-2.5 mb-6">
            <img src="/logo.jpg" alt="StackAudit Logo" className="size-7 rounded-md object-contain" />
            <span className="font-extrabold text-xl tracking-tight text-zinc-950">
              Stack<span className="text-blue-600">Audit</span>
            </span>
          </div>
          <p className="text-sm text-zinc-500 leading-relaxed max-w-xl">
            {footerConfig.description}
          </p>
        </div>

        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-8">
          {/* Left Side: Links */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 flex-1">
            {footerConfig.columns.map((col, idx) => (
              <div key={idx}>
                <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-4">
                  {col.title}
                </h3>
                <ul className="space-y-2.5">
                  {col.links.map((link, i) => (
                    <li key={i}>
                      <Link
                        href={link.href}
                        className="text-xs text-zinc-600 hover:text-blue-600 font-sans transition-colors duration-150"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Right Side: Enterprise Callout and Social */}
          <div className="lg:w-1/3">
            {/* Enterprise Card */}
            <Card className="shadow-xs border border-zinc-200 rounded-2xl mb-4 overflow-hidden bg-zinc-50/50">
              <CardContent className="p-5 space-y-4">
                <div>
                  <h4 className="text-sm font-bold text-zinc-900 flex items-center gap-1.5 font-sans">
                    <Shield className="size-4 text-blue-600" />
                    For Enterprise Teams
                  </h4>
                  <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                    Need advanced policy enforcement, automated CI integration, or unified reports for security teams?
                  </p>
                </div>
                <Button 
                  variant="default" 
                  className="w-full bg-zinc-900 hover:bg-zinc-800 text-white rounded-xl text-xs font-semibold py-2 cursor-pointer shadow-xs transition-all duration-150"
                  onClick={() => alert("Enterprise program contact forms coming soon, bro!")}
                >
                  Get In Touch
                </Button>
              </CardContent>
            </Card>

            {/* Quick Resources & Social Links */}
            <Card className="shadow-none border-none bg-transparent">
              <CardContent className="p-0">
                <div className="flex flex-wrap gap-4 items-center justify-between mt-4 pt-4 border-t border-zinc-100">
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Follow Development</p>
                    <div className="flex gap-2.5 mt-1.5">
                      {footerConfig.socials.map(({ icon: Icon, href }, idx) => (
                        <a 
                          key={idx} 
                          href={href} 
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-zinc-500 hover:text-blue-600 transition-colors duration-150 p-1 bg-zinc-100 hover:bg-blue-50 rounded-lg"
                        >
                          <Icon className="w-4 h-4" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-6 border-t border-zinc-100 flex flex-col md:flex-row justify-between items-center text-xs text-zinc-400 gap-4">
          <p>© {new Date().getFullYear()} StackAudit. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-blue-600">Privacy</Link>
            <Link href="#" className="hover:text-blue-600">Terms</Link>
            <Link href="#" className="hover:text-blue-600">Security</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

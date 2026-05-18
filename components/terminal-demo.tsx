"use client";
import { Terminal } from "@/components/ui/terminal";

export default function TerminalDemo() {
  return (
    <section className="w-full py-12 md:py-24 bg-white border-b border-zinc-200">
      <div className="max-w-3xl mx-auto text-center px-4 mb-10 space-y-3">
        <h2 className="text-3xl md:text-5xl font-bold text-zinc-900 tracking-tight">
          Watch StackAudit in Action
        </h2>
        <p className="text-zinc-500 text-sm md:text-base leading-relaxed max-w-xl mx-auto">
          Typewriter simulation of StackAudit CLI executing local diagnostic scans, intercepting leaks, and securing configurations instantly.
        </p>
      </div>

      <Terminal
        commands={[
          "stack run --local",
          "stack fix",
          "stack status",
        ]}
        outputs={{
          0: [
            "🔍 Scanning local stack configuration...",
            "📦 Docker Stack: 12 containers audited.",
            "⚠️ Warning: 'postgres-db' is exposed on public port 5432!",
            "🚨 Critical: 'api-service' contains exposed AWS_SECRET in env!",
            "🚨 Critical: 'redis-cache' has no auth password configured!",
          ],
          1: [
            "🔒 Moving exposed secrets to local encrypted environment store...",
            "⚡ Restricting Docker container ports to localhost...",
            "✔ 3 security configurations successfully patched.",
          ],
          2: [
            "🚀 All local systems diagnostic complete.",
            "🛡️ Stack health: 100% (Secure & Compliant)",
          ],
        }}
        username="developer@stackaudit"
        typingSpeed={50}
        delayBetweenCommands={1500}
      />
    </section>
  );
}

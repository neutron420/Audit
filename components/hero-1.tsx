'use client';

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { RocketIcon, ArrowRightIcon, Terminal as TerminalIcon } from "lucide-react";
import { LogoCloud } from "@/components/logo-cloud-3";
import { Terminal } from "@/components/ui/terminal";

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

export function HeroSection() {
	return (
		<section className="mx-auto w-full max-w-5xl">
			{/* Top Shades */}
			<div
				aria-hidden="true"
				className="absolute inset-0 isolate hidden overflow-hidden contain-strict lg:block"
			>
				<div className="absolute inset-0 -top-14 isolate -z-10 bg-[radial-gradient(35%_80%_at_49%_0%,--theme(--color-foreground/.08),transparent)] contain-strict" />
			</div>

			{/* X Bold Faded Borders */}
			<div
				aria-hidden="true"
				className="absolute inset-0 mx-auto hidden min-h-screen w-full max-w-5xl lg:block"
			>
				<div className="mask-y-from-80% mask-y-to-100% absolute inset-y-0 left-0 z-10 h-full w-px bg-foreground/15" />
				<div className="mask-y-from-80% mask-y-to-100% absolute inset-y-0 right-0 z-10 h-full w-px bg-foreground/15" />
			</div>

			{/* main content */}

			<div className="relative flex flex-col items-center justify-center gap-5 pt-32 pb-30">
				{/* X Content Faded Borders */}
				<div
					aria-hidden="true"
					className="absolute inset-0 -z-1 size-full overflow-hidden"
				>
					<div className="absolute inset-y-0 left-4 w-px bg-linear-to-b from-transparent via-border to-border md:left-8" />
					<div className="absolute inset-y-0 right-4 w-px bg-linear-to-b from-transparent via-border to-border md:right-8" />
					<div className="absolute inset-y-0 left-8 w-px bg-linear-to-b from-transparent via-border/50 to-border/50 md:left-12" />
					<div className="absolute inset-y-0 right-8 w-px bg-linear-to-b from-transparent via-border/50 to-border/50 md:right-12" />
				</div>

				<a
					className={cn(
						"group mx-auto flex w-fit items-center gap-3 rounded-full border border-zinc-200 bg-white px-3 py-1 shadow hover:border-blue-300 hover:text-blue-600 transition-colors duration-200",
						"fade-in slide-in-from-bottom-10 animate-in fill-mode-backwards delay-500 duration-500 ease-out"
					)}
					href="https://github.com/neutron420/StackAudit/releases/tag/v1.0.8"
					target="_blank"
					rel="noopener noreferrer"
				>
					<RocketIcon className="size-3 text-blue-500 group-hover:animate-bounce" />
					<span className="text-xs font-sans">shipped v1.0.8 on NPM!</span>
					<span className="block h-5 border-l border-zinc-200" />

					<ArrowRightIcon className="size-3 duration-150 ease-out group-hover:translate-x-1" />
				</a>

				<h1
					className={cn(
						"fade-in slide-in-from-bottom-10 animate-in text-balance fill-mode-backwards text-center text-4xl font-bold tracking-tight delay-100 duration-500 ease-out md:text-5xl lg:text-6xl text-zinc-900",
						"text-shadow-[0_0px_50px_theme(--color-foreground/.1)]"
					)}
				>
					Local-First Backend <br /> <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Health & Security Audit</span>
				</h1>

				<p className="fade-in slide-in-from-bottom-10 mx-auto max-w-md animate-in fill-mode-backwards text-center text-xs font-sans text-zinc-500 tracking-normal delay-200 duration-500 ease-out sm:text-sm">
					The ultra-fast, local-first CLI tool and interactive TUI dashboard <br /> to scan, audit, and secure your local development stack in seconds.
				</p>

				<div className="fade-in slide-in-from-bottom-10 flex animate-in flex-row flex-wrap items-center justify-center gap-3 fill-mode-backwards pt-2 delay-300 duration-500 ease-out">
					<Button 
						className="rounded-full bg-blue-600 text-white hover:bg-blue-700 border border-blue-600 shadow-md shadow-blue-500/10 cursor-pointer duration-200" 
						size="lg"
						onClick={() => window.open('https://github.com/neutron420/StackAudit', '_blank')}
					>
						<GithubIcon className="size-4 mr-2" />{" "}
						View on GitHub
					</Button>
					<Button 
						className="rounded-full bg-white text-zinc-900 hover:bg-zinc-50 border border-zinc-200 cursor-pointer duration-200" 
						size="lg"
						onClick={() => {
							navigator.clipboard.writeText('npm install -g @riteshkumar04/stack-audit');
							alert('Copied setup command to clipboard, bro!');
						}}
					>
						<TerminalIcon className="size-4 mr-2 text-blue-500" />{" "}
						Copy Install Command
					</Button>
				</div>
			</div>
		</section>
	);
}

export function LogosSection() {
	return (
		<section className="relative space-y-4 border-t pt-6 pb-10 border-zinc-200">
			<h2 className="text-center font-medium text-lg text-muted-foreground tracking-tight md:text-xl">
				Trusted by <span className="text-foreground">experts</span>
			</h2>
			<div className="relative z-10 mx-auto max-w-4xl">
				<LogoCloud logos={logos} />
			</div>
		</section>
	);
}

export function TerminalDemoSection() {
	return (
		<section className="relative w-full max-w-5xl mx-auto px-4 py-16 border-t border-zinc-200">
			<div className="text-center mb-10 space-y-2">
				<h3 className="text-2xl md:text-3xl font-bold tracking-tight text-zinc-900">
					See StackAudit in Action
				</h3>
				<p className="text-zinc-500 text-sm max-w-md mx-auto">
					Install the global binary and run a full local diagnostics sweep in less than 5 seconds.
				</p>
			</div>

			<div className="w-full max-w-3xl mx-auto">
				<Terminal
					commands={[
						"stack",
						"F",
						"stack status",
					]}
					outputs={{
						0: [
							"[info] Initializing local diagnostics sweep...",
							"[info] Launching interactive StackAudit TUI Dashboard...",
							"+------------------------------------------------------+",
							"|  StackAudit Terminal Dashboard v1.0.10               |",
							"+------------------------------------------------------+",
							"|  STATUS: FAIL (Score 48/100)  TYPE: LOCAL DEVSWEEP   |",
							"+------------------------------------------------------+",
							"|  [x] SECRETS LEAK AUDIT: 2 Violations                |",
							"|      configs/deploy.yaml -> AWS_SECRET_ACCESS_KEY    |",
							"|      docker-compose.yml -> POSTGRES_PASSWORD         |",
							"|                                                      |",
							"|  [!] DOCKER CONTAINERS: 3 Active (1 Warning)         |",
							"|      postgres-db (Exposed publicly on port 5432)     |",
							"|      redis-cache (No authentication password set)    |",
							"|                                                      |",
							"|  [o] PORTS & SOCKETS: 0 Vulnerable                   |",
							"+------------------------------------------------------+",
							"|  Press 'F' to automatically fix all configuration   |",
							"+------------------------------------------------------+",
						],
						1: [
							"[info] Executing automatic baseline patching...",
							"[success] Restricted 'postgres-db' socket binding to localhost (127.0.0.1)",
							"[success] Generated secure 32-character auth password for 'redis-cache'",
							"[success] Encrypted exposed AWS credentials to local secure dotenv store",
							"[info] Re-scanning local environment stack...",
						],
						2: [
							"+------------------------------------------------------+",
							"|  StackAudit Terminal Dashboard v1.0.10               |",
							"+------------------------------------------------------+",
							"|  STATUS: PASS (Score 100/100) TYPE: LOCAL DEVSWEEP   |",
							"+------------------------------------------------------+",
							"|  [o] SECRETS LEAK AUDIT: Clean (0 exposed credentials) |",
							"|                                                      |",
							"|  [o] DOCKER CONTAINERS: 3 Active (All secure)        |",
							"|                                                      |",
							"|  [o] PORTS & SOCKETS: 0 Vulnerable                   |",
							"+------------------------------------------------------+",
							"|  Diagnostics complete. Press 'q' or Ctrl+C to exit.  |",
							"+------------------------------------------------------+",
						],
					}}
					username="developer@stackaudit"
					typingSpeed={40}
					delayBetweenCommands={2000}
				/>
			</div>
		</section>
	);
}

const logos = [
	{
		component: (
			<div className="flex items-center shrink-0 select-none">
				<img 
					src="/aceternity-ui.png" 
					alt="Aceternity UI Logo" 
					className="h-9 md:h-11 w-auto pointer-events-none select-none object-contain" 
				/>
			</div>
		),
		alt: "Aceternity UI Logo",
	},
	{
		component: (
			<div className="flex items-center gap-1.5 select-none shrink-0">
				<img 
					src="/download.png" 
					alt="Kokonut UI Logo" 
					className="h-5 md:h-6 w-auto pointer-events-none object-contain" 
				/>
				<span className="font-sans font-bold text-[12px] md:text-[14px] tracking-tight text-zinc-800">
					Kokonut UI
				</span>
			</div>
		),
		alt: "Kokonut UI Logo",
	},
	{
		component: (
			<div className="flex items-center gap-1.5 select-none shrink-0 text-zinc-800">
				<svg className="h-5 w-auto text-zinc-800 fill-current" viewBox="0 0 24 24" strokeWidth="0">
					<path d="M21.743 12.316a3.84 3.84 0 0 0-.17-.978 3.843 3.843 0 0 0-.583-.984c.143-.377.202-.782.172-1.187a3.81 3.81 0 0 0-.414-1.42 3.868 3.868 0 0 0-.847-1.146 3.856 3.856 0 0 0-1.144-.848 3.81 3.81 0 0 0-1.42-.414 3.86 3.86 0 0 0-2.167.41c-.37-.145-.765-.213-1.163-.2a3.832 3.832 0 0 0-1.41.385 3.836 3.836 0 0 0-1.142.846 3.835 3.835 0 0 0-.846 1.142 3.83 3.83 0 0 0-.385 1.41c-.398-.013-.793.055-1.163.2a3.854 3.854 0 0 0-2.167-.41 3.81 3.81 0 0 0-1.42.414 3.856 3.856 0 0 0-1.144.848c-.352.348-.636.756-.847 1.146-.245.45-.386.945-.414 1.42-.03.405.029.81.172 1.187-.245.295-.444.629-.583.984a3.84 3.84 0 0 0-.17.978c0 .484.09.962.268 1.41a3.87 3.87 0 0 0 .584.984c-.143.376-.202.78-.172 1.186.028.475.17.97.414 1.42.211.39.495.798.847 1.146.348.352.756.636 1.144.848.45.245.945.386 1.42.414.398.013.793-.055 1.163-.2a3.854 3.854 0 0 0 2.167.41c.475-.028.97-.17 1.42-.414a3.836 3.836 0 0 0 1.142-.846 3.835 3.835 0 0 0 .846-1.142c.145-.37.213-.765.2-1.163.37.145.765.213 1.163.2a3.854 3.854 0 0 0 2.167-.41c.475-.028.97-.17 1.42-.414a3.836 3.836 0 0 0 1.142-.846 3.835 3.835 0 0 0 .846-1.142c.145-.37.213-.765.2-1.163.37.145.765.213 1.163.2a3.854 3.854 0 0 0 2.167-.41c.475-.028.97-.17 1.42-.414a3.836 3.836 0 0 0 1.142-.846 3.835 3.835 0 0 0 .846-1.142c.145-.37.213-.765.2-1.163.37.145.765.213 1.163.2a3.854 3.854 0 0 0 2.167-.41c.475-.028.97-.17 1.42-.414a3.836 3.836 0 0 0 1.142-.846 3.835 3.835 0 0 0 .846-1.142c.145-.37.213-.765.2-1.163.37.145.765.213 1.163.2zm-11.666 4.31l-3.327-1.92v-3.84l3.327-1.92 3.327 1.92v3.84l-3.327 1.92z"/>
				</svg>
				<span className="font-sans font-bold text-[12px] md:text-[14px] tracking-tight text-zinc-800">
					OpenAI
				</span>
			</div>
		),
		alt: "OpenAI Logo",
	},
	{
		component: (
			<div className="flex items-center gap-1.5 select-none shrink-0 text-zinc-900">
				<svg className="h-4.5 w-auto text-zinc-900 fill-current" viewBox="0 0 76 65">
					<path d="M37.527 0L75.053 65H0L37.527 0Z"/>
				</svg>
				<span className="font-sans font-bold text-[12px] md:text-[14px] tracking-tight text-zinc-900">
					Vercel
				</span>
			</div>
		),
		alt: "Vercel Logo",
	},
	{
		component: (
			<div className="flex items-center gap-1.5 select-none shrink-0 text-zinc-800">
				<svg className="h-4.5 md:h-5 w-auto text-zinc-800" fill="currentColor" viewBox="0 0 24 24">
					<path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482C19.138 20.197 22 16.44 22 12.017 22 6.484 17.522 2 12 2z"/>
				</svg>
				<span className="font-sans font-bold text-[12px] md:text-[14px] tracking-tight text-zinc-800">
					GitHub
				</span>
			</div>
		),
		alt: "GitHub Logo",
	},
	{
		component: (
			<div className="flex items-center gap-1.5 select-none shrink-0 text-zinc-800">
				<div className="w-5 h-5 rounded-md bg-amber-700/10 border border-amber-700/20 flex items-center justify-center text-[11px] text-amber-800 font-serif font-black select-none leading-none shadow-xs">
					C
				</div>
				<span className="font-sans font-bold text-[12px] md:text-[14px] tracking-tight text-zinc-800">
					Claude AI
				</span>
			</div>
		),
		alt: "Claude AI Logo",
	},
	{
		component: (
			<div className="flex items-center gap-1.5 select-none shrink-0 text-zinc-800">
				<svg className="h-4.5 w-auto text-emerald-500 fill-current" viewBox="0 0 24 24">
					<path d="M21.362 9.354H12 V.3a.3.3 0 0 0-.534-.187L1.312 13.067a.3.3 0 0 0 .227.48H12v9.054a.3.3 0 0 0 .534.187l10.154-12.954a.3.3 0 0 0-.226-.48z"/>
				</svg>
				<span className="font-sans font-bold text-[12px] md:text-[14px] tracking-tight text-zinc-800">
					Supabase
				</span>
			</div>
		),
		alt: "Supabase Logo",
	},
	{
		component: (
			<div className="flex items-center gap-1.5 select-none shrink-0 text-zinc-800">
				<svg className="h-4.5 w-auto text-zinc-800 fill-current" viewBox="0 0 24 24">
					<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1-v-3c0-.55-.45-1-1-1H8v-2h2v2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
				</svg>
				<span className="font-sans font-bold text-[12px] md:text-[14px] tracking-tight text-zinc-800">
					Turso
				</span>
			</div>
		),
		alt: "Turso Logo",
	},
];
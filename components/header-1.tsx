'use client';
import React from 'react';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { MenuToggleIcon } from '@/components/menu-toggle-icon';
import { useScroll } from '@/components/use-scroll';
import { createPortal } from 'react-dom';

export function Header() {
	const [open, setOpen] = React.useState(false);
	const scrolled = useScroll(10);

	const links = [
		{
			label: 'Documentation',
			href: 'https://github.com/neutron420/StackAudit#readme',
		},
		{
			label: 'GitHub',
			href: 'https://github.com/neutron420/StackAudit',
		},
		{
			label: 'NPM',
			href: 'https://www.npmjs.com/package/@riteshkumar04/stack-audit',
		},
	];

	React.useEffect(() => {
		if (open) {
			document.body.style.overflow = 'hidden';
		} else {
			document.body.style.overflow = '';
		}
		return () => {
			document.body.style.overflow = '';
		};
	}, [open]);

	return (
		<header
			className={cn('sticky top-0 z-50 w-full transition-all duration-200', {
				'bg-white/80 supports-[backdrop-filter]:bg-white/80 backdrop-blur-md':
					scrolled,
			})}
		>
			<nav className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-4">
				<div className="hover:bg-accent rounded-md p-2 flex items-center gap-2.5 cursor-pointer">
					<img src="/logo.jpg" alt="StackAudit Logo" className="size-6 rounded-md object-contain" />
					<span className="font-bold text-lg tracking-tight text-zinc-900">Stack<span className="text-blue-600">Audit</span></span>
				</div>
				<div className="hidden items-center gap-1 md:flex">
					{/* Documentation Link */}
					<a 
						className={cn(buttonVariants({ variant: 'ghost' }), 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50/50 flex items-center gap-1.5 px-3 cursor-pointer duration-150 rounded-md')} 
						href="https://github.com/neutron420/StackAudit#readme" 
						target="_blank" 
						rel="noopener noreferrer"
					>
						<svg className="size-4 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
							<path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
						</svg>
						<span className="text-sm font-sans font-medium">Documentation</span>
					</a>

					{/* GitHub Link with Gold Star Badge */}
					<a 
						className={cn(buttonVariants({ variant: 'ghost' }), 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50/50 flex items-center gap-1.5 px-3 cursor-pointer duration-150 group rounded-md')} 
						href="https://github.com/neutron420/StackAudit" 
						target="_blank" 
						rel="noopener noreferrer"
					>
						<svg className="size-4 text-zinc-400 group-hover:text-zinc-900 transition-colors" fill="currentColor" viewBox="0 0 24 24">
							<path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482C19.138 20.197 22 16.44 22 12.017 22 6.484 17.522 2 12 2z"/>
						</svg>
						<span className="text-sm font-sans font-medium">GitHub</span>
						<span className="px-1.5 py-0.5 text-[10px] font-extrabold bg-amber-500/10 text-amber-600 border border-amber-500/20 rounded-full flex items-center gap-0.5 shadow-xs">
							<svg className="size-2.5 fill-amber-500 stroke-amber-500" viewBox="0 0 24 24">
								<path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
							</svg>
							1.4k
						</span>
					</a>

					{/* NPM Link */}
					<a 
						className={cn(buttonVariants({ variant: 'ghost' }), 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50/50 flex items-center gap-1.5 px-3 cursor-pointer duration-150 group rounded-md')} 
						href="https://www.npmjs.com/package/@riteshkumar04/stack-audit" 
						target="_blank" 
						rel="noopener noreferrer"
					>
						<svg className="size-4 text-zinc-400 group-hover:text-zinc-900 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
							<path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
						</svg>
						<span className="text-sm font-sans font-medium">NPM</span>
						<span className="px-1.5 py-0.5 text-[10px] font-bold bg-rose-500/10 text-rose-600 border border-rose-500/20 rounded-full flex items-center shadow-xs">
							1k+
						</span>
					</a>

					{/* Install CLI CTA Button */}
					<Button 
						className="bg-blue-600 text-white hover:bg-blue-700 active:scale-98 cursor-pointer flex items-center gap-1.5 ml-2 group duration-150 rounded-md font-semibold px-4 shadow-sm"
						onClick={() => {
							navigator.clipboard.writeText('npm install -g @riteshkumar04/stack-audit');
							alert('Copied setup command to clipboard, bro!');
						}}
					>
						<svg className="size-3.5 text-blue-200 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
							<path strokeLinecap="round" strokeLinejoin="round" d="M8 9l3 3-3 3m5 0h3" />
						</svg>
						<span className="text-sm font-sans font-medium">Install CLI</span>
					</Button>
				</div>
				<Button
					size="icon"
					variant="ghost"
					onClick={() => setOpen(!open)}
					className="md:hidden size-9 hover:bg-zinc-100 active:scale-95 duration-100 border-0 text-zinc-600 rounded-lg flex items-center justify-center"
					aria-expanded={open}
					aria-controls="mobile-menu"
					aria-label="Toggle menu"
				>
					<MenuToggleIcon open={open} className="size-5" duration={300} />
				</Button>
			</nav>
			<MobileMenu open={open} className="flex flex-col justify-between gap-4">
				<div className="grid gap-y-3">
					{/* Documentation Mobile */}
					<a 
						className="flex items-center justify-between p-4 rounded-xl border border-zinc-100 bg-zinc-50/50 hover:bg-zinc-50 transition-all duration-200 cursor-pointer"
						href="https://github.com/neutron420/StackAudit#readme"
						target="_blank" 
						rel="noopener noreferrer"
					>
						<div className="flex items-center gap-3">
							<div className="p-2 rounded-lg bg-zinc-100 text-zinc-600">
								<svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
									<path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
								</svg>
							</div>
							<div className="flex flex-col text-left">
								<span className="text-sm font-semibold text-zinc-800">Documentation</span>
								<span className="text-[11px] text-zinc-500">Read setup guides and usage</span>
							</div>
						</div>
						<svg className="size-4 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
							<path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
						</svg>
					</a>

					{/* GitHub Mobile */}
					<a 
						className="flex items-center justify-between p-4 rounded-xl border border-zinc-100 bg-zinc-50/50 hover:bg-zinc-50 transition-all duration-200 cursor-pointer"
						href="https://github.com/neutron420/StackAudit"
						target="_blank" 
						rel="noopener noreferrer"
					>
						<div className="flex items-center gap-3">
							<div className="p-2 rounded-lg bg-amber-50 text-amber-600 border border-amber-100">
								<svg className="size-5" fill="currentColor" viewBox="0 0 24 24">
									<path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482C19.138 20.197 22 16.44 22 12.017 22 6.484 17.522 2 12 2z"/>
								</svg>
							</div>
							<div className="flex flex-col text-left">
								<div className="flex items-center gap-1.5">
									<span className="text-sm font-semibold text-zinc-800">GitHub</span>
									<span className="px-1.5 py-0.5 text-[9px] font-extrabold bg-amber-500/10 text-amber-600 border border-amber-500/20 rounded-full flex items-center gap-0.5 shadow-xs">
										<svg className="size-2.5 fill-amber-500 stroke-amber-500" viewBox="0 0 24 24">
											<path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
										</svg>
										1.4k
									</span>
								</div>
								<span className="text-[11px] text-zinc-500">Explore open source code</span>
							</div>
						</div>
						<svg className="size-4 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
							<path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
						</svg>
					</a>

					{/* NPM Mobile */}
					<a 
						className="flex items-center justify-between p-4 rounded-xl border border-zinc-100 bg-zinc-50/50 hover:bg-zinc-50 transition-all duration-200 cursor-pointer"
						href="https://www.npmjs.com/package/@riteshkumar04/stack-audit"
						target="_blank" 
						rel="noopener noreferrer"
					>
						<div className="flex items-center gap-3">
							<div className="p-2 rounded-lg bg-rose-50 text-rose-600 border border-rose-100">
								<svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
									<path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
								</svg>
							</div>
							<div className="flex flex-col text-left">
								<div className="flex items-center gap-1.5">
									<span className="text-sm font-semibold text-zinc-800">NPM</span>
									<span className="px-1.5 py-0.5 text-[9px] font-bold bg-rose-500/10 text-rose-600 border border-rose-500/20 rounded-full flex items-center shadow-xs">
										1k+
									</span>
								</div>
								<span className="text-[11px] text-zinc-500">Install via global npm command</span>
							</div>
						</div>
						<svg className="size-4 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
							<path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
						</svg>
					</a>
				</div>
				<div className="flex flex-col gap-2 mt-auto">
					<Button 
						className="w-full bg-blue-600 text-white hover:bg-blue-700 active:scale-98 cursor-pointer flex items-center justify-center gap-2 font-semibold shadow-md py-6 rounded-xl text-sm"
						onClick={() => {
							navigator.clipboard.writeText('npm install -g @riteshkumar04/stack-audit');
							alert('Copied setup command to clipboard, bro!');
						}}
					>
						<svg className="size-4 text-blue-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
							<path strokeLinecap="round" strokeLinejoin="round" d="M8 9l3 3-3 3m5 0h3" />
						</svg>
						<span className="font-sans font-medium">Copy CLI Install Command</span>
					</Button>
				</div>
			</MobileMenu>
		</header>
	);
}

type MobileMenuProps = React.ComponentProps<'div'> & {
	open: boolean;
};

function MobileMenu({ open, children, className, ...props }: MobileMenuProps) {
	if (!open || typeof window === 'undefined') return null;

	return createPortal(
		<div
			id="mobile-menu"
			className={cn(
				'bg-white/95 supports-[backdrop-filter]:bg-white/80 backdrop-blur-xl',
				'fixed top-14 right-0 bottom-0 left-0 z-40 flex flex-col overflow-hidden border-t border-zinc-100 md:hidden',
			)}
		>
			<div
				data-slot={open ? 'open' : 'closed'}
				className={cn(
					'data-[slot=open]:animate-in data-[slot=open]:slide-in-from-top-4 duration-300 ease-out',
					'size-full p-6 flex flex-col justify-between',
					className,
				)}
				{...props}
			>
				{children}
			</div>
		</div>,
		document.body,
	);
}



export const WordmarkIcon = (props: React.ComponentProps<"svg">) => (
  <svg viewBox="0 0 84 24" fill="currentColor" {...props}>
    <path d="M45.035 23.984c-1.34-.062-2.566-.441-3.777-1.16-1.938-1.152-3.465-3.187-4.02-5.36-.199-.784-.238-1.128-.234-2.058 0-.691.008-.87.062-1.207.23-1.5.852-2.883 1.852-4.144.297-.371 1.023-1.09 1.41-1.387 1.399-1.082 2.84-1.68 4.406-1.816.536-.047 1.528-.02 2.047.054 1.227.184 2.227.543 3.106 1.121 1.277.84 2.5 2.184 3.367 3.7.098.168.172.308.172.312-.004 0-1.047.723-2.32 1.598l-2.711 1.867c-.61.422-2.91 2.008-2.993 2.062l-.074.047-1-1.574c-.55-.867-1.008-1.594-1.012-1.61-.007-.019.922-.648 2.188-1.476 1.215-.793 2.2-1.453 2.191-1.46-.02-.032-.508-.27-.691-.34a5 5 0 0 0-.465-.13c-.371-.09-1.105-.125-1.426-.07-1.285.219-2.336 1.3-2.777 2.852-.215.761-.242 1.636-.074 2.355.129.527.383 1.102.691 1.543.234.332.727.82 1.047 1.031.664.434 1.195.586 1.969.555.613-.023 1.027-.129 1.64-.426 1.184-.574 2.16-1.554 2.828-2.843.122-.235.208-.372.227-.368.082.032 3.77 1.938 3.79 1.961.034.032-.407.93-.696 1.414a12 12 0 0 1-1.051 1.477c-.36.422-1.102 1.14-1.492 1.445a9.9 9.9 0 0 1-3.23 1.684 9.2 9.2 0 0 1-2.95.351M74.441 23.996c-1.488-.043-2.8-.363-4.066-.992-1.687-.848-2.992-2.14-3.793-3.774-.605-1.234-.863-2.402-.863-3.894.004-1.149.176-2.156.527-3.11.14-.378.531-1.171.75-1.515 1.078-1.703 2.758-2.934 4.805-3.524.847-.242 1.465-.332 2.433-.351 1.032-.024 1.743.055 2.48.277l.31.09.007 2.48c.004 1.364 0 2.481-.008 2.481a1 1 0 0 1-.12-.055c-.688-.347-2.09-.488-2.962-.296-.754.167-1.296.453-1.785.945a3.7 3.7 0 0 0-1.043 2.11c-.047.382-.02 1.109.055 1.437a3.4 3.4 0 0 0 .941 1.738c.75.75 1.715 1.102 2.875 1.05.645-.03 1.118-.14 1.563-.366q1.721-.864 2.02-3.145c.035-.293.042-1.266.042-7.957V0H84l-.012 8.434c-.008 7.851-.011 8.457-.054 8.757-.196 1.274-.586 2.25-1.301 3.243-1.293 1.808-3.555 3.07-6.145 3.437-.664.098-1.43.14-2.047.125M9.848 23.574a14 14 0 0 1-1.137-.152c-2.352-.426-4.555-1.781-6.117-3.774-.27-.335-.75-1.05-.95-1.406-1.156-2.047-1.695-4.27-1.64-6.77.047-1.995.43-3.66 1.23-5.316.524-1.086 1.04-1.87 1.793-2.715C4.567 1.72 6.652.535 8.793.171 9.68.02 10.093 0 12.297 0h1.789v5.441l-.961.016c-2.36.04-3.441.215-4.441.719-.836.414-1.278.879-1.895 1.976-.219.399-.535 1.02-.535 1.063 0 .02 1.285.027 3.918.027h3.914v5.113h-3.914c-2.54 0-3.918.008-3.918.028 0 .05.254.597.441.953.344.656.649 1.086 1.051 1.48.668.657 1.356.985 2.445 1.16.645.106 1.274.145 2.61.16l1.285.016v5.442l-2.055-.004a120 120 0 0 1-2.183-.016M16.469 14.715c0-5.504.011-9.04.031-9.29a5.54 5.54 0 0 1 1.527-3.48c.778-.82 1.922-1.457 3.118-1.734C21.915.035 22.422 0 24.39 0h1.652v4.914h-1.426c-1.324 0-1.445.004-1.644.055-.739.191-1.059.699-1.106 1.754l-.015.355h4.191v4.914h-4.184v11.602h-5.39ZM27.023 14.727c0-5.223.012-9.04.028-9.278.129-1.98 1.234-3.68 3.012-4.62.87-.462 1.777-.716 2.851-.802A61 61 0 0 1 34.945 0h1.649v4.914h-1.426c-1.32 0-1.441.004-1.64.055-.739.191-1.063.699-1.106 1.754l-.02.355h4.192v4.914H32.41v11.602h-5.387ZM55.48 15.406V7.22h4.66v1.363c0 1.3.005 1.363.051 1.363.04 0 .075-.054.133-.203.38-.98.969-1.68 1.711-2.031.563-.266 1.422-.43 2.492-.48l.414-.02v4.914l-.414.035c-.738.063-1.597.195-2.058.313-.297.082-.688.28-.875.449-.324.289-.532.703-.625 1.254-.094.547-.098.879-.098 5.144v4.274h-5.39Zm0 0" />
  </svg>
);

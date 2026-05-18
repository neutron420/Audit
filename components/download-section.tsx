"use client"

import React from "react"

interface OSDetails {
  id: string
  name: string
  subtitle: string
  description: string
  icon: React.ReactNode
  downloads: {
    label: string
    url: string
    isPrimary: boolean
  }[]
}

export default function DownloadSection() {
  const osList: OSDetails[] = [
    {
      id: "macos",
      name: "macOS",
      subtitle: "Universal macOS Support",
      description: "Fully optimized native binary for Apple M1/M2/M3 Apple Silicon and Intel chips. Pre-compiled and fully notarized for secure, warning-free macOS installation.",
      downloads: [
        {
          label: "Download Apple Silicon (M1/M2/M3)",
          url: "https://github.com/neutron420/StackAudit/releases/download/v1.0.10/stack_1.0.10_darwin_arm64.tar.gz",
          isPrimary: true
        },
        {
          label: "macOS Intel Chip (AMD64)",
          url: "https://github.com/neutron420/StackAudit/releases/download/v1.0.10/stack_1.0.10_darwin_amd64.tar.gz",
          isPrimary: false
        }
      ],
      icon: (
        <svg className="size-6 text-zinc-800" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.078-2.04 0-3.905 1.158-4.966 3.002-2.117 3.69-.54 9.151 1.519 12.114 1.012 1.454 2.193 3.076 3.771 3.012 1.51-.061 2.083-.974 3.907-.974 1.824 0 2.34.974 3.914.941 1.606-.031 2.626-1.477 3.633-2.934 1.162-1.696 1.646-3.336 1.674-3.418-.035-.016-3.212-1.218-3.246-4.856-.027-3.04 2.508-4.505 2.62-4.573-1.436-2.078-3.647-2.31-4.425-2.368-1.85-.152-3.21 1.078-4.738 1.078zM15.975 4.1c.828-1.013 1.39-2.42 1.238-3.83-1.21.05-2.673.805-3.543 1.819-.757.87-1.42 2.296-1.246 3.69 1.348.106 2.723-.667 3.551-1.679z" />
        </svg>
      )
    },
    {
      id: "windows",
      name: "Windows",
      subtitle: "Windows 10 / 11 Systems",
      description: "Pre-compiled Windows binary built for x64 architecture and ARM64 systems. Works out-of-the-box inside standard PowerShell, CMD, and Windows Terminal.",
      downloads: [
        {
          label: "Download Windows x64",
          url: "https://github.com/neutron420/StackAudit/releases/download/v1.0.10/stack_1.0.10_windows_amd64.zip",
          isPrimary: true
        },
        {
          label: "Windows ARM64",
          url: "https://github.com/neutron420/StackAudit/releases/download/v1.0.10/stack_1.0.10_windows_arm64.zip",
          isPrimary: false
        },
        {
          label: "Windows 32-bit",
          url: "https://github.com/neutron420/StackAudit/releases/download/v1.0.10/stack_1.0.10_windows_386.zip",
          isPrimary: false
        }
      ],
      icon: (
        <svg className="size-6 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
          <path d="M0 3.449L9.75 2.1v9.45H0V3.449zM0 12.45h9.75v9.45L0 20.551V12.45zM10.95 1.95L24 0v11.55H10.95V1.95zM10.95 12.45H24v11.55l-13.05-1.95V12.45z" />
        </svg>
      )
    },
    {
      id: "linux",
      name: "Linux",
      subtitle: "All Linux Distributions Compatible",
      description: "100% compatible with ALL Linux distros (Ubuntu, Debian, Fedora, Arch, RedHat, Alpine, CentOS, etc.). Single static binary with zero external dependencies.",
      downloads: [
        {
          label: "Download Linux amd64 (.tar.gz)",
          url: "https://github.com/neutron420/StackAudit/releases/download/v1.0.10/stack_1.0.10_linux_amd64.tar.gz",
          isPrimary: true
        },
        {
          label: "Linux arm64 (.tar.gz)",
          url: "https://github.com/neutron420/StackAudit/releases/download/v1.0.10/stack_1.0.10_linux_arm64.tar.gz",
          isPrimary: false
        },
        {
          label: "Debian/Ubuntu amd64 (.deb)",
          url: "https://github.com/neutron420/StackAudit/releases/download/v1.0.10/stack_1.0.10_linux_amd64.deb",
          isPrimary: false
        },
        {
          label: "Debian/Ubuntu arm64 (.deb)",
          url: "https://github.com/neutron420/StackAudit/releases/download/v1.0.10/stack_1.0.10_linux_arm64.deb",
          isPrimary: false
        },
        {
          label: "RedHat/Fedora amd64 (.rpm)",
          url: "https://github.com/neutron420/StackAudit/releases/download/v1.0.10/stack_1.0.10_linux_amd64.rpm",
          isPrimary: false
        },
        {
          label: "RedHat/Fedora arm64 (.rpm)",
          url: "https://github.com/neutron420/StackAudit/releases/download/v1.0.10/stack_1.0.10_linux_arm64.rpm",
          isPrimary: false
        }
      ],
      icon: (
        <img 
          src="https://download.logo.wine/logo/Linux/Linux-Logo.wine.png" 
          alt="Linux Logo" 
          className="w-12 h-12 -mx-2 -my-2 object-contain" 
        />
      )
    }
  ]

  // Tabbed Command Terminal Copier State
  const [activeTab, setActiveTab] = React.useState<'bash' | 'powershell' | 'npm' | 'go'>('bash')
  const [copied, setCopied] = React.useState(false)

  const commands = {
    bash: 'curl -sSL https://raw.githubusercontent.com/neutron420/StackAudit/main/scripts/install.sh | sh',
    powershell: 'iwr https://raw.githubusercontent.com/neutron420/StackAudit/main/scripts/install.ps1 | iex',
    npm: 'npm install -g @riteshkumar04/stack-audit',
    go: 'go install github.com/neutron420/stack/cmd/stack@latest'
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(commands[activeTab])
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // Symmetrical realistic shell syntax highlighter (Light Mode Colors!)
  const renderSyntax = () => {
    switch (activeTab) {
      case 'bash':
        return (
          <>
            <span className="text-indigo-600 font-bold select-none">curl</span>{" "}
            <span className="text-zinc-400 select-none">-sSL</span>{" "}
            <span className="text-emerald-600 font-semibold">https://raw.githubusercontent.com/neutron420/StackAudit/main/scripts/install.sh</span>{" "}
            <span className="text-zinc-400 select-none">|</span>{" "}
            <span className="text-indigo-600 font-bold select-none">sh</span>
          </>
        )
      case 'powershell':
        return (
          <>
            <span className="text-indigo-600 font-bold select-none">iwr</span>{" "}
            <span className="text-emerald-600 font-semibold">https://raw.githubusercontent.com/neutron420/StackAudit/main/scripts/install.ps1</span>{" "}
            <span className="text-zinc-400 select-none">|</span>{" "}
            <span className="text-indigo-600 font-bold select-none">iex</span>
          </>
        )
      case 'npm':
        return (
          <>
            <span className="text-amber-600 font-bold select-none">npm</span>{" "}
            <span className="text-zinc-400 select-none">install</span>{" "}
            <span className="text-zinc-400 select-none">-g</span>{" "}
            <span className="text-emerald-600 font-semibold">@riteshkumar04/stack-audit</span>
          </>
        )
      case 'go':
        return (
          <>
            <span className="text-cyan-600 font-bold select-none">go</span>{" "}
            <span className="text-zinc-400 select-none">install</span>{" "}
            <span className="text-emerald-600 font-semibold">github.com/neutron420/stack/cmd/stack@latest</span>
          </>
        )
    }
  }

  return (
    <section className="bg-white border-x border-b border-zinc-200 py-20">
      <div className="mx-auto container px-4 max-w-5xl">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold text-zinc-900 tracking-tight leading-tight font-sans">
            Ready to secure your local stack?<br />
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Get StackAudit CLI.</span>
          </h2>
          <p className="text-zinc-500 text-sm md:text-base leading-relaxed font-sans max-w-xl mx-auto">
            Choose your operating system and download the compatible binary for your architecture instantly.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {osList.map((os) => (
            <div
              key={os.id}
              className="h-full border border-zinc-200 rounded-2xl bg-white shadow-xs hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/[0.02] transition-all duration-300 flex flex-col justify-between overflow-hidden"
            >
              {/* Card Main Body */}
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    {os.icon}
                    <h3 className="text-lg font-bold text-zinc-900 font-sans">{os.name}</h3>
                  </div>
                  <span className="text-[10px] font-bold font-sans bg-zinc-100 text-zinc-600 px-2 py-0.5 rounded-full border border-zinc-200">
                    v1.0.10
                  </span>
                </div>
                <div>
                  <p className="text-xs font-semibold text-blue-600 font-sans tracking-wide uppercase">
                    {os.subtitle}
                  </p>
                  <p className="text-zinc-600 font-sans text-sm leading-relaxed mt-2">
                    {os.description}
                  </p>
                </div>
              </div>

              {/* Card Action & Footer */}
              <div className="border-t border-zinc-100 bg-zinc-50/50 p-6 space-y-3">
                {/* Primary Download Button */}
                {os.downloads.filter(dl => dl.isPrimary).map((dl, index) => (
                  <a
                    key={index}
                    href={dl.url}
                    className="w-full py-2.5 px-4 rounded-full text-xs font-semibold font-sans flex items-center justify-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-white shadow-sm hover:shadow-md transition-all duration-150 cursor-pointer"
                  >
                    <svg className="size-3.5 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    {dl.label}
                  </a>
                ))}

                {/* Secondary Downloads Options Grid */}
                {os.downloads.filter(dl => !dl.isPrimary).length > 0 && (
                  <div className={
                    os.downloads.filter(dl => !dl.isPrimary).length > 2
                      ? "grid grid-cols-2 gap-2"
                      : "grid grid-cols-1 gap-2"
                  }>
                    {os.downloads.filter(dl => !dl.isPrimary).map((dl, index) => (
                      <a
                        key={index}
                        href={dl.url}
                        className="py-2 px-2.5 rounded-xl text-[10px] font-semibold font-sans flex items-center justify-center gap-1 bg-white hover:bg-zinc-50 text-zinc-800 border border-zinc-200 shadow-xs hover:border-zinc-300 transition-all duration-150 cursor-pointer text-center leading-tight"
                      >
                        <svg className="size-3 text-zinc-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                        <span className="truncate">{dl.label}</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Shell Installation Guide */}
        <div className="mt-24 max-w-3xl mx-auto space-y-6">
          <div className="text-center space-y-2">
            <h3 className="text-xl font-bold text-zinc-950 font-sans tracking-tight">Or install via Terminal Command</h3>
            <p className="text-xs text-zinc-500 font-sans max-w-md mx-auto">
              Run one of these quick install snippets in your terminal emulator to set up the CLI client globally.
            </p>
          </div>

          {/* Tabbed Shell Window (UPGRADED to Crisp White / Light Mode!) */}
          <div className="bg-white border border-zinc-200 rounded-2xl shadow-md overflow-hidden flex flex-col">
            {/* Terminal Tab Bar */}
            <div className="bg-zinc-50 border-b border-zinc-200 px-4 py-3 flex items-center justify-between gap-4">
              {/* Window Dots & Tab List Container */}
              <div className="flex items-center gap-6 overflow-x-auto scrollbar-none">
                {/* Window Dots */}
                <div className="flex gap-1.5 items-center shrink-0">
                  <span className="size-3 rounded-full bg-red-500/80" />
                  <span className="size-3 rounded-full bg-amber-500/80" />
                  <span className="size-3 rounded-full bg-emerald-500/80" />
                </div>

                {/* Tabs List */}
                <div className="flex gap-1.5 items-center">
                  {(['bash', 'powershell', 'npm', 'go'] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => {
                        setActiveTab(tab)
                        setCopied(false)
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold font-sans transition-all duration-200 cursor-pointer flex items-center gap-1.5 shrink-0 ${
                        activeTab === tab
                          ? "bg-white text-zinc-900 shadow-xs border border-zinc-200"
                          : "text-zinc-500 hover:text-zinc-800 border border-transparent"
                      }`}
                    >
                      {tab === 'bash' && (
                        <>
                          <svg className="size-3 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l3 3-3 3m5 0h3" />
                          </svg>
                          macOS / Linux
                        </>
                      )}
                      {tab === 'powershell' && (
                        <>
                          <svg className="size-3 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l3 3-3 3m5 0h3" />
                          </svg>
                          PowerShell
                        </>
                      )}
                      {tab === 'npm' && (
                        <>
                          <svg className="size-3 text-amber-600" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M0 0h24v24H0V0zm18 18h-4V6h-4v12H6V6H2v12h16z" />
                          </svg>
                          NPM
                          <span className="px-1 py-0.2 text-[8px] bg-rose-500/10 text-rose-600 font-bold border border-rose-500/20 rounded-full scale-90">1k+</span>
                        </>
                      )}
                      {tab === 'go' && (
                        <>
                          <svg className="size-3 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
                          </svg>
                          Go Source
                        </>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Copy CTA */}
              <button
                onClick={handleCopy}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold font-sans cursor-pointer transition-all duration-150 shrink-0 ${
                  copied
                    ? "bg-emerald-50 text-emerald-600 border border-emerald-200"
                    : "bg-white hover:bg-zinc-50 text-zinc-700 hover:text-zinc-900 border border-zinc-200 shadow-xs"
                }`}
              >
                {copied ? (
                  <>
                    <svg className="size-3.5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    Copied!
                  </>
                ) : (
                  <>
                    <svg className="size-3.5 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                    </svg>
                    Copy
                  </>
                )}
              </button>
            </div>

            {/* Code Body (Vibrant Syntax Highlights on Clean White Canvas!) */}
            <div className="p-6 md:p-8 font-mono text-xs md:text-sm bg-white overflow-x-auto whitespace-nowrap scrollbar-thin select-all flex items-center gap-3 border-t border-zinc-100">
              <span className="text-zinc-400 font-bold shrink-0 select-none">
                {activeTab === 'powershell' ? 'PS >' : '$'}
              </span>
              <code className="text-zinc-900 font-medium tracking-wide">
                {renderSyntax()}
              </code>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

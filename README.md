# <img src="./public/logo.jpg" width="48" height="48" align="center" /> StackAudit

StackAudit is a professional developer-first tool designed to secure your local workspace. It provides automatic, offline-first auditing for secrets exposure, Docker container configurations, and vulnerable ports/sockets. With an interactive, web-native Terminal User Interface, StackAudit makes it easy to diagnose and automatically remediate security vulnerabilities in your local code repositories.

## Key Capabilities

*   **Secrets Exposure Scanning:** Detects API keys, private credentials, and database passwords in configuration files, deployment scripts, and code before they get pushed to remote environments.
*   **Docker Container Auditing:** Checks active containers for configuration vulnerabilities, insecure privilege levels, and public database exposures.
*   **Ports and Sockets Sweeping:** Scans open local ports and network interfaces for unauthenticated access vulnerabilities.
*   **Interactive Web TUI:** Visualizes audit statuses, violation scores, and remediation steps in a responsive browser terminal emulator.

---

## Technical Stack

*   **Framework:** Next.js with Turbopack compilation
*   **Animations:** Framer Motion for high-fidelity interactive state transitions
*   **Styling:** TailwindCSS with dynamic light and dark theme capabilities
*   **Icons:** Lucide React

---

## Getting Started

### Prerequisites

Ensure you have Node.js 18 or higher and npm installed on your system.

### Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/neutron420/Audit.git
cd audit
npm install
```

### Run the Development Server

Start the local development server with Turbopack:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to interact with the application.

### Build for Production

Compile a highly optimized production build:

```bash
npm run build
```

This generates a fully optimized production bundle inside the `.next` directory.

### Code Quality and Linting

Run ESLint to check for code compliance and quality standards:

```bash
npm run lint
```

---

## Development Workflow

### Git Hooks (Husky)

This project uses Husky to automatically run lint checks before commits are made. This helps maintain code quality and prevent syntax errors or formatting issues in the remote repository.

To enable Husky after cloning:

```bash
npm run prepare
```

### GitHub Actions (Continuous Integration)

A continuous integration (CI) workflow is configured at `.github/workflows/ci.yml`. On every push or pull request to the `main` branch, GitHub Actions automatically:

1. Sets up the Node.js runtime environment.
2. Installs workspace dependencies securely.
3. Runs codebase linting checks (`npm run lint`).
4. Verifies successful production-grade builds (`npm run build`).

---

## Workspace Structure

*   `app/` - Application routing, layouts, and page views.
*   `components/` - High-fidelity modular React components.
    *   `ui/` - Reusable primitives including sliders, handwriting typography, and terminal components.
    *   `testimonial.tsx` - Client reviews and performance feedback section.
    *   `logo-cloud-3.tsx` - Continuous logo slider component.
*   `lib/` - Shared styling rules and helper utilities.
*   `public/` - Static assets including images and terminal sounds.

---

## License

This project is licensed under the MIT License. Details are available in the LICENSE file.

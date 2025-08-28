export default function Footer() {
  return (
    <footer className="border-t mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-sm text-muted-foreground flex flex-col sm:flex-row items-center justify-between gap-3">
        <p>© {new Date().getFullYear()} Vijayakumar M. All rights reserved.</p>
        <p>Built with Next.js, Tailwind CSS, shadcn/ui, and Framer Motion.</p>
      </div>
    </footer>
  );
}



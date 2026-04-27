export default function Footer() {
  return (
    <footer className="bg-warm border-t border-black/10 py-8">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="font-mono text-xs text-black/40">
            &copy; 2025 Ahmed Mansour
          </span>
          <span className="font-mono text-xs text-black/40 tracking-wider">
            CAIRO, EGYPT
          </span>
          <span className="font-mono text-xs text-black/40 tracking-wider">
            SYSTEM ADMINISTRATOR
          </span>
        </div>
      </div>
    </footer>
  );
}

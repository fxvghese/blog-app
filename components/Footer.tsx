import Link from 'next/link';

const links = {
  Navigation: ['Stories', 'Series', 'Insights', 'Contact'],
  Company: ['About', 'Careers', 'Press', 'Privacy'],
  Connect: ['Twitter', 'Instagram', 'LinkedIn', 'Newsletter'],
};

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950/95 text-slate-400">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.6fr_1fr_1fr] lg:px-8">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Blog App</p>
          <p className="max-w-md text-sm leading-7 text-slate-400">
            A polished editorial blog with server-rendered articles, responsive search, and accessible storytelling.
          </p>
        </div>

        {Object.entries(links).map(([heading, items]) => (
          <div key={heading}>
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-100">{heading}</h3>
            <ul className="mt-5 space-y-3 text-sm text-slate-400">
              {items.map((item) => (
                <li key={item}>
                  <Link href="#" className="transition hover:text-slate-100">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-slate-800/80 px-4 py-6 text-center text-xs text-slate-500 sm:px-6 lg:px-8">
        © {new Date().getFullYear()} Blog App. Built with Next.js and Tailwind CSS.
      </div>
    </footer>
  );
}

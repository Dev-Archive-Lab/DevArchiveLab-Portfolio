import Link from "next/link";

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="py-12 px-6 border-t border-white/5">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="flex flex-col items-center md:items-start gap-4">
                    <Link href="/" className="text-lg font-display font-bold tracking-tighter">
                        DEV-ARCHIVE-LAB
                    </Link>
                    <p className="text-zinc-500 text-sm">
                        © {currentYear} Dev-Archive-Lab. All rights reserved.
                    </p>
                </div>

                <div className="flex items-center gap-8 text-sm font-medium text-zinc-400">
                    <Link href="#" className="hover:text-white transition-colors">Twitter</Link>
                    <Link href="#" className="hover:text-white transition-colors">LinkedIn</Link>
                    <Link href="#" className="hover:text-white transition-colors">Github</Link>
                    <Link href="#" className="hover:text-white transition-colors">Legal</Link>
                </div>
            </div>
        </footer>
    );
}

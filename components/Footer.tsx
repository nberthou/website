import Link from "next/link";

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="w-full bg-[#121212] text-gray-500 py-6 px-8 flex flex-col items-center gap-4 md:flex-row md:justify-between md:py-4 uppercase">
      <Link href="/">
        <h1 className="text-2xl text-primary font-bold">AZGOLD</h1>
      </Link>
      <nav>
        <ul className="flex gap-8 ml-8">
          <li>
            <Link href="https://www.github.com/nberthou">GitHub</Link>
          </li>
          <li>
            <Link href="https://www.linkedin.com/in/nberthou/">LinkedIn</Link>
          </li>
        </ul>
      </nav>
      <p>&copy; {currentYear} AZGOLD</p>
    </footer>
  );
};

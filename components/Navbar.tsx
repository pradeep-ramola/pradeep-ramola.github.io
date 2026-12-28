import Link from 'next/link';

const navItems = [
  { name: 'Open source', href: '/#open-source' },
  { name: 'Projects', href: '/#projects' },
  { name: 'Experience', href: '/#experience' },
  { name: 'Contact', href: '/#contact' },
];

export default function Navbar() {
  return (
    <header className="site-head wrap">
      <Link href="/" className="site-name">
        Pradeep Ramola
      </Link>
      <nav aria-label="Main">
        {navItems.map((item) => (
          <Link key={item.name} href={item.href}>
            {item.name}
          </Link>
        ))}
      </nav>
    </header>
  );
}

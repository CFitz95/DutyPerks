'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  ['/', 'Home'], ['/explore', 'Discover'], ['/plan', 'Journeys'], ['/cruises', 'Cruises'],
  ['/install', 'Get the app'], ['/feedback', 'Feedback'],
] as const;
export default function MainNav() {
  const pathname = usePathname();
  return <nav aria-label="Main navigation">{links.map(([href, label]) =>
    <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined}>{label}</Link>
  )}</nav>;
}

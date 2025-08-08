import Image from 'next/image';
import Link from 'next/link';
export default function Header({ user }) {
  return (
    <header className="bg-white shadow">
      <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <Image src="/logo.png" alt="logo" width={64} height={64} />
          <div>
            <div className="text-xl font-bold">Sharda Niketan</div>
            <div className="text-sm text-gray-500">Dare Dream, Aim Achieve</div>
          </div>
        </div>
        <nav className="flex items-center gap-3">
          <Link href="/"><a className="text-sm">Home</a></Link>
          <Link href="/register-teacher"><a className="text-sm">Register as Teacher</a></Link>
          <Link href="/reports"><a className="text-sm">Reports</a></Link>
        </nav>
      </div>
    </header>
  );
}

import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ScrollProgress } from './ScrollProgress';
import { FloatingCTA } from './FloatingCTA';

export function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollProgress />
      <Navbar />
      <main className="flex-1 pt-[72px] md:pt-[108px]">
        <Outlet />
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}

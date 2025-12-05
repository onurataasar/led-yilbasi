import Scene from '@/components/Scene';
import GuessUI from '@/components/GuessUI';
import Countdown from '@/components/Countdown';
import Logo from '@/components/Logo';

export default function Home() {
  return (
    <main className="relative w-full h-screen overflow-hidden">
      <Scene />
      <Logo />
      <GuessUI />
      <Countdown />
    </main>
  );
}

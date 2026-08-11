import AboutHero from './AboutHero';
import AboutStats from './AboutStats';
import AboutTeam from './AboutTeam';

export default function About() {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      <AboutHero />
      <AboutStats />
      <AboutTeam />
    </div>
  );
}

import SceneLoader from '@/components/SceneLoader';
import Guestbook from '@/components/Guestbook';

export default function Home() {
  return (
    <main>
      <div className="stage">
        <SceneLoader />
      </div>
      <header className="hero">
        <h1>My 3D Website</h1>
        <p>Drag to rotate. Scroll to zoom. Hover and click the shape.</p>
      </header>
      <Guestbook />
    </main>
  );
}

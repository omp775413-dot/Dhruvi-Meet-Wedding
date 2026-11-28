import { useEffect, useState } from 'react';
import { CoupleCountdownSection } from './components/CoupleCountdownSection';
import { FamilyVenueContactSection } from './components/FamilyVenueContactSection';
import { GoldenLightsBackdrop } from './components/GoldenLightsBackdrop';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import {
  OpeningConcept,
  OpeningExperienceStage,
} from './components/OpeningExperienceStage';
import { ProgramGallerySection } from './components/ProgramGallerySection';
import { WeddingTuneMode, weddingMusic } from './utils/weddingMusic';

export default function App() {
  const [isIlluminated, setIsIlluminated] = useState(false);
  const [activeConcept, setActiveConcept] =
    useState<OpeningConcept>('palace-doors');
  const [isPlaying, setIsPlaying] = useState(false);
  const [tuneMode, setTuneMode] = useState<WeddingTuneMode>('mangal-rang');
  const [customTrackName, setCustomTrackName] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      weddingMusic.pause();
    };
  }, []);

  const handleCordPullComplete = () => {
    weddingMusic.playSwitchChime();
    weddingMusic.start(tuneMode);
    setIsPlaying(true);
    setIsIlluminated(true);
  };

  const handleReplayOpening = (concept: OpeningConcept) => {
    setActiveConcept(concept);
    setIsIlluminated(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleMusic = () => {
    if (isPlaying) {
      weddingMusic.pause();
      setIsPlaying(false);
    } else {
      weddingMusic.start(tuneMode);
      setIsPlaying(true);
    }
  };

  const handleSelectTuneMode = (nextMode: WeddingTuneMode) => {
    setTuneMode(nextMode);
    weddingMusic.setMode(nextMode);
    if (!isPlaying) {
      weddingMusic.start(nextMode);
      setIsPlaying(true);
    }
  };

  const handleUploadCustomMusic = (file: File) => {
    const trackName = weddingMusic.setCustomAudioFile(file);
    setCustomTrackName(trackName);
    setTuneMode('custom');
    setIsPlaying(true);
  };

  const handleOpenInvitation = () => {
    if (!isPlaying) {
      weddingMusic.start(tuneMode);
      setIsPlaying(true);
    }
    const coupleEl = document.getElementById('couple');
    coupleEl?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-[#07100D] text-[#FAF5EB]">
      <OpeningExperienceStage
        isOpen={isIlluminated}
        activeConcept={activeConcept}
        onSelectConcept={setActiveConcept}
        onBeginOpening={() => weddingMusic.primeAudio(tuneMode)}
        onCompleteOpening={handleCordPullComplete}
      />

      <GoldenLightsBackdrop illuminated={isIlluminated} />

      <Header isPlaying={isPlaying} onToggleMusic={handleToggleMusic} />
      <main>
        <HeroSection
          isPlaying={isPlaying}
          isIlluminated={isIlluminated}
          tuneMode={tuneMode}
          customTrackName={customTrackName}
          onSelectTuneMode={handleSelectTuneMode}
          onUploadCustomMusic={handleUploadCustomMusic}
          onOpenInvitation={handleOpenInvitation}
          onToggleMusic={handleToggleMusic}
          onReplayOpening={handleReplayOpening}
        />
        <CoupleCountdownSection />
        <ProgramGallerySection />
        <FamilyVenueContactSection />
      </main>
    </div>
  );
}

import { useState } from "react";
import AyatSection from "../Components/Ayat/AyatSection";
import CoverSection from "../Components/CoverSection";
import EventSection from "../Components/Event/EventSection";
import Footer from "../Components/Footer";
import GallerySection from "../Components/Gallery/GallerySection";
import HeroSection from "../Components/Hero/HeroSection";
import NavbarBottom from "../Components/Navbar/NavbarBottom";
import BridgeCard from "../Components/Pasangan/BridgeCard";
import Penutup from "../Components/Penutup";
import QuoteSection from "../Components/Quote/QuoteSection";
import GiftSection from "../Components/Rekening/GiftSection";
import RsvpSection from "../Components/RSVP/RsvpSection";
import StorySection from "../Components/Story/StorySection";
import Lagu from "../assets/Musik/BatasSenja.mp3"
import { Radio,X} from "lucide-react"
import { useRef } from "react";

function HomePage() {
  const [open, setOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const audioRef = useRef(null);

  // Ketika tombol Buka Undangan diklik
  const handleOpenInvitation = () => {
    setOpen(true);

    if (audioRef.current) {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((error) => {
          console.log("Audio gagal diputar:", error);
        });
    }
  };

  // Tombol play / pause musik
  const handleMusicToggle = () => {
    if (!audioRef.current) return;

    if (audioRef.current.paused) {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((error) => {
          console.log("Audio gagal diputar:", error);
        });
    } else {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div className="relative w-full overflow-x-clip">

      {/* =========================
          COVER
      ========================= */}
      {!open && (
        <CoverSection
          onOpen={handleOpenInvitation}
        />
      )}

      {/* =========================
          ISI UNDANGAN
      ========================= */}
      {open && (
        <>
          <HeroSection />

          <BridgeCard />

          <AyatSection />

          <EventSection />

          <StorySection />

          <GallerySection />

          <GiftSection />

          <RsvpSection />

          <QuoteSection />

          <Penutup />

          <Footer />

          <NavbarBottom />
        </>
      )}

  {/* =========================
      BUTTON MUSIK
  ========================= */}
{open && (
  <button
    onClick={handleMusicToggle}
    aria-label={isPlaying ? "Matikan musik" : "Nyalakan musik"}
    className="
      fixed
      bottom-24
      right-5
      z-50
      flex
      h-10
      w-10
      items-center
      justify-center
      rounded-full
      border
      border-white/30
      bg-red-950
      text-white
      shadow-[0_6px_20px_rgba(62,92,147,0.35)]
      transition-all
      duration-300
      hover:scale-110
      active:scale-95
    "
  >
    {/* Ring ketika play */}
    {isPlaying && (
      <span
        className="
          absolute
          inset-[-3px]
          rounded-full
          border
          border-white/20
          animate-ping
        "
      />
    )}

    {/* =================================
          RADIO BERPUTAR SAAT PLAY
        ================================= */}
    <Radio
      size={27}
      strokeWidth={1.7}
      className={`
        relative
        z-10
        transition-all
        duration-300
        ${
          isPlaying
            ? "animate-spin opacity-100"
            : "opacity-50"
        }
      `}
      style={{
        animationDuration: "3s",
      }}
    />

    {/* =================================
          X SAAT PAUSE
        ================================= */}
    {!isPlaying && (
      <span
        className="
          absolute
          -right-1
          -top-1
          z-20
          flex
          h-5
          w-5
          items-center
          justify-center
          rounded-full
          border
          border-red-950
          bg-white
          text-red-950
          shadow-md
        "
      >
        <X
          size={12}
          strokeWidth={2.8}
        />
      </span>
    )}
  </button>
)}

      {/* =========================
          AUDIO
      ========================= */}
      <audio ref={audioRef} loop>
        <source src={Lagu} type="audio/mpeg" />
      </audio>

    </div>
  );
}

export default HomePage;
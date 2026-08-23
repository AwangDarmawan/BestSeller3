import { useEffect, useState } from "react";
import { ChevronUp, Circle } from "lucide-react";

// ============================================================
// BACKGROUND SLIDESHOW
// Tambahkan gambar sebanyak yang kamu mau
// ============================================================
const backgroundImages = [
  "https://i.pinimg.com/1200x/43/c9/a6/43c9a60f99b19f41c123b5d7e8322c2f.jpg",
  "https://i.pinimg.com/736x/5f/e9/a8/5fe9a8ee41cea2802cb9944763634eb5.jpg",
  "https://i.pinimg.com/1200x/e5/cb/44/e5cb4446838d2b71d9f8ff716db7cbd5.jpg",
  "https://i.pinimg.com/1200x/49/34/85/493485231c651e7f625f52d7c264e50a.jpg",
];

const HeroSection = () => {
  // ==========================================================
  // STATE SLIDE
  // Menentukan gambar background yang sedang aktif
  // ==========================================================
  const [currentSlide, setCurrentSlide] = useState(0);

  // ==========================================================
  // AUTO SLIDESHOW
  //
  // 4000 = 4 detik
  // Setelah 4 detik gambar akan berganti otomatis
  // ==========================================================
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => {
        return (prev + 1) % backgroundImages.length;
      });
    }, 4000);

    // Bersihkan interval ketika component dihapus
    return () => clearInterval(interval);
  }, []);

  return (
   <section
   id="hero"
  className="
    sticky
    top-0
    z-0
    min-h-[100svh]
    w-full
    overflow-hidden
    bg-black
  "
>
      {/* ======================================================
          BACKGROUND SLIDESHOW
      ====================================================== */}

      {backgroundImages.map((image, index) => (
        <img
          key={image}
          src={image}
          alt={`Wedding background ${index + 1}`}
          className={`
            absolute
            inset-0
            h-full
            w-full
            object-cover
            object-center

            xs:object-[center_35%]
            xe:object-[center_35%]
            sm:object-center

            transition-opacity
            duration-[1500ms]
            ease-in-out

            ${
              currentSlide === index
                ? "z-[1] opacity-100"
                : "z-0 opacity-0"
            }
          `}
        />
      ))}

      {/* ======================================================
          DARK OVERLAY
      ====================================================== */}
      <div
        className="
          absolute
          inset-0
          z-[2]
          bg-black/20
        "
        aria-hidden="true"
      />

      {/* ======================================================
          TOP GRADIENT
      ====================================================== */}
       <div
  className="
    absolute
    inset-x-0
    bottom-0
    z-[3]
    h-[60%]
     bg-gradient-to-t
    from-white
    via-white/70
    to-transparent
  "
  aria-hidden="true"
/>
      {/* ======================================================
          BOTTOM GRADIENT
      ====================================================== */}
      <div
        className="
          absolute
          inset-x-0
          bottom-0
          z-[2]
          h-[45%]
          bg-gradient-to-t
          from-white/70
          via-white/10
          to-transparent
        "
        aria-hidden="true"
      />

      {/* ======================================================
          MAIN CONTENT
      ====================================================== */}
      <div
        className="
          relative
          z-10
          flex
          min-h-screen
          w-full
          flex-col
          items-center
         justify-center
          px-5
          text-center
          text-white

          xs:px-4
          xe:px-4
          sm:px-6
          md:px-8
        "
      >
        {/* ====================================================
            NAMA PASANGAN
        ==================================================== */}
        <div
          className="
            flex
            flex-col
            items-center
          "
        >
          <h1
           data-aos="zoom-in"
  data-aos-duration="1000"
data-aos-easing="ease-out-quart"
            className="
              font-motterdam
              text-[38px]
              font-normal
              leading-none
              tracking-wide
              drop-shadow-[0_3px_5px_rgba(0,0,0,0.45)]

              xs:text-[32px]
              xe:text-[36px]

              sm:text-[48px]

              md:text-[58px]

              lg:text-[68px]

              xl:text-[78px]

              2xl:text-[88px]
            "
          >
            Romeo &amp; Juliet
          </h1>

          {/* ==================================================
              GARIS
          ================================================== */}
          <div
            className="
              mt-4
              h-px
              w-[190px]
              bg-white/80

              xs:mt-3
              xs:w-[145px]

              xe:w-[160px]

              sm:mt-5
              sm:w-[220px]

              md:w-[260px]

              lg:w-[290px]

              xl:w-[320px]
            "
            aria-hidden="true"
          />

          {/* ==================================================
              TANGGAL
          ================================================== */}
          <p
           data-aos="zoom-in"
  data-aos-duration="2000"
data-aos-easing="ease-out-quart"
            className="
              mt-4
              font-sans
              text-[16px]
              font-bold
              tracking-[0.18em]
              drop-shadow-md

              xs:mt-3
              xs:text-[12px]
              xs:tracking-[0.12em]

              xe:text-[13px]

              sm:mt-5
              sm:text-[17px]

              md:text-[20px]

              lg:text-[22px]

              xl:text-[24px]
            "
          >
            23 · 12 · 26
          </p>
        </div>

        {/* ====================================================
            FOTO PASANGAN
        ==================================================== */}
       
      </div>

     

     

      {/* ======================================================
          SLIDESHOW INDICATOR
          Titik kecil menunjukkan slide aktif
      ====================================================== */}
      <div
        className="
          absolute
          bottom-8
          left-1/2
          z-30
          flex
          -translate-x-1/2
          items-center
          gap-1.5

          xs:bottom-7
          sm:bottom-9
        "
      >
        {backgroundImages.map((_, index) => (
          <span
            key={index}
            className={`
              h-1.5
              w-1.5
              rounded-full
              transition-all
              duration-500

              ${
                currentSlide === index
                  ? "w-4 bg-white"
                  : "bg-white/50"
              }
            `}
          />
        ))}
      </div>

      {/* ======================================================
          FLOATING BUTTON
      ====================================================== */}
      
     
    </section>
  );
};

export default HeroSection;
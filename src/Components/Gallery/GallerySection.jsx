import { useState } from "react";
import { DataGallery } from "./DataGallery";

/**
 * ============================================================
 * GALLERY SECTION
 * ============================================================
 *
 * Design:
 * - Header / Judul Gallery
 * - Grid foto
 * - 2 kolom mobile
 * - 3 kolom tablet
 * - 4 kolom desktop
 * - Lightbox ketika foto diklik
 *
 * Responsive:
 * xs  : 320px
 * xe  : 360px
 * sm  : 640px
 * md  : 768px
 * lg  : 1024px
 * xl  : 1280px
 * 2xl : 1536px
 */



const GallerySection = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section
      id="gallery"
      className="
        relative
        w-full
        overflow-hidden

        bg-white
      "
    >
      {/* ======================================================
          CONTAINER
      ====================================================== */}

      <div
        className="
          mx-auto
          w-full

          max-w-[1600px]

          px-3
          py-12

          xs:px-3
          xs:py-10

          xe:px-4

          sm:px-6
          sm:py-14

          md:px-8
          md:py-16

          lg:px-10
          lg:py-20

          xl:px-12

          2xl:px-16
        "
      >

        {/* ====================================================
            HEADER
        ==================================================== */}

        <header
          className="
            mb-8

            flex
            flex-col
            items-center
            justify-center

            text-center

            sm:mb-10

            md:mb-12

            lg:mb-14
          "
        >


          {/* Ornamen kecil */}

          <div
            className="
              mb-1

              font-serif
              text-[8px]

              tracking-[0.25em]

              text-gray-500

              xs:text-[7px]

              sm:text-[9px]

              md:text-[10px]
            "
          >
            OUR
          </div>


          {/* Judul */}

          <h2
            className="
              font-motterdam

              text-[42px]
              font-normal
              leading-none

              text-black

              xs:text-[36px]

              xe:text-[40px]

              sm:text-[50px]

              md:text-[60px]

              lg:text-[70px]

              xl:text-[80px]
            "
          >
            Gallery
          </h2>


          {/* Garis */}

          <div
            className="
              mt-3

              h-px
              w-12

              bg-black/30

              sm:mt-4
              sm:w-16

              md:w-20
            "
          />
        </header>


        {/* ====================================================
            GALLERY GRID
        ==================================================== */}

        <div
          className="
            grid

            grid-cols-2

            gap-[3px]

            xs:gap-[3px]

            sm:gap-1

            md:grid-cols-3
            md:gap-2

            lg:grid-cols-4
            lg:gap-3

            xl:gap-4
          "
        >

          {DataGallery.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedImage(item)}
              className="
                group
                relative

                block
                w-full

                overflow-hidden

                bg-gray-100

                text-left

                focus:outline-none
                focus-visible:ring-2
                focus-visible:ring-red-950
                focus-visible:ring-offset-2
              "
              aria-label={`Buka ${item.alt}`}
            >

              {/* =================================================
                  IMAGE
              ================================================= */}

              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="
                  block

                  aspect-[3/4]

                  h-auto
                  w-full

                  object-cover

                  select-none

                  transition-transform
                  duration-700
                  ease-out

                  group-hover:scale-[1.03]
                "
              />


              {/* =================================================
                  HOVER OVERLAY
              ================================================= */}

              <div
                className="
                  pointer-events-none

                  absolute
                  inset-0

                  bg-black/0

                  transition-colors
                  duration-500

                  group-hover:bg-black/10
                "
                aria-hidden="true"
              />
            </button>
          ))}

        </div>

      </div>


      {/* ======================================================
          LIGHTBOX
      ====================================================== */}

      {selectedImage && (
        <div
          className="
            fixed
            inset-0
            z-[999]

            flex
            items-center
            justify-center

            bg-black/90

            p-4

            sm:p-8
          "
          role="dialog"
          aria-modal="true"
          aria-label="Preview foto gallery"
          onClick={() => setSelectedImage(null)}
        >

          {/* ==================================================
              CLOSE BUTTON
          ================================================== */}

          <button
            type="button"
            onClick={() => setSelectedImage(null)}
            className="
              absolute

              right-4
              top-4

              z-10

              flex
              h-9
              w-9

              items-center
              justify-center

              rounded-full

              bg-white/10

              text-xl
              text-white

              backdrop-blur-sm

              transition

              hover:bg-white/20

              sm:right-6
              sm:top-6

              sm:h-10
              sm:w-10
            "
            aria-label="Tutup preview"
          >
            ×
          </button>


          {/* ==================================================
              LARGE IMAGE
          ================================================== */}

          <img
            src={selectedImage.image}
            alt={selectedImage.alt}
            onClick={(event) => event.stopPropagation()}
            className="
              max-h-[90svh]
              max-w-[95vw]

              object-contain

              rounded-sm

              shadow-2xl

              sm:max-w-[90vw]
            "
          />

        </div>
      )}
    </section>
  );
};

export default GallerySection;
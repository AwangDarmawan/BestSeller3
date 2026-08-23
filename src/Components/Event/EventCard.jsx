import { MapPin } from "lucide-react";

/**
 * ============================================================
 * EVENT CARD
 * ============================================================
 *
 * Template:
 * - AKAD
 * - RESEPSI
 *
 * Responsive:
 * - Mobile kecil
 * - Mobile
 * - Tablet
 * - Desktop
 * - Large desktop
 *
 * Struktur:
 *
 * ┌─────────────────────────┐
 * │                         │
 * │      FOTO PASANGAN      │
 * │                         │
 * │       gradient          │
 * ├─────────────────────────┤
 * │                         │
 * │      NAMA ACARA         │
 * │      TANGGAL            │
 * │      JAM                │
 * │                         │
 * │      LOKASI             │
 * │      ALAMAT             │
 * │                         │
 * │      [ Buka Maps ]      │
 * │                         │
 * └─────────────────────────┘
 */

const EventCard = ({
  type = "akad",
  image,
  title,
  date,
  time,
  venue,
  address,
  mapsUrl,
}) => {
  const isAkad = type === "akad";

  return (
    <article
      className="
        relative
        isolate
        min-h-[100svh]
        w-full
        overflow-hidden

        bg-[#253b20]

        text-white
      "
    >
      {/* ======================================================
          FOTO PASANGAN
      ====================================================== */}

      <div
        className="
          absolute
          inset-x-0
          top-0

          h-[58svh]

          sm:h-[60svh]
          md:h-[62svh]
          lg:h-[64svh]
          xl:h-[66svh]
        "
      >
        <img
          src={image}
          alt={`Foto pasangan ${title}`}
          loading="lazy"
          decoding="async"
          className="
            h-full
            w-full

            object-cover
            object-top

            select-none
          "
        />

        {/* ====================================================
            GRADIENT FOTO → HIJAU
        ==================================================== */}

        <div
          className="
            pointer-events-none
            absolute
            inset-x-0
            bottom-0

            h-[55%]

            bg-gradient-to-t
            from-[#253b20]
            via-[#253b20]/85
            to-transparent
          "
          aria-hidden="true"
        />

        {/* Soft overlay */}

        <div
          className="
            pointer-events-none
            absolute
            inset-0

            bg-black/[0.02]
          "
          aria-hidden="true"
        />
      </div>


      {/* ======================================================
          CONTENT
      ====================================================== */}

      <div
        className="
          relative
          z-10

          flex
          min-h-[100svh]
          w-full
          flex-col

          justify-end
        "
      >
        <div
          className={`
            w-full

            px-5
            pb-10

            xs:px-4
            xs:pb-8

            sm:px-8
            sm:pb-12

            md:px-12
            md:pb-14

            lg:px-16
            lg:pb-16

            xl:px-20
            xl:pb-20

            2xl:px-24
            2xl:pb-24

            ${
              isAkad
                ? "items-start text-left"
                : "items-end text-right"
            }

            flex
            flex-col
          `}
        >
          {/* ==================================================
              NAMA ACARA
          ================================================== */}

          <h2
           data-aos="fade-right"
data-aos-duration="1800"
data-aos-easing=" ease-out-quart"
            className="
              font-motterdam

              text-[38px]
              font-normal
              leading-none

              text-white

              drop-shadow-[0_3px_8px_rgba(0,0,0,0.45)]

              xs:text-[34px]

              xe:text-[36px]

              sm:text-[48px]

              md:text-[58px]

              lg:text-[68px]

              xl:text-[78px]

              2xl:text-[88px]
            "
          >
            {title}
          </h2>


          {/* ==================================================
              TANGGAL
          ================================================== */}

          <p
            className="
              mt-2

              font-sans
              text-[9px]
              font-bold

              uppercase
              tracking-[0.04em]

              text-white

              xs:text-[8px]

              sm:mt-3
              sm:text-[11px]

              md:text-[13px]

              lg:text-[14px]

              xl:text-[15px]
            "
          >
            {date}
          </p>


          {/* ==================================================
              JAM
          ================================================== */}

          <p
            className="
              mt-0.5

              font-sans
              text-[8px]
              font-medium

              text-white/95

              xs:text-[7px]

              sm:text-[9px]

              md:text-[10px]

              lg:text-[11px]

              xl:text-xs
            "
          >
            {time}
          </p>


          {/* ==================================================
              LOKASI
          ================================================== */}

          <div
            className="
              mt-5

              max-w-[330px]

              font-sans

              xs:mt-4
              xs:max-w-[280px]

              sm:mt-6
              sm:max-w-[420px]

              md:max-w-[500px]

              lg:max-w-[560px]

              xl:max-w-[650px]
            "
          >
            {/* NAMA GEDUNG */}

            <p
              className="
                text-[8px]
                font-bold

                uppercase

                text-white

                xs:text-[7px]

                sm:text-[10px]

                md:text-[11px]

                lg:text-xs
              "
            >
              {venue}
            </p>


            {/* ALAMAT */}

            <p
              className="
                mt-1

                text-[7px]
                font-normal
                leading-[1.5]

                text-white/75

                xs:text-[6.5px]

                sm:text-[8px]

                md:text-[9px]

                lg:text-[10px]
              "
            >
              {address}
            </p>
          </div>


          {/* ==================================================
              BUTTON GOOGLE MAPS
          ================================================== */}

          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="
              mt-4

              inline-flex
              w-fit

              items-center
              justify-center
              gap-2

              rounded-md

              bg-white

              px-4
              py-2

              font-sans
              text-[10px]
              font-bold

              text-[#253b20]

              shadow-lg

              transition-all
              duration-300

              hover:-translate-y-0.5
              hover:shadow-xl

              active:scale-95

              xs:mt-3
              xs:px-3
              xs:py-1.5
              xs:text-[7px]

              sm:mt-5
              sm:px-5
              sm:py-2

              sm:text-[9px]

              md:px-6
              md:py-2.5

              md:text-[10px]

              lg:text-[11px]
            "
          >
            <MapPin
              className="
                h-3
                w-3

                sm:h-3.5
                sm:w-3.5

                md:h-4
                md:w-4
              "
            />

            Buka Maps
          </a>
        </div>
      </div>
    </article>
  );
};

export default EventCard;
import { FaInstagram } from "react-icons/fa";

const BrideProfile = ({ data }) => {
  /**
   * ==========================================================
   * POSISI DATA MEMPELAI
   * ==========================================================
   *
   * COWO  → KIRI ATAS
   * CEWE  → KANAN ATAS
   *
   * Pastikan DataPasangan.jsx mempunyai:
   *
   * groom = {
   *   type: "groom",
   *   ...
   * }
   *
   * bride = {
   *   type: "bride",
   *   ...
   * }
   */

  const isBride = data.type === "bride";

  /**
   * CEWE  → kanan + text kanan
   * COWO  → kiri + text kiri
   */
  const alignmentClass = isBride
    ? "items-end text-right"
    : "items-start text-left";

  return (
    <article
      className="
        relative
        min-h-[100svh]
        w-full
        overflow-hidden
        
      "
    >
      {/* ======================================================
          FOTO FULL SCREEN
      ====================================================== */}

      <img
        src={data.image}
        alt={`Foto ${data.name}`}
        loading="lazy"
        decoding="async"
        className="
          absolute
          inset-0
          h-full
          w-full
          select-none
          object-cover
          object-center
        "
      />

      {/* ======================================================
          OVERLAY
      ====================================================== */}

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          z-10
          bg-black/10
        "
        aria-hidden="true"
      />

      {/* ======================================================
          GRADIENT BAWAH
      ====================================================== */}

      <div
        className="
          pointer-events-none
          absolute
          inset-x-0
          bottom-0
          z-10
          h-[55%]

          bg-gradient-to-t
          from-green-950
          via-green-950/70
          to-transparent
        "
        aria-hidden="true"
      />

      {/* ======================================================
          DATA MEMPELAI
          
          COWO → KIRI ATAS
          CEWE → KANAN ATAS
      ====================================================== */}

      <div
        className={`
          absolute
          inset-x-0
          top-0
          z-20

          flex
          w-full
          flex-col

          px-5
          pt-8

          xs:px-4
          xs:pt-6

          xe:px-5
          xe:pt-7

          sm:px-8
          sm:pt-10

          md:px-10
          md:pt-12

          lg:px-14
          lg:pt-14

          xl:px-20
          xl:pt-16

          2xl:px-24
          2xl:pt-20

          ${alignmentClass}
        `}
      >
        {/* ====================================================
            WRAPPER DATA

            Dibuat punya width sendiri supaya:
            - teks tidak melebar
            - biodata rapi
            - Instagram sejajar
        ==================================================== */}

        <div
          className={`
            w-full

            max-w-[300px]

            xs:max-w-[250px]

            xe:max-w-[270px]

            sm:max-w-[370px]

            md:max-w-[430px]

            lg:max-w-[480px]

            xl:max-w-[540px]

            2xl:max-w-[600px]

            ${isBride ? "text-right" : "text-left"}
          `}
        >
          {/* ==================================================
              NAMA
          ================================================== */}

          <h2
          
          data-aos="fade-right"
data-aos-duration="1800"
data-aos-easing=" ease-out-quart"
            className="
              w-full

              font-motterdam
              text-[38px]
              font-normal
              leading-[0.9]
              tracking-wide

              text-white

              drop-shadow-[0_3px_8px_rgba(0,0,0,0.7)]

              xs:text-[30px]

              xe:text-[34px]

              sm:text-[46px]

              md:text-[56px]

              lg:text-[66px]

              xl:text-[76px]

              2xl:text-[88px]
            "
          >
            {data.name}
          </h2>

          {/* ==================================================
              BIODATA
          ================================================== */}

          <div
            data-aos="fade-up"
  data-aos-easing="ease-out-quart"
            className="
              mt-4

              w-full

              font-sans
              text-[9px]
              font-medium
              leading-[1.6]

              text-white

              drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]

              xs:mt-3
              xs:text-[10px]

              xe:text-[10.5px]

              sm:mt-5
              sm:text-[20px]

              md:text-[21px]

              lg:text-[22px]

              xl:text-[23px]

              2xl:text-sm
            "
          >
            <p className="font-bold">
              {data.title}
            </p>

            <p>
              {data.father}
            </p>

            <p>
              {data.mother}
            </p>

            {data.address && (
              <p>
                {data.address}
              </p>
            )}
          </div>

          {/* ==================================================
              INSTAGRAM
          ================================================== */}

          <a
            href={`https://instagram.com/${data.instagram}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Instagram ${data.instagram}`}
            className="
              mt-4

              inline-flex
              items-center
              gap-2

              rounded-full

              bg-white

              px-4
              py-2

              font-sans
              text-[9px]
              font-semibold

              text-red-950

              shadow-lg

              transition-all
              duration-300

              hover:-translate-y-1
              hover:scale-105

              active:scale-95

              xs:mt-3
              xs:px-3
              xs:py-1.5
              xs:text-[8px]

              xe:text-[8px]

              sm:mt-5
              sm:px-5
              sm:py-2.5
              sm:text-[10px]

              md:text-xs
            "
          >
            <FaInstagram
              className="
                h-3.5
                w-3.5

                xs:h-3
                xs:w-3

                sm:h-4
                sm:w-4

                md:h-4
                md:w-4
              "
            />

            <span>
              @{data.instagram}
            </span>
          </a>
        </div>
      </div>

      {/* ======================================================
          GARIS PEMBATAS
      ====================================================== */}

      {/* <div
        className="
          absolute
          inset-x-0
          bottom-0
          z-30
          h-1
          bg-white/80
        "
        aria-hidden="true"
      /> */}
    </article>
  );
};

export default BrideProfile;
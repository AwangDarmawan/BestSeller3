/**
 * ============================================================
 * QUOTE SECTION
 * ============================================================
 *
 * Tampilan:
 * - Background foto full screen
 * - Overlay gelap
 * - Quote di tengah
 * - Responsive semua device
 *
 * Breakpoint:
 * xs  : HP kecil
 * xe  : HP sedang
 * sm  : Tablet kecil
 * md  : Tablet
 * lg  : Laptop
 * xl  : Desktop
 * 2xl : Large Desktop
 */

const QuoteSection = () => {
  return (
    <section
      id="quote"
      className="
        relative
        isolate

        min-h-[100svh]
        w-full

        overflow-hidden

       
      "
    >
      {/* ======================================================
          BACKGROUND FOTO
      ====================================================== */}

      <img
        src="https://i.pinimg.com/1200x/90/12/8f/90128ffc3b600140bfa96611870692a9.jpg"
        alt=""
        loading="lazy"
        decoding="async"
        aria-hidden="true"
        className="
          absolute
          inset-0
          -z-20

          h-full
          w-full

          select-none

          object-cover
          object-center
        "
      />

      {/* ======================================================
          OVERLAY GELAP
      ====================================================== */}

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          -z-10

          bg-black/45

          xs:bg-black/40
          sm:bg-black/45
          md:bg-black/50
        "
        aria-hidden="true"
      />

      {/* ======================================================
          GRADIENT TAMBAHAN
      ====================================================== */}

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          -z-10

         
        "
        aria-hidden="true"
      />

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

          items-center
          justify-center

          px-5
          py-16

          xs:px-4
          xs:py-12

          xe:px-5

          sm:px-8
          sm:py-20

          md:px-10

          lg:px-14

          xl:px-20

          2xl:px-24
        "
      >
        {/* ====================================================
            QUOTE WRAPPER
        ==================================================== */}

        <div
          className="
            mx-auto
            w-full

            max-w-[280px]

            text-center

            xs:max-w-[290px]

            xe:max-w-[310px]

            sm:max-w-[430px]

            md:max-w-[520px]

            lg:max-w-[620px]

            xl:max-w-[700px]

            2xl:max-w-[760px]
          "
        >
          {/* ==================================================
              GARIS ATAS
          ================================================== */}

          <div
            className="
              mx-auto

              mb-5

              h-px
              w-14

              bg-white/80

              xs:mb-4
              xs:w-10

              sm:mb-6
              sm:w-16

              md:w-20

              lg:w-24
            "
            aria-hidden="true"
          />

          {/* ==================================================
              QUOTE
          ================================================== */}
<blockquote
data-aos="zoom-in"
data-aos-duration="1000"
data-aos-easing="ease-out-back"
  className="
    mx-auto
    max-w-[90%]

    font-reem
    font-bold

    text-[18px]
    leading-[1.7]

    tracking-normal
    text-white

    drop-shadow-[0_3px_8px_rgba(0,0,0,0.9)]

    xs:text-[15px]
    xs:leading-[1.65]

    xe:text-[16px]

    sm:max-w-[600px]
    sm:text-[18px]

    md:text-[20px]

    lg:text-[21px]

    xl:text-[23px]

    2xl:text-[25px]
  "
>
  "Semoga Allah memberkahimu dan memberkahi apa yang menjadi
  tanggung jawabmu, serta menyatukan kalian berdua dalam kebaikan."
</blockquote>

          {/* ==================================================
              SUMBER
          ================================================== */}

          <p
  className="
    mt-6

    font-reem
    font-black

    text-[15px]
    leading-[1.7]

    tracking-wide

    text-white

    drop-shadow-[0_3px_7px_rgba(0,0,0,0.95)]

    xs:mt-5
    xs:text-[13px]
    xs:leading-[1.65]

    xe:text-[14px]

    sm:mt-6
    sm:text-[16px]

    md:text-[18px]

    lg:text-[20px]

    xl:text-[22px]

    2xl:text-[24px]
  "
>
  (HR. Ahmad, at-Tirmidzi, an-Nasa'i, Abu Dawud,
  dan Ibnu Majah)
</p>

          {/* ==================================================
              GARIS BAWAH
          ================================================== */}

          <div
            className="
              mx-auto

              mt-5

              h-px
              w-14

              bg-white/80

              xs:mt-4
              xs:w-10

              sm:mt-6
              sm:w-16

              md:w-20

              lg:w-24
            "
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
};

export default QuoteSection;
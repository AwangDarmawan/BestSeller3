import CountDown from "./CountDown";
import { ayatData } from "./DataAyat";
import { TypeAnimation } from "react-type-animation";

const AyatSection = () => {
  return (
    <section
      id="ayat"
      className="
        relative
        flex
        min-h-[100svh]
        w-full
        overflow-hidden
        bg-transparent
      "
    >
      {/* ======================================================
          CONTAINER
      ====================================================== */}

      <div
        className="
          mx-auto
          flex
          min-h-[100svh]
          w-full
          max-w-[900px]
          flex-col

          px-0
        "
      >

        {/* ====================================================
            AREA KOSONG / TRANSPARAN
            Card akan terdorong ke bagian paling bawah
        ==================================================== */}

        <div
          className="
            flex-1
          "
          aria-hidden="true"
        />


        {/* ====================================================
            CARD AYAT
            SELALU DI BAGIAN PALING BAWAH
        ==================================================== */}

        <div
          className="
            relative
            z-20
            mt-auto
            w-full

            rounded-t-[28px]

            bg-white

            px-6
            pb-8
            pt-7

            shadow-[0_-8px_30px_rgba(0,0,0,0.08)]

            xs:rounded-t-[22px]
            xs:px-4
            xs:pb-7
            xs:pt-6

            xe:px-5

            sm:rounded-t-[26px]
            sm:px-8
            sm:pb-10
            sm:pt-8

            md:px-10
            md:pb-12
            md:pt-9

            lg:px-14
            lg:pb-14
            lg:pt-10

            xl:px-20
            xl:pb-16
            xl:pt-12

            2xl:px-24
          "
        >

          {/* ==================================================
              AYAT ARAB
          ================================================== */}

          <p
            className="
              text-center

              font-serif
              text-[16px]
              leading-[2]

              text-gray-800

              xs:text-[13px]
              xs:leading-[1.9]

              xe:text-[14px]

              sm:text-[18px]
              sm:leading-[2.1]

              md:text-[21px]

              lg:text-[23px]

              xl:text-[25px]
            "
            dir="rtl"
          >
            {ayatData.arabic}
          </p>


          {/* ==================================================
              TERJEMAHAN
          ================================================== */}

          {/* ==================================================
    TERJEMAHAN
================================================== */}

{/* <p
  className="
    mx-auto
    mt-6

    max-w-[700px]

    text-center

    font-reem

    text-[12px]
    font-medium
    leading-[1.8]

    tracking-wide

    text-gray-700

    xs:mt-5
    xs:max-w-[330px]
    xs:text-[10px]
    xs:leading-[1.7]

    xe:max-w-[360px]
    xe:text-[11px]

    sm:mt-6
    sm:max-w-[520px]
    sm:text-[13px]
    sm:leading-[1.9]

    md:max-w-[620px]
    md:text-[15px]

    lg:max-w-[700px]
    lg:text-[17px]

    xl:max-w-[760px]
    xl:text-[18px]
  "
>
  {ayatData.translation}
</p> */}
<TypeAnimation
  sequence={[
    ayatData.translation,
  ]}
  wrapper="p"
  speed={30}
  cursor={false}
  repeat={0}
  className="
    mx-auto
    mt-6

    max-w-[700px]

    text-center

    font-reem

    text-[12px]
    font-medium
    leading-[1.8]

    tracking-wide

    text-gray-700

    xs:mt-5
    xs:max-w-[330px]
    xs:text-[10px]
    xs:leading-[1.7]

    xe:max-w-[360px]
    xe:text-[11px]

    sm:mt-6
    sm:max-w-[520px]
    sm:text-[13px]
    sm:leading-[1.9]

    md:max-w-[620px]
    md:text-[15px]

    lg:max-w-[700px]
    lg:text-[17px]

    xl:max-w-[760px]
    xl:text-[18px]
  "
/>


          {/* ==================================================
              SUMBER
          ================================================== */}

          <p
            className="
              mt-5

              text-center

              font-sans
              text-[9px]
              font-semibold

              text-gray-800

              xs:mt-4
              xs:text-[8px]

              sm:mt-5
              sm:text-[10px]

              md:text-[11px]

              lg:text-xs
            "
          >
            {ayatData.source}
          </p>

  {/* ==================================================
              COUNTDOWN ACARA
          ================================================== */}

          <CountDown  
            targetDate={ayatData.eventDate}
          />
        </div>

      </div>
    </section>
  );
};

export default AyatSection;
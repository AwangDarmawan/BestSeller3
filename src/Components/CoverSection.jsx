import { MapPin, Send } from "lucide-react";

import { useParams } from "react-router-dom";

const CoverSection = ({onOpen}) => {
     const { nama } = useParams();

  const handleOpen = () => {
    onOpen();
  };
  return (
      <section
      className="
        relative
        flex
        min-h-screen
        w-full
        items-center
        justify-center
        overflow-hidden
      "
    >
      {/* Background Image */}
      <img
        src="https://i.pinimg.com/1200x/43/c9/a6/43c9a60f99b19f41c123b5d7e8322c2f.jpg"
        alt="Wedding Invitation"
        className="
          absolute
          inset-0
          h-full
          w-full
          object-cover
          object-center

          xs:object-[center_30%]
          xe:object-[center_30%]
        "
      />

      {/* Dark Overlay */}
      <div
        className="
          absolute
          inset-0
          bg-black/25
        "
        aria-hidden="true"
      />

      {/* Red Gradient Bottom */}
      <div
        className="
          absolute
          inset-x-0
          bottom-0
          h-[60%]
          bg-gradient-to-t
          from-red-950
          via-red-950/70
          to-transparent
        "
        aria-hidden="true"
      />

      {/* Additional Overlay */}
      <div
        className="
          absolute
          inset-0
          bg-gradient-to-b
          from-black/30
          via-transparent
          to-black/20
        "
        aria-hidden="true"
      />

      {/* ========================================
          TOP INFORMATION
      ======================================== */}
      {/* ========================================
    TOP INFORMATION
======================================== */}
<div

  className="
    absolute
    left-1/2
    top-5
    z-20
    flex
    -translate-x-1/2
    flex-col
    items-center
    justify-center
    text-center
    text-white

    xs:top-4

    xe:top-4

    sm:top-5

    md:top-6
  "
>
  {/* Information */}
  <div
    className="
      flex
      items-center
      justify-center
      gap-3
      whitespace-nowrap
      font-sans
      text-[8px]
      font-semibold
      drop-shadow-md

      xs:gap-2
      xs:text-[7px]

      xe:gap-2
      xe:text-[8px]

      sm:gap-4
      sm:text-[10px]

      md:text-[11px]

      lg:text-xs
    "
  >
    <h3 data-aos="fade-left"
data-aos-duration="1800"
data-aos-easing="ease-out-quart">
      23 Desember 2026
    </h3>

    <h3 data-aos="zoom-in"
data-aos-duration="2000"
data-aos-easing="ease-out-back">
      Wedding Invitation
    </h3>

    <h3 data-aos="fade-right"
data-aos-duration="1800"
data-aos-easing=" ease-out-quart" className="flex items-center gap-1">
      <MapPin
        size={10}
        strokeWidth={3}
        className="
          xs:h-2.5
          xs:w-2.5

          sm:h-3
          sm:w-3
        "
      />

      Jawa Barat
    </h3>
  </div>

  {/* The Wedding Of */}
  <h2
  data-aos="fade-up"
  data-aos-duration="3000"
data-aos-easing="ease-out-quart"
    className="
      mt-2
      font-reem
      text-[24px]
      font-normal
      leading-none
      tracking-tight
      drop-shadow-lg

      xs:mt-2
      xs:text-[20px]

      xe:text-[22px]

      sm:mt-3
      sm:text-[30px]

      md:text-[36px]

      lg:text-[42px]

      xl:text-[48px]

      2xl:text-[54px]
    "
  >
    The Wedding Of
  </h2>
</div>
      

      {/* ========================================
          MAIN CONTENT
      ======================================== */}
      {/* <div
        className="
          absolute
          inset-x-0
          top-[55%]
          z-10
          flex
          -translate-y-1/2
          flex-col
          items-center
          px-4
          text-center
          text-white

          xs:top-[70%]
          xs:px-3

          xe:top-[56%]
          xe:px-4

          sm:top-[57%]
          sm:px-6

          md:top-[58%]

          lg:top-[58%]

          xl:top-[57%]
        "
      > */}
      <div
  className="
    absolute
    inset-x-0
    bottom-10
    z-10
    flex
    flex-col
    items-center
    px-4
    text-center
    text-white

    xs:bottom-6
    xs:px-3

    xe:bottom-7
    xe:px-4

    sm:bottom-10
    sm:px-6

    md:bottom-12

    lg:bottom-14

    xl:bottom-16
  "
>
        {/* Couple Names */}
        <h1
          data-aos="zoom-in"
  data-aos-duration="3000"
data-aos-easing="ease-out-quart"
          className="
            font-motterdam
            text-[40px]
            leading-none
            drop-shadow-lg

            xs:text-[34px]

            xe:text-[38px]

            sm:text-[56px]

            md:text-[66px]

            lg:text-[74px]

            xl:text-[82px]

            2xl:text-[90px]
          "
        >
       Romeo & Juliet
        </h1>

        {/* Bride & Groom */}
        <div
          className="
            mt-2
            flex
            items-center
            gap-1
            font-sans
            text-xl
            font-light
            leading-none
            drop-shadow-md

            xs:mt-1
            xs:text-[15px]

            xe:text-[17px]

            sm:mt-3
            sm:text-[26px]

            md:text-[30px]

            lg:text-[34px]

            xl:text-[38px]
          "
        >
          <span
            className="
              font-motterdam
              text-sm

              xs:text-xs

              sm:text-base

              md:text-lg
            "
          >
            Dear
          </span>

          <span   data-aos="fade-left"
data-aos-duration="3500"
data-aos-easing="ease-out-quart">
            {nama}
          </span>
        </div>

        {/* Description */}
        <p
          className="
            mt-5
            max-w-[310px]
            font-sans
            text-[9px]
            font-semibold
            leading-[1.3]
            drop-shadow-md

            xs:mt-4
            xs:max-w-[270px]
            xs:text-[8px]

            xe:max-w-[285px]
            xe:text-[8.5px]

            sm:mt-7
            sm:max-w-[390px]
            sm:text-[11px]

            md:max-w-[430px]
            md:text-xs

            lg:max-w-[470px]
            lg:text-[13px]

            xl:max-w-[500px]
            xl:text-sm
          "
        >
          teriring rasa syukur dan mengharap ridho
          <br />

        Allah Subhanahu Wa Ta'ala, Kami
          <br />

          Mengundang Bapak/Ibu/Saudara/i Untuk
          <br />

          Hadir Pada Acara Pernikahan Kami.
        </p>

        {/* Button */}
        <button
  type="button"
  onClick={handleOpen}
  className="
    mt-5
    flex
    items-center
    gap-1.5
    rounded-full
    bg-white
    px-3
    py-2
    font-sans
    text-[20px]
    font-bold
    text-red-950
    shadow-lg
    transition-transform
    duration-300
    hover:scale-105
    active:scale-95

    xs:mt-4
    xs:px-2.5
    xs:py-1.5
    xs:text-[9px]

    sm:mt-6
    sm:px-4
    sm:py-2.5
    sm:text-xs

    md:px-5
    md:py-3
    md:text-sm
  "
>
  <span>Buka Undangan</span>

  <Send
    size={20}
    strokeWidth={2}
    className="rotate-[-25deg]"
  />
</button>
      </div>
    </section>
  );
};

export default CoverSection;
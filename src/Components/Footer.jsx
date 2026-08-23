import {
  FaInstagram,
  FaWhatsapp,
  FaChevronUp,
  FaGift,
} from "react-icons/fa";

export default function Footer() {
  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer
      className="
        relative
        w-full
        overflow-hidden
        bg-[#650000]
        text-white
      "
    >
      <div
        className="
          mx-auto
          flex
          w-full
          max-w-[480px]
          flex-col
          items-center
          px-5
          pb-6
          pt-8
          text-center

          xs:px-5

          xe:px-6
          xe:pt-9

          sm:max-w-[600px]
          sm:px-8
          sm:pt-10
          sm:pb-8
        "
      >
        {/* ========================================
            MADE BY
        ======================================== */}
        <p
          className="
            font-reem
            text-[7px]
            font-medium
            text-white

            xe:text-[15px]

            sm:text-[16px]
          "
        >
          Made By
        </p>

        <h2
          className="
            mt-1
            font-reem
            text-[21px]
            font-black
            leading-none
            tracking-[-1px]
            text-white

            xs:text-[28px]

            xe:text-[24px]

            sm:text-3xl
          "
        >
          4daDigital
        </h2>

        {/* ========================================
            PROMO
        ======================================== */}
        <div
          className="
            mt-6
            w-full
            max-w-[350px]
            rounded-xl
            border
            border-white/10
            bg-white/5
            px-4
            py-4

            xe:px-5

            sm:mt-7
            sm:max-w-[450px]
            sm:px-6
            sm:py-5
          "
        >
          <FaGift
            className="
              mx-auto
              text-[20px]

              xe:text-[20px]

              sm:text-xl
            "
          />

          <h3
            className="
              mt-2
              font-reem
              text-[15px]
              font-bold

              xe:text-[15px]

              sm:text-lg
              animate-pulse
            "
          >
            🎉 Promo Spesial Bulan Ini!
          </h3>

          <p
            className="
              mt-1
              font-reem
              text-[12px]
              leading-3
              text-white/80

              xe:text-[8px]

              sm:text-[10px]
              sm:leading-4
            "
          >
            Diskon hingga{" "}
            <span className="font-bold text-white">
              60%
            </span>{" "}
            untuk seluruh template website
            undangan digital.
          </p>

          {/* ========================================
              CTA
          ======================================== */}
          <a
            href="https://web-4dadigital.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="
              mt-3
              inline-flex
              rounded-full
              bg-white
              px-4
              py-1.5
              font-reem
              text-[15px]
              italic
              font-bold
              text-[#650000]
              transition
              duration-300
              hover:scale-105

              xe:px-5
              xe:py-2
              xe:text-[8px]

              sm:px-6
              sm:py-2.5
              sm:text-[10px]
            "
          >
            Lihat Semua Template
          </a>
        </div>

        {/* ========================================
            SOCIAL MEDIA
        ======================================== */}
        <div
          className="
            mt-6
            flex
            items-center
            justify-center
            gap-4

            sm:mt-8
            sm:gap-5
          "
        >
          <a
            href="#"
            aria-label="WhatsApp"
            className="
              transition
              duration-300
              hover:scale-110
            "
          >
            <FaWhatsapp
              className="
                text-[17px]

                xe:text-[19px]

                sm:text-2xl
              "
            />
          </a>

          <a
            href="#"
            aria-label="Instagram"
            className="
              transition
              duration-300
              hover:scale-110
            "
          >
            <FaInstagram
              className="
                text-[17px]

                xe:text-[19px]

                sm:text-2xl
              "
            />
          </a>
        </div>

        {/* ========================================
            COPYRIGHT
        ======================================== */}
        <p
          className="
            mt-5
            font-reem
            text-[6px]
            text-white/50

            xe:text-[7px]

            sm:mt-6
            sm:text-[9px]
          "
        >
          © {new Date().getFullYear()} 4daDigital.
          All Rights Reserved.
        </p>
      </div>

      {/* ========================================
          BACK TO TOP
      ======================================== */}
      <button
        type="button"
        onClick={handleScrollTop}
        aria-label="Kembali ke atas"
        className="
          absolute
          bottom-12
          right-3
          flex
          h-7
          w-7
          items-center
          justify-center
          rounded-full
          border
          border-white/30
          text-white
          transition
          hover:bg-white/10

          xe:right-4

          sm:right-6
        "
      >
        <FaChevronUp className="text-[8px]" />
      </button>
    </footer>
  );
}
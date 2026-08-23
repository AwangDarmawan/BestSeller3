import { useState } from "react";
import { Copy, Check } from "lucide-react";

/**
 * ============================================================
 * BANK CARD / ATM CARD
 * ============================================================
 *
 * Tampilan:
 * - Bentuk kartu ATM
 * - Ukuran proporsional
 * - Gradient bergelombang di bagian atas
 * - Nomor rekening lebih besar
 * - Nama pemilik lebih jelas
 * - Tombol copy
 * - Toast berhasil copy
 *
 * Responsive:
 * xs  : HP kecil
 * sm  : HP besar / tablet
 * md  : tablet
 * lg  : desktop
 */

const BankCard = ({ data }) => {
  const [copied, setCopied] = useState(false);

  // ==========================================================
  // COPY NOMOR REKENING
  // ==========================================================

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(data.accountNumber);

      setCopied(true);

      // Hilangkan toast setelah 2 detik
      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error("Gagal menyalin nomor rekening:", error);
    }
  };

  return (
    <div
      className="
        relative
        w-full
        max-w-[340px]
        sm:max-w-[390px]
        md:max-w-[420px]

        mx-auto
      "
    >
      {/* ======================================================
          TOAST SUCCESS
      ====================================================== */}

      <div
        className={`
          pointer-events-none
          absolute
          left-1/2
          top-0
          z-50

          -translate-x-1/2
          -translate-y-full

          whitespace-nowrap

          rounded-full
          bg-red-950
          px-4
          py-2

          font-sans
          text-[9px]
          font-semibold
          text-white

          shadow-xl

          transition-all
          duration-300

          sm:px-5
          sm:py-2.5
          sm:text-[10px]

          ${
            copied
              ? "translate-y-[-115%] opacity-100"
              : "translate-y-[-80%] opacity-0"
          }
        `}
      >
        ✓ Nomor rekening berhasil disalin
      </div>

      {/* ======================================================
          CARD ATM
      ====================================================== */}

      <article
        className="
          relative
          aspect-[1.586/1]

          w-full

          overflow-hidden

          rounded-[18px]

          bg-gradient-to-br
          from-[#777777]
          via-[#555555]
          to-[#3d3d3d]

          shadow-[0_14px_35px_rgba(0,0,0,0.25)]

          transition-all
          duration-300

          hover:-translate-y-1
          hover:shadow-[0_18px_40px_rgba(0,0,0,0.3)]
        "
      >

        {/* ====================================================
            GRADIENT GELOMBANG ATAS
        ==================================================== */}

        <div
          className="
            pointer-events-none
            absolute
            inset-x-0
            top-0

            h-[42%]

            overflow-hidden
          "
          aria-hidden="true"
        >

          {/* Gelombang pertama */}
          <div
            className="
              absolute
              -left-[10%]
              -top-[45%]

              h-[190%]
              w-[120%]

              rounded-[50%]

              bg-gradient-to-br
              from-[#dcdcdc]
              via-[#8c8c8c]
              to-[#5a5a5a]

              opacity-95
            "
          />

          {/* Gelombang kedua */}
          <div
            className="
              absolute
              -left-[20%]
              -top-[65%]

              h-[190%]
              w-[120%]

              rounded-[50%]

              border-b-[18px]
              border-white/10

              rotate-[-3deg]
            "
          />

          {/* Highlight */}
          <div
            className="
              absolute
              inset-x-0
              top-0

              h-16

              bg-gradient-to-b
              from-white/20
              to-transparent
            "
          />
        </div>

        {/* ====================================================
            KONTEN CARD
        ==================================================== */}

        <div
          className="
            relative
            z-10

            flex
            h-full
            flex-col

            justify-between

            p-5

            sm:p-6
            md:p-7
          "
        >

          {/* ==================================================
              HEADER BANK
          ================================================== */}

          <div
            className="
              flex
              items-start
              justify-between
            "
          >

            <div>
              <p
                className="
                  font-sans
                  text-[5px]
                  font-medium
                  uppercase
                  tracking-[0.15em]

                  text-white/70

                  sm:text-[6px]
                "
              >
                Bank
              </p>

              <h3
                className="
                  mt-0.5

                  font-sans
                  text-[17px]
                  font-black
                  uppercase
                  tracking-tight

                  text-white

                  drop-shadow-[0_2px_3px_rgba(0,0,0,0.3)]

                  sm:text-[20px]
                  md:text-[23px]
                "
              >
                {data.bank}
              </h3>
            </div>

            {/* Chip ATM */}
            <div
              className="
                mt-1

                h-[24px]
                w-[32px]

                rounded-[5px]

                border
                border-white/30

                bg-gradient-to-br
                from-[#f1f1f1]
                via-[#c7c7c7]
                to-[#8c8c8c]

                shadow-sm

                sm:h-[28px]
                sm:w-[38px]
              "
            >
              <div
                className="
                  grid
                  h-full
                  w-full
                  grid-cols-2
                  grid-rows-2

                  overflow-hidden
                  rounded-[5px]

                  opacity-40
                "
              >
                <div className="border-r border-b border-black/30" />
                <div className="border-b border-black/30" />
                <div className="border-r border-black/30" />
                <div />
              </div>
            </div>
          </div>

          {/* ==================================================
              NOMOR REKENING
          ================================================== */}

          <div className="mt-auto">

            <p
              className="
                font-sans
                text-[7px]
                font-medium
                uppercase
                tracking-[0.12em]

                text-white/65

                sm:text-[8px]
              "
            >
              Nomor Rekening
            </p>

            <p
              className="
                mt-1

                font-sans
                text-[20px]
                font-bold
                leading-none

                tracking-[0.08em]

                text-white

                drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]

                xs:text-[18px]

                sm:text-[23px]

                md:text-[26px]
              "
            >
              {data.accountNumber}
            </p>

          </div>

          {/* ==================================================
              FOOTER
          ================================================== */}

          <div
            className="
              mt-4

              flex
              items-end
              justify-between

              sm:mt-5
            "
          >

            {/* NAMA */}
            <div className="min-w-0">

              <p
                className="
                  font-sans
                  text-[6px]
                  uppercase
                  tracking-[0.12em]

                  text-white/60

                  sm:text-[7px]
                "
              >
                Atas Nama
              </p>

              <p
                className="
                  mt-0.5

                  max-w-[200px]

                  truncate

                  font-sans
                  text-[9px]
                  font-bold
                  uppercase

                  text-white

                  sm:text-[10px]
                  md:text-[11px]
                "
              >
                {data.accountName}
              </p>

            </div>

            {/* =================================================
                COPY BUTTON
            ================================================= */}

            <button
              type="button"
              onClick={handleCopy}
              aria-label={
                copied
                  ? "Nomor rekening berhasil disalin"
                  : `Salin nomor rekening ${data.accountNumber}`
              }
              className="
                flex
                h-9
                w-9
                shrink-0

                items-center
                justify-center

                rounded-lg

                bg-red-950

                text-white

                shadow-lg

                transition-all
                duration-200

                hover:scale-105
                hover:bg-red-900

                active:scale-90

                sm:h-10
                sm:w-10
              "
            >
              {copied ? (
                <Check
                  className="
                    h-4
                    w-4

                    sm:h-[18px]
                    sm:w-[18px]
                  "
                />
              ) : (
                <Copy
                  className="
                    h-4
                    w-4

                    sm:h-[18px]
                    sm:w-[18px]
                  "
                />
              )}
            </button>

          </div>

        </div>

        {/* ====================================================
            GLOSS EFFECT
        ==================================================== */}

        <div
          className="
            pointer-events-none
            absolute
            inset-0

            bg-gradient-to-br
            from-white/10
            via-transparent
            to-black/10
          "
          aria-hidden="true"
        />

      </article>
    </div>
  );
};

export default BankCard;    
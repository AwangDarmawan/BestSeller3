import { useState } from "react";

import {
  ChevronDown,
  ChevronUp,
  Copy,
  Check,
} from "lucide-react";

import BankCard from "./BankCard";

import {
  rekeningData,
  giftAddress,
} from "./DataRekening";




const GiftSection = () => {

  // =========================================================
  // STATE
  // =========================================================

  const [showAccount, setShowAccount] = useState(false);

  const [copiedAddress, setCopiedAddress] = useState(false);


  // =========================================================
  // COPY ALAMAT
  // =========================================================

  const handleCopyAddress = async () => {

    const fullAddress =
      `${giftAddress.recipient}, ${giftAddress.address}`;

    try {

      await navigator.clipboard.writeText(fullAddress);

      setCopiedAddress(true);

      setTimeout(() => {
        setCopiedAddress(false);
      }, 2000);

    } catch (error) {

      console.error(
        "Gagal menyalin alamat:",
        error
      );

    }
  };


  return (

    <section
      id="gift"
      className="
        relative
        w-full
        overflow-hidden
           
           
      "
    >

      {/* =====================================================
          BACKGROUND MAROON
      ===================================================== */}

      <div
        className="
          absolute
          inset-x-0
          top-0
          z-0

          h-[230px]

          bg-[#570000]

          sm:h-[250px]

          md:h-[250px]

          lg:h-[230px]
        "
      />


      {/* =====================================================
          CONTENT
      ===================================================== */}

      <div
        className="
          relative
          z-10

          mx-auto

          flex
          w-full

          flex-col
          items-center

          px-0

          pb-16

          sm:pb-20

          md:pb-24
        "
      >


        {/* ===================================================
            KOMPOSISI UTAMA
        =================================================== */}

        <div
          className="
            relative

            w-[212px]

            h-[273px]

            shrink-0

            sm:w-[235px]
            sm:h-[303px]

            md:w-[260px]
            md:h-[335px]

            lg:w-[285px]
            lg:h-[367px]
          "
        >


          {/* =================================================
              FOTO
          ================================================= */}

          <div
  className="
    absolute

    left-[16%]
    top-[7.7%]

    z-20

    w-[78.8%]

    overflow-hidden

    shadow-[0_8px_18px_rgba(0,0,0,0.30)]

    before:absolute
    before:inset-0
    before:z-10
    before:pointer-events-none
    before:shadow-[inset_0_0_18px_rgba(0,0,0,0.28)]
  "
>
  <img
    src="https://i.pinimg.com/1200x/90/12/8f/90128ffc3b600140bfa96611870692a9.jpg"
    alt="Wedding Gift"
    className="
      block
      w-full
      h-auto
      object-cover
      rounded
    "
  />
</div>

          {/* =================================================
              CARD PUTIH
          ================================================= */}

          <div
            className="
              absolute
              rounded
              left-[33%]
              top-[52.4%]

              z-30

              w-[62.3%]

              min-h-[111px]

              bg-white

              px-[11px]
              py-[12px]

              shadow-[0_3px_10px_rgba(0,0,0,0.10)]

              sm:min-h-[123px]
              sm:px-[13px]
              sm:py-[13px]

              md:min-h-[136px]
              md:px-[15px]
              md:py-[15px]

              lg:min-h-[149px]
              lg:px-[17px]
              lg:py-[16px]
            "
          >

            {/* ===============================================
                DESKRIPSI
            =============================================== */}

            <p
              className="
                m-0

                font-reem

                text-[7px]
                my-2
                leading-[1.45]

                text-gray-700

                sm:text-[9px]

                md:text-[7px]

                lg:text-[7.5px]
              "
            >
              Do’a restu keluarga, sahabat, serta
              rekan-rekan semua merupakan kebahagiaan
              bagi kami. Namun, jika ingin memberikan
              tanda kasih, dapat melalui rekening berikut.
              Selain itu, jika ingin memberikan hadiah
              dapat mengirimkannya dengan senang hati
              menerimanya dan tentunya kami akan
              menjaganya dengan baik.
            </p>


            {/* ===============================================
                BUTTON
            =============================================== */}

            <div
              className="
                mt-[10px]

                flex
                justify-center

                sm:mt-[11px]

                md:mt-[12px]

                lg:mt-[13px]
              "
            >

              <button
               data-aos="fade-up"
  data-aos-duration="1800"
  data-aos-easing="ease-out-quart"
                type="button"

                onClick={() =>
                  setShowAccount((prev) => !prev)
                }

                aria-expanded={showAccount}

                className="
                  inline-flex

                  items-center
                  justify-center

                  gap-[2px]

                  rounded-[1px]

                  bg-[#570000]

                  px-[13px]
                  py-[6px]

                  font-reem

                  text-[10px]

                  font-semibold

                  leading-none

                  text-white

                  shadow-sm

                  transition-all
                  duration-300

                  hover:bg-[#700000]

                  active:scale-95

                  sm:px-[15px]
                  sm:py-[7px]
                  sm:text-[15px]

                  md:px-[17px]
                  md:py-[8px]
                  md:text-[10px]

                  lg:px-[19px]
                  lg:py-[9px]
                  lg:text-[15px]
                "
              >

                <span>
                  {showAccount
                    ? "Tutup Rekening"
                    : "Lihat Rekening"}
                </span>


                {showAccount ? (

                  <ChevronUp
                    className="
                      h-[7px]
                      w-[7px]

                      sm:h-[8px]
                      sm:w-[8px]

                      md:h-[9px]
                      md:w-[9px]
                    "
                  />

                ) : (

                  <ChevronDown
                    className="
                      h-[7px]
                      w-[7px]

                      sm:h-[8px]
                      sm:w-[8px]

                      md:h-[9px]
                      md:w-[9px]
                    "
                  />

                )}

              </button>

            </div>

          </div>

        </div>


        {/* ===================================================
            AREA REKENING
        =================================================== */}

        {showAccount && (

          <div
            className="
              relative
              z-20

              mt-[-20px]

              flex
              w-[calc(100%-32px)]

              max-w-[430px]

              flex-col
              items-center

              gap-5

              animate-[fadeIn_0.35s_ease-out]

              sm:mt-0

              sm:w-[calc(100%-48px)]

              md:max-w-[480px]
            "
          >


            {/* =================================================
                JUDUL
            ================================================= */}

            <h2
              className="
                font-motterdam

                text-[32px]

                font-normal

                leading-none

                text-[#570000]

                sm:text-[38px]

                md:text-[45px]
                mt-7
              "
            >
              Wedding Gift
            </h2>


            {/* =================================================
                BANK CARD
            ================================================= */}

            <div
              className="
                flex
                w-full

                flex-col

                gap-4
              "
            >

              {rekeningData.map((rekening) => (

                <BankCard
                  key={rekening.id}
                  data={rekening}
                />

              ))}

            </div>


            {/* =================================================
                HADIAH FISIK
            ================================================= */}

            <h3
              className="
                mt-2

                font-reem

                text-[13px]

                font-bold

                tracking-[0.08em]

                text-gray-600

                sm:text-[15px]

                md:text-[17px]
              "
            >
              Kirim Hadiah Fisik
            </h3>


            {/* =================================================
                ALAMAT
            ================================================= */}

            <div
              className="
                relative

                flex

                w-full

                items-center

                rounded-xl

                border
                border-gray-200

                bg-white

                px-9
                py-4

                shadow-sm

                sm:px-11
                sm:py-5
              "
            >


              {/* ===============================================
                  COPY BUTTON
              =============================================== */}

              <button
                type="button"

                onClick={handleCopyAddress}

                aria-label="Salin alamat"

                className="
                  absolute

                  left-2.5
                  top-1/2

                  flex

                  -translate-y-1/2

                  items-center
                  justify-center

                  rounded

                  p-1

                  text-gray-600

                  transition

                  hover:bg-gray-100

                  sm:left-3
                "
              >

                {copiedAddress ? (

                  <Check
                    className="
                      h-3.5
                      w-3.5

                      text-green-700

                      sm:h-4
                      sm:w-4
                    "
                  />

                ) : (

                  <Copy
                    className="
                      h-3.5
                      w-3.5

                      sm:h-4
                      sm:w-4
                    "
                  />

                )}

              </button>


              {/* ===============================================
                  TEXT ALAMAT
              =============================================== */}

              <p
                className="
                  w-full

                  text-center

                  font-reem

                  text-[8px]

                  leading-[1.5]

                  text-gray-700

                  sm:text-[9px]

                  md:text-[10px]
                "
              >

                <span className="font-semibold">
                  {giftAddress.recipient}
                </span>

                <br />

                {giftAddress.address}

              </p>

            </div>

          </div>

        )}

      </div>

    </section>
  );
};


export default GiftSection;
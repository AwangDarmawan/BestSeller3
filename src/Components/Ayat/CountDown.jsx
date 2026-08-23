import { useEffect, useState } from "react";

/**
 * ============================================================
 * COUNTDOWN ACARA
 * ============================================================
 *
 * Font angka:
 * Reem Kufi
 *
 * Menampilkan:
 * Hari
 * Jam
 * Menit
 * Detik
 */

const CountDown = ({ targetDate }) => {
  // ==========================================================
  // HITUNG WAKTU TERSISA
  // ==========================================================

  const calculateTimeLeft = () => {
    const difference =
      new Date(targetDate).getTime() - Date.now();

    if (difference <= 0) {
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
      };
    }

    return {
      days: Math.floor(
        difference / (1000 * 60 * 60 * 24)
      ),

      hours: Math.floor(
        (difference / (1000 * 60 * 60)) % 24
      ),

      minutes: Math.floor(
        (difference / (1000 * 60)) % 60
      ),

      seconds: Math.floor(
        (difference / 1000) % 60
      ),
    };
  };

  const [timeLeft, setTimeLeft] = useState(
    calculateTimeLeft()
  );

  // ==========================================================
  // UPDATE SETIAP 1 DETIK
  // ==========================================================

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  // ==========================================================
  // DATA COUNTDOWN
  // ==========================================================

  const countdownItems = [
    {
      value: timeLeft.days,
      label: "Hari",
    },
    {
      value: timeLeft.hours,
      label: "Jam",
    },
    {
      value: timeLeft.minutes,
      label: "Menit",
    },
    {
      value: timeLeft.seconds,
      label: "Detik",
    },
  ];

  return (
    <div
      className="
        mt-8
        w-full
        text-center

        xs:mt-7
        sm:mt-9
        md:mt-10
        lg:mt-12
      "
    >
      {/* ======================================================
          JUDUL
      ====================================================== */}

      <h2
        className="
          font-sans
          text-[9px]
          font-bold
          uppercase
          tracking-[0.22em]
          text-red-950

          xs:text-[10px]
          sm:text-[20px]
          md:text-[21px]
          lg:text-md
        "
      >
        Menuju Hari Bahagia
      </h2>
<h2
 data-aos="fade-right"
data-aos-duration="1800"
data-aos-easing=" ease-out-quart"
  className="
    inline-flex
    items-center
    justify-center

    rounded-full

    border
    border-red-950/30

    bg-red-950

    px-5
    py-2

    font-reem
    text-[10px]
    font-semibold

    tracking-[0.15em]

    text-white

    shadow-md
    shadow-red-950/10

    transition-all
    duration-300

    hover:-translate-y-0.5
    hover:shadow-lg

    xs:px-4
    xs:py-1.5
    xs:text-[10px]

    sm:px-6
    sm:py-2.5
    sm:text-[16px]

    md:px-7
    md:py-3
    md:text-[18px]

    lg:px-8
    lg:py-3
    lg:text-[20px]
  "
>
  23 Desember 2026
</h2>

      {/* ======================================================
          COUNTDOWN
      ====================================================== */}

      <div
        className="
          mx-auto
          mt-4

          grid
          w-full
          max-w-[420px]
          grid-cols-4

          gap-2

          xs:max-w-[330px]
          xs:gap-1.5

          xe:max-w-[350px]

          sm:max-w-[430px]
          sm:gap-3

          md:max-w-[480px]
          md:gap-4

          lg:max-w-[520px]
        "
      >
        {countdownItems.map((item) => (
          <div
            key={item.label}
            className="
              flex
              min-w-0
              flex-col
              items-center
              justify-center

              rounded-xl
              border
              border-red-950/10
              bg-[#fafafa]

              px-2
              py-3

              shadow-sm

              xs:rounded-lg
              xs:px-1
              xs:py-2.5

              sm:rounded-xl
              sm:px-3
              sm:py-3

              md:py-4
            "
          >
            {/* =================================================
                ANGKA
                REEM KUFI
            ================================================= */}

            <span
              className="
                font-reem

                text-[20px]
                font-semibold
                leading-none
                tracking-tight
                text-red-950

                xs:text-[17px]
                xe:text-[18px]

                sm:text-[23px]

                md:text-[26px]

                lg:text-[29px]
              "
            >
              {String(item.value).padStart(2, "0")}
            </span>

            {/* =================================================
                LABEL
            ================================================= */}

              <span
      className="
        mt-2

        font-reem
        text-[9px]
        font-bold
        uppercase
        tracking-[0.08em]
        text-gray-900

        xs:text-[8px]
        xe:text-[8.5px]

        sm:text-[10px]
        md:text-[11px]
        lg:text-[12px]
      "
    >
      {item.label}
    </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CountDown;
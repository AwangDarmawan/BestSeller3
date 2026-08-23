import { useEffect, useState } from "react";
import { FaCheckCircle, FaRegClock } from "react-icons/fa";

import RsvpForm from "./RsvpForm";
import { getData } from "../../Services/Api";

export default function RsvpSection() {
  const [datas, setDatas] = useState([]);
    
  // ========================================
  // FETCHING TETAP SEPERTI SEBELUMNYA
  // ========================================
  const fetchData = async () => {
    try {
      const data = await getData();
      setDatas(data || []);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ========================================
  // JUMLAH KEHADIRAN
  // ========================================
  const jumlahHadir = datas.filter(
    (item) => item.kehadiran === "Ya"
  ).length;

  const jumlahTidakHadir = datas.filter(
    (item) => item.kehadiran === "Tidak"
  ).length;
  const jumlahMungkin = datas.filter(
  (item) => item.kehadiran === "Mungkin"
).length;

  // ========================================
  // FORMAT WAKTU
  // ========================================
  const formatTime = (date) => {
    if (!date) return "";

    const now = new Date();
    const created = new Date(date);

    const diff = Math.floor(
      (now - created) / 1000
    );

    if (diff < 60) {
      return `${diff} detik lalu`;
    }

    const minutes = Math.floor(diff / 60);

    if (minutes < 60) {
      return `${minutes} menit lalu`;
    }

    const hours = Math.floor(minutes / 60);

    if (hours < 24) {
      return `${hours} jam lalu`;
    }

    const days = Math.floor(hours / 24);

    return `${days} hari lalu`;
  };

  return (
    <section
      id="rsvp"
      className="
        w-full
        bg-transparent
        px-2
        py-5

        xs:px-2
        xe:px-3

        sm:px-4
        relative
      "
    >
      <div
        className="
          mx-auto
          w-full
          max-w-[335px]

          xs:max-w-[335px]
          xe:max-w-[370px]

          sm:max-w-[420px]
          bg-white
          rounded-full
        "
      >
        {/* ========================================
            CARD UTAMA
        ======================================== */}
        <div
          className="
            overflow-hidden
            rounded-[10px]
            border
            border-gray-300
            bg-white
            shadow-[0_2px_12px_rgba(0,0,0,0.18)]
          "
        >
          {/* ========================================
              HEADER
          ======================================== */}
          <div
            className="
              px-3
              pt-3
              pb-2

              xs:px-3
              xs:pt-3

              xe:px-4
              xe:pt-3
            "
          >
            <h2
              className="
                font-reem
                text-[20px]
                font-bold
                leading-none
                text-gray-900
              "
            >
              RSVP
            </h2>

            <h3
              className="
                mt-[2px]
                font-reem
                text-[20px]
                font-bold
                leading-none
                text-gray-900
              "
            >
              Doa & Ucapan
            </h3>

            <p
              className="
                mt-[3px]
                font-reem
                text-[10px]
                leading-3
                text-gray-500
              "
            >
              Doakan dan berikan ucapan terbaik untuk Kami di hari pernikahan
            </p>

           {/* ========================================
    JUMLAH HADIR / MUNGKIN / TIDAK
======================================== */}
<div
  className="
    mt-3
    grid
    grid-cols-3
    gap-2
  "
>
  {/* HADIR */}
  <div
    className="
      flex
      h-7
      flex-col
      items-center
      justify-center
      bg-[#a7a7a7]
      text-white
    "
  >
    <span
      className="
        font-sans
        text-[10px]
        font-semibold
        leading-none
      "
    >
      {jumlahHadir}
    </span>

    <span
      className="
        mt-[2px]
        font-reem   
        text-[10px]
        leading-none
      "
    >
      Hadir
    </span>
  </div>

  {/* MUNGKIN HADIR */}
  <div
    className="
      flex
      h-7
      flex-col
      items-center
      justify-center
      bg-[#949494]
      text-white
    "
  >
    <span
      className="
        font-sans
        text-[9px]
        font-semibold
        leading-none
      "
    >
      {jumlahMungkin}
    </span>

    <span
      className="
        mt-[2px]
        font-sans
        text-[10px]
        leading-none
      "
    >
      Mungkin 
    </span>
  </div>

  {/* TIDAK HADIR */}
  <div
    className="
      flex
      h-7
      flex-col
      items-center
      justify-center
      bg-[#7f7f7f]
      text-white
    "
  >
    <span
      className="
        font-sans
        text-[9px]
        font-semibold
        leading-none
      "
    >
      {jumlahTidakHadir}
    </span>

    <span
    
      className="
        mt-[2px]
        font-sans
        text-[10px]
        leading-none
      "
    >
      Tidak
    </span>
  </div>
</div>

            {/* ========================================
                FORM
            ======================================== */}
             {/* FORM */}
        <RsvpForm PropfetchData={fetchData} />
          </div>

          {/* ========================================
              LIST UCAPAN
          ======================================== */}
          <div
            className="
              px-3
              pb-2

              xs:px-3

              xe:px-4
            "
          >
            {datas.length === 0 ? (
              <div
                className="
                  py-8
                  text-center
                  font-sans
                  text-[15px]
                  text-gray-400
                "
              >
                Belum ada ucapan
              </div>
            ) : (
              <div
                className="
                  max-h-[300px]
                  space-y-1.5
                  overflow-y-auto
                  pr-1

                  [scrollbar-width:thin]
                "
              >
                {datas.map((item) => (
                  <div
                    key={item.id}
                    className="
                      relative
                      rounded-[9px]
                      bg-[#f5f5f5]
                      px-3
                      py-2
                    "
                  >
                    {/* ========================================
                        NAMA + STATUS
                    ======================================== */}
                    <div
                      className="
                        flex
                        items-center
                        gap-1
                        font-reem
                      "
                    >
                      <h4
                        className="
                          font-reem
                          italic
                          text-[15px]
                          font-bold
                          leading-none
                          text-[#166534]
                        "
                      >
                        {item.nama}
                      </h4>

                      {/* STATUS */}
                      {item.kehadiran === "Ya" && (
                        <span
                          className="
                            flex
                            items-center
                            gap-[2px]
                            font-reem
                            text-[9px]
                            text-green-500
                          "
                        >
                          <FaCheckCircle size={9} />
                          Hadir
                        </span>
                      )}

                      {item.kehadiran === "Mungkin" && (
                        <span
                          className="
                            font-reem
                            text-[9px]
                            text-yellow-600
                          "
                        >
                          Mungkin
                        </span>
                      )}

                      {item.kehadiran === "Tidak" && (
                        <span
                          className="
                            font-reem
                            text-[9px]
                            text-red-500
                          "
                        >
                          Tidak Hadir
                        </span>
                      )}
                    </div>

                    {/* ========================================
                        PESAN
                    ======================================== */}
                    <p
                      className="
                        mt-1
                        break-words
                        font-reem
                        text-[12px]
                        leading-[11px]
                        text-gray-700
                      "
                    >
                      {item.pesan}
                    </p>

                    {/* ========================================
                        WAKTU
                    ======================================== */}
                    {item.created_at && (
                      <div
                        className="
                          mt-1
                          flex
                          items-center
                          gap-1
                          font-sans
                          text-[10px]
                          text-gray
                        "
                      >
                        <FaRegClock size={8} />

                        {formatTime(item.created_at)}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ========================================
              PAGINATION STYLE
          ======================================== */}
          {datas.length > 0 && (
            <div
              className="
                flex
                items-center
                justify-center
                gap-3
                border-t
                border-gray-100
                px-3
                py-2
                font-reem
                text-[10px]
              "
            >
              <button
                type="button"
                className="
                  text-gray-400
                  transition
                  hover:text-gray-700
                "
              >
                ← Previous
              </button>

              <button
                type="button"
                className="
                  font-semibold
                  text-[#c99500]
                "
              >
                1
              </button>

              <button
                type="button"
                className="
                  text-gray-500
                  transition
                  hover:text-gray-800
                "
              >
                2
              </button>

              <button
                type="button"
                className="
                  font-semibold
                  text-[#c99500]
                "
              >
                Next →
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
export default function Penutup({
  backgroundImage,
  namaPasangan = "Romeo Juliet",
}) {
  return (
    <section
      className="
        relative
        isolate
        min-h-[430px]
        w-full
        overflow-hidden
        bg-[#650000]
        text-white

        xs:min-h-[430px]

        xe:min-h-[450px]

        sm:min-h-[520px]
      "
    >
      {/* ========================================
          BACKGROUND
      ======================================== */}
      <div
        className="
          absolute
          inset-0
          -z-20
          bg-cover
          bg-center
          bg-no-repeat
        "
        style={{
          backgroundImage: `url(${"https://i.pinimg.com/736x/aa/9e/30/aa9e30d4e628dc8b4224031afeaa5843.jpg"})`,
        }}
        aria-hidden="true"
      />

      {/* ========================================
          OVERLAY MERAH
      ======================================== */}
      <div
        className="
          absolute
          inset-0
          -z-10
          bg-gradient-to-b
          from-[#650000]/10
          via-[#650000]/45
          to-[#650000]
        "
        aria-hidden="true"
      />

      {/* ========================================
          CONTENT
      ======================================== */}
      <div
        className="
          mx-auto
          flex
          min-h-[430px]
          w-full
          max-w-[400px]
          flex-col
          items-center
          justify-end
          px-5
          pb-10
          text-center

          xs:min-h-[430px]

          xe:min-h-[450px]

          sm:min-h-[520px]
          sm:max-w-[600px]
          sm:pb-14
        "
      >
        {/* ========================================
            NAMA PASANGAN
        ======================================== */}
        <h2
          className="
            font-motterdam
            text-[30px]
            leading-none
            text-white
            drop-shadow-md

            xs:text-[31px]

            xe:text-[34px]

            sm:text-5xl
          "
        >
          {namaPasangan}
        </h2>

        {/* ========================================
            UCAPAN PENUTUP
        ======================================== */}
        <p
  className="
    mt-5
    max-w-[300px]
    font-reem
    text-[15px]
    leading-[18px]
    text-white

    xs:max-w-[270px]
    xs:text-[14px]
    xs:leading-[17px]

    xe:max-w-[320px]
    xe:text-[15px]
    xe:leading-[18px]

    sm:max-w-[430px]
    sm:text-[18px]
    sm:leading-6
  "
>
  Merupakan kehormatan bagi kami apabila
  Bapak/Ibu/Saudara/i berkenan hadir untuk
  memberikan doa restu kepada kami.
  
</p>

     

        {/* ========================================
            TERIMA KASIH
        ======================================== */}
        <p
          className="
            mt-3
            font-reem
            text-[15px]
            font-semibold
            text-white

            xe:text-[15px]

            sm:text-md
          "
        >
          Terima Kasih.
        </p>
      </div>
    </section>
  );
}
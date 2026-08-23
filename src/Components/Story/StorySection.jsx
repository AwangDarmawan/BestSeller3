import { Heart } from "lucide-react";
import { DataStory } from "./DataStory";




const StorySection = () => {
  return (
    <section
      id="love-story"
      className="
        relative
        w-full
        overflow-hidden
        bg-white
      "
    >

      {/* ======================================================
          CONTAINER UTAMA
      ====================================================== */}

      <div
        className="
          mx-auto
          w-full
          max-w-[900px]

          px-4
          py-16

          xs:px-3
          xs:py-12

          xe:px-4
          xe:py-14

          sm:px-6
          sm:py-20

          md:px-8
          md:py-24

          lg:px-10
          lg:py-28

          xl:px-12
          xl:py-32

          2xl:px-16
        "
      >

        {/* ====================================================
            HEADER
        ==================================================== */}

        <header
        data-aos="fade-up"
  data-aos-duration="1800"
  data-aos-easing="ease-out-quart"
          className="
            relative
            flex
            flex-col
            items-center
            text-center
          "
        >

          {/* ==================================================
              JUDUL
          ================================================== */}

          <h2
            data-aos="fade-up"
  data-aos-duration="2000"
  data-aos-easing="ease-out-quart"
            className="
               font-reem
              text-[50px]
              font-normal
              leading-tight
              tracking-[0.04em]
              text-gray-900

              xs:text-[21px]

              xe:text-[23px]

              sm:text-[28px]

              md:text-[34px]

              lg:text-[40px]

              xl:text-[44px]
            "
          >
            Our Love Story
          </h2>


          {/* ==================================================
              GARIS DECORATIVE
          ================================================== */}

          <div
          data-aos="fade-down"
  data-aos-duration="1800"
  data-aos-easing="ease-out-quart"
            className="
              mt-5
              flex
              flex-col
              items-center

              xs:mt-4

              sm:mt-6
            "
            aria-hidden="true"
          >

            {/* Titik atas */}

            <span
              className="
                h-1.5
                w-1.5
                rounded-full
                bg-red-950/70
              "
            />

            {/* Garis */}

            <span
              className="
                h-14
                w-px
                bg-red-950/30

                xs:h-10

                sm:h-16

                md:h-20
              "
            />

          </div>

        </header>


        {/* ====================================================
            LOVE STORY LIST
        ==================================================== */}

        <div
          className="
            mt-2

            xs:mt-1

            sm:mt-3

            md:mt-4
          "
        >

          {DataStory.map((story) => (
            <article
             data-aos="fade-up"
  data-aos-duration="1800"
  data-aos-easing="ease-out-quart"
              key={story.id}
              className="
                relative
                mx-auto
                w-full
                max-w-[700px]
              "
            >

              {/* ==================================================
                  STORY TITLE
              ================================================== */}

              <div
                className="
                  flex
                  flex-col
                  items-center
                  text-center
                "
              >

                {/* =================================================
                    JUDUL CERITA
                ================================================= */}

                <h3
                  className="
                    font-motterdam
                    text-[31px]
                    font-normal
                    leading-none
                    text-gray-900

                    xs:text-[27px]

                    xe:text-[29px]

                    sm:text-[35px]

                    md:text-[40px]

                    lg:text-[45px]

                    xl:text-[50px]
                  "
                >
                  {story.title}
                </h3>


                {/* =================================================
                    GARIS BAWAH
                ================================================= */}

                <div
                  className="
                    mt-2
                    h-px
                    w-16
                    bg-gray-300

                    xs:w-12

                    sm:w-20

                    md:w-24
                  "
                  aria-hidden="true"
                />

              </div>


              {/* ==================================================
                  GARIS TIMELINE
              ================================================== */}

              <div
                className="
                  mt-5
                  flex
                  justify-center

                  xs:mt-4

                  sm:mt-6

                  md:mt-7
                "
                aria-hidden="true"
              >
                <div
                  className="
                    h-8
                    w-px
                    bg-red-950/30

                    xs:h-6

                    sm:h-10

                    md:h-12
                  "
                />
              </div>


              {/* ==================================================
                  FOTO
              ================================================== */}

              <figure
  className="
    relative
    mx-auto
    w-full
    overflow-hidden
    bg-gray-100
  "
>
  <img
    src={story.image}
    alt={`Cerita cinta - ${story.title}`}
    loading="lazy"
    decoding="async"
    className="
      block
      h-auto
      w-full
      max-w-full
      object-contain
      select-none
    "
  />
</figure>


              {/* ==================================================
                  GARIS SETELAH FOTO
              ================================================== */}

              <div
                className="
                  flex
                  justify-center
                "
                aria-hidden="true"
              >
                <div
                  className="
                    h-8
                    w-px
                    bg-red-950/25

                    xs:h-6

                    sm:h-10

                    md:h-12
                  "
                />
              </div>


              {/* ==================================================
                  DESKRIPSI
              ================================================== */}

             <div
  className="
    mx-auto
    w-full
    max-w-[700px]
    text-center

    px-3

    xs:px-4

    sm:px-6

    md:px-8
  "
>
  <p
    className="
      font-reem
     
      leading-[1.8]
      text-gray-600

      
      text-[10px]

      xs:text-[10.5px]


      xe:text-[11px]

    
      sm:text-[13px]

   
      md:text-[15px]

    
      lg:text-[16px]

     
      xl:text-[17px]

      2xl:text-[18px]
    "
  >
    {story.description}
  </p>
</div>

              {/* ==================================================
                  ICON LOVE
              ================================================== */}

              <div
                className="
                  mt-6
                  flex
                  justify-center

                  xs:mt-5

                  sm:mt-7

                  md:mt-8
                "
              >

                <div
                  className="
                    flex
                    h-7
                    w-7
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-red-950/20

                    xs:h-6
                    xs:w-6

                    sm:h-8
                    sm:w-8
                  "
                >

                  <Heart
                    className="
                      h-3
                      w-3

                      fill-red-950/10
                      text-red-950/70

                      xs:h-2.5
                      xs:w-2.5

                      sm:h-3.5
                      sm:w-3.5
                    "
                    strokeWidth={1.5}
                  />

                </div>

              </div>

            </article>
          ))}

        </div>

      </div>

    </section>
  );
};

export default StorySection;
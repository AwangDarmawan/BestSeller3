import { eventData } from "./eventData";
import EventCard from "./EventCard";


const EventSection = () => {
  return (
    <section
      id="acara"
      className="
        w-full
        overflow-hidden
        bg-[#253b20]
      "
    >
      {/* ======================================================
          AKAD
      ====================================================== */}

      <EventCard
        {...eventData.akad}
      />


      {/* ======================================================
          RESEPSI
      ====================================================== */}

      <EventCard
        {...eventData.resepsi}
      />
    </section>
  );
};

export default EventSection;
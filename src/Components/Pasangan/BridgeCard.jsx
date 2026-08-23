import { groom, bride } from "./DataPasangan";
import BrideProfile from "./BridgeProfile";

const BridgeCard = () => {
  return (
    <section
      id="pasangan"
      className="
        relative
        z-20
        -mt-[1px]
        w-full
        overflow-hidden
        bg-[#eeeeec]
      "
    >

      {/* ======================================================
          PRIA
      ====================================================== */}

      <BrideProfile data={groom} />


      {/* ======================================================
          WANITA
      ====================================================== */}

      <BrideProfile data={bride} />

    </section>
  );
};

export default BridgeCard;
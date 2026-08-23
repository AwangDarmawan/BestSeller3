export default function NavItem({
  icon: Icon,
  label,
  active,
  onClick,
}) {
  return (
    <li className="flex justify-center">
      <button
        onClick={onClick}
        aria-label={label}
        title={label}
        className={`
          group

          flex
          items-center
          justify-center

          w-10
          h-10

          sm:w-11
          sm:h-11

          rounded-xl

          transition-all
          duration-300

          ${
            active
              ? `
                bg-gradient-to-br
                from-green-950
                via-green-950/70
                to-green-900/70

                shadow-lg
                shadow-[#C9A227]/40

                scale-110
              `
              : `
            
                bg-red-950

                hover:bg-[#5F3320]

                hover:-translate-y-1

                hover:shadow-lg
              `
          }
        `}
      >
        <Icon
          size={20}
          className={`
            transition-all
            duration-300

            ${
              active
                ? "text-white scale-110"
                : "text-[#F7F4EF] group-hover:scale-110"
            }
          `}
        />
      </button>
    </li>
  );
}
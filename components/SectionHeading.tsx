import Reveal from "@/components/fx/Reveal";

type SectionHeadingProps = {
  index: string;
  jp: string;
  title: string;
  align?: "left" | "center";
};

export default function SectionHeading({
  index,
  jp,
  title,
  align = "left",
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div className={centered ? "text-center" : ""}>
      <Reveal y={20} blur={4}>
        <div
          className={`flex items-center gap-4 ${centered ? "justify-center" : ""}`}
        >
          <span className="text-[10px] tracking-[0.4em] text-gold">
            {index}
          </span>
          <span className="h-px w-12 bg-gold/40" aria-hidden="true" />
          <span className="font-jp text-xs tracking-[0.4em] text-gold">
            {jp}
          </span>
        </div>
      </Reveal>
      <Reveal delay={0.15} y={30}>
        <h2 className="mt-6 font-serif text-4xl font-light leading-tight text-ivory sm:text-6xl">
          {title}
        </h2>
      </Reveal>
    </div>
  );
}

import { Cormorant_Garamond, Poppins } from "next/font/google";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export default function Invitation() {
  return (
    <section className="px-8 pt-12 pb-24 text-center">
      <p className={`${poppins.className} text-[11px] uppercase tracking-[0.45em] text-[#5C6E8C]`}>
        Together with their families
      </p>
      <h2 className={`${cormorant.className} mt-10 text-5xl leading-tight text-[#1A3B69]`}>
        Request the honour
        <br />
        of your presence
      </h2>
      <p className={`${poppins.className} mt-12 text-lg leading-8 text-[#5C6E8C]`}>
        As we celebrate
        <br />
        our wedding
      </p>
    </section>
  );
}

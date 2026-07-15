import { Cormorant_Garamond, Poppins } from "next/font/google";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export default function WeddingInfo() {
  return (
    <section className="bg-white px-6 py-24">
      <p className={`${poppins.className} text-center uppercase tracking-[0.35em] text-xs text-[#5C6E8C]`}>
        Wedding Details
      </p>
      <h2 className={`${cormorant.className} mt-4 text-center text-4xl text-[#1A3B69]`}>
        Join us as we begin
        <br />
        our forever
      </h2>
      <div className="mt-12 rounded-[36px] border border-[#A3B2CA] bg-[#F7FAFD] p-8 shadow-sm">
        <div className="space-y-8">
          <div>
            <p className={`${poppins.className} uppercase tracking-[0.25em] text-xs text-[#5C6E8C]`}>
              Wedding Day
            </p>
            <h3 className={`${cormorant.className} mt-2 text-3xl text-[#778FB2]`}>
              Sunday
            </h3>
            <p className={`${poppins.className} mt-1 text-[#5C6E8C]`}>
              23 August 2026
            </p>
          </div>
          <hr className="border-[#A3B2CA]" />
          <div>
            <p className={`${poppins.className} uppercase tracking-[0.25em] text-xs text-[#5C6E8C]`}>
              Muhurtham
            </p>
            <h3 className={`${cormorant.className} mt-2 text-3xl text-[#778FB2]`}>
              9:30 AM
            </h3>
            <p className={`${poppins.className} text-[#5C6E8C]`}>
              to 10:30 AM
            </p>
          </div>
          <hr className="border-[#A3B2CA]" />
          <div>
            <p className={`${poppins.className} uppercase tracking-[0.25em] text-xs text-[#5C6E8C]`}>
              Temple
            </p>
            <h3 className={`${cormorant.className} mt-2 text-2xl text-[#778FB2]`}>
              Sree Vadakurumba Temple
            </h3>
            <p className={`${poppins.className} text-[#5C6E8C]`}>
              Thiroor
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

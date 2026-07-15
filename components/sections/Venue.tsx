export default function Venue() {
  return (
    <section className="bg-[#F7FAFD] px-6 py-24">

      <p className="text-center text-xs uppercase tracking-[0.35em] text-[#5C6E8C]">
        Venue
      </p>

      <h2 className="heading-font mt-4 text-center text-4xl text-[#1A3B69]">
        Sree Vadakurumba
        <br />
        Temple
      </h2>

      <p className="mt-3 text-center text-lg text-[#5C6E8C]">
        Thiroor
      </p>

      <div className="mt-12 rounded-[36px] bg-white p-8 shadow-sm border border-[#A3B2CA]">

        <div className="space-y-8">

          <div>
            <p className="uppercase tracking-[0.25em] text-xs text-[#5C6E8C]">
              Wedding Ceremony
            </p>

            <h3 className="heading-font mt-2 text-3xl text-[#778FB2]">
              Sunday
            </h3>

            <p className="mt-1 text-[#5C6E8C]">
              23 August 2026
            </p>
          </div>

          <hr className="border-[#A3B2CA]" />

          <div>
            <p className="uppercase tracking-[0.25em] text-xs text-[#5C6E8C]">
              Muhurtham
            </p>

            <h3 className="heading-font mt-2 text-3xl text-[#778FB2]">
              9:30 AM
            </h3>

            <p className="text-[#5C6E8C]">
              to 10:30 AM
            </p>
          </div>

          <hr className="border-[#A3B2CA]" />

          <div>
            <p className="uppercase tracking-[0.25em] text-xs text-[#5C6E8C]">
              Address
            </p>

            <h3 className="heading-font mt-2 text-2xl leading-relaxed text-[#778FB2]">
              Sree Vadakurumba Temple
            </h3>

            <p className="text-[#5C6E8C]">
              Thiroor, Kerala
            </p>
          </div>

        </div>

      </div>

      <a
        href="https://maps.app.goo.gl/a3Bn744NajGLs52H7"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-10 block w-full rounded-full bg-[#889DBE] py-4 text-center text-lg font-medium text-white transition duration-300 hover:bg-[#7386AC]"
      >
        📍 Open in Google Maps
      </a>

      <p className="mt-6 text-center text-sm leading-7 text-[#5C6E8C]">
        We kindly request all our dear family and friends
        <br />
        to arrive 15–20 minutes before the Muhurtham.
      </p>

    </section>
  );
}

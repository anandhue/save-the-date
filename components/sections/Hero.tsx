export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 bg-[#FFFDFB]">

      {/* Soft Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#FFF6F8_0%,#FFFDFB_70%)]" />

      {/* Decorative Arch */}
      <div className="absolute top-24 h-[380px] w-[260px] rounded-t-full border border-[#F3E9EB] opacity-40" />

      <div className="relative z-10 mx-auto max-w-sm text-center">

        <p className="text-[11px] uppercase tracking-[0.45em] text-slate-500">
          SAVE THE DATE
        </p>

        <h1 className="heading-font mt-10 text-7xl font-light leading-none text-[#D89AB0]">
          Akshay
          <br />

          <span className="text-3xl text-[#D89AB0]">&</span>

          <br />

          Sneha
        </h1>

        <p className="mt-10 text-[11px] uppercase tracking-[0.35em] text-slate-500">
          ARE GETTING MARRIED
        </p>

        <div className="mx-auto mt-8 h-px w-24 bg-[#E8D8DC]" />

        <p className="heading-font mt-8 text-2xl text-[#2E2A2A]">
          23 August 2026
        </p>

        <button className="mt-8 rounded-full bg-[#E8B7C5] px-10 py-4 text-sm font-medium text-white transition duration-300 hover:scale-105">
          View Invitation
        </button>

      </div>
    </section>
  );
}

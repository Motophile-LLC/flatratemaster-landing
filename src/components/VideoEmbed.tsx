export default function VideoEmbed() {
  return (
    <section className="bg-grit relative overflow-hidden border-b border-border-color/60 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
          See It In <span className="text-lime">Action</span>
        </h2>
        <p className="mt-3 text-white/60">
          Watch the walkthrough and see why flat-rate techs are done leaving
          money on the table.
        </p>

        <div className="mt-10 aspect-video w-full overflow-hidden rounded-2xl border border-border-color shadow-2xl">
          <iframe
            width="100%"
            height="100%"
            src="https://www.youtube.com/embed/jGx_QVSLw3w?cc_load_policy=1&rel=0"
            title="Flat Rate Master walkthrough"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </section>
  );
}

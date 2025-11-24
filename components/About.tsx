import React from "react";

export const About: React.FC = () => {
  return (
    <section
      id="about"
      className="py-24 px-6 bg-white rounded-t-[3rem] md:rounded-t-[5rem] -mt-12 relative z-10 border-t border-charcoal/5 shadow-neosoft"
    >
      <div className="container mx-auto max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          <div className="col-span-1 md:col-span-4 sticky top-24">
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-lg rotate-2 border border-charcoal/10">
              <img
                // src="https://picsum.photos/seed/artist/600/800"
                src="https://res.cloudinary.com/dhwrnmpds/image/upload/v1763574257/Screenshot_2025-11-19_231402_yzofdv.png"
                alt="Artist Portrait"
                className="w-full h-full object-cover grayscale contrast-125 hover:grayscale-0 transition-all duration-500"
              />
            </div>
            <div className="mt-6 text-center md:text-left">
              <h3 className="font-serif text-2xl italic">Omar Bazaz</h3>
              <p className="text-sm text-charcoal/60 mt-1">
                Based in Srinagar, Kashmir🍁
              </p>
            </div>
          </div>

          <div className="col-span-1 md:col-span-8 md:pl-12">
            <h2 className="font-serif text-4xl md:text-6xl mb-10 leading-tight">
              "I believe design is the <br />
              <span className="bg-mint/50 px-2 rounded-lg italic">
                softest form
              </span>{" "}
              of revolution."
            </h2>

            <div className="space-y-6 text-lg font-sans text-charcoal/80 leading-relaxed">
              <p>
                Born in 1985 in Srinagar, Kashmir, I grew up surrounded by
                warmth, resilience, and the majestic Himalayas rising like
                ancient guardians around the Happy Valley. Before art claimed
                me, I lived another life as a professional aviator—an existence
                defined by discipline, altitude, and sky. Yet somewhere between
                departures and arrivals, I felt a deeper calling: the need to
                tell stories.
              </p>
              <p>
                My journey into{" "}
                <strong className="text-charcoal font-semibold decoration-lavender decoration-4 underline underline-offset-4">
                  filmmaking and photography
                </strong>
                , began with that leap of faith. I discovered that the camera,
                much like the cockpit, demands intuition and precision. It
                became a way to explore emotion through contrast—to carve
                meaning out of shadow, to reveal tenderness
                <em>within vast and unforgiving landscapes</em>, My work is an
                ongoing dialogue with impermanence, wonder, and the delicate
                balance between resilience and fragility.
              </p>
              <p>
                Influenced by the <strong>master craftsmen of Kashmir</strong>,
                I approach every frame with meticulous care. Each image
                undergoes a sculpting process—refining mood, tone, and intention
                until it communicates exactly what it must. These narratives,
                often cinematic in tone, explore the quiet tension between
                humanity and the natural world.
              </p>

              <p>
                My photography and visual essays have appeared in
                <em>Architectural Digest</em>, <em>House and Garden</em>,{" "}
                <em>Goodearth</em>,<em>Living etc.</em>, <em>Outlook India</em>,
                and <em>TRT World</em>, and I’ve contributed to multiple film
                projects across India and abroad.
              </p>

              <p>
                When I’m not creating, I am observing—the way fog settles on a
                mountainside at dawn, how light fractures inside an old
                windowpane, the fleeting poetry hidden within ordinary moments.
                These are my muses.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-6 border-t border-charcoal/10 pt-8">
              <div>
                <h4 className="text-xs uppercase tracking-widest text-charcoal/50 mb-2">
                  Services
                </h4>
                <ul className="space-y-1 text-sm md:text-base font-medium">
                  <li>Art Direction</li>
                  <li>Brand Identity</li>
                  <li>Digital Illustration</li>
                </ul>
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-widest text-charcoal/50 mb-2">
                  Exhibitions
                </h4>
                <ul className="space-y-1 text-sm md:text-base font-medium">
                  <li>2023 — Mono, Berlin</li>
                  <li>2022 — Flux, London</li>
                  <li>2021 — Arches, Paris</li>
                </ul>
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-widest text-charcoal/50 mb-2">
                  Awards
                </h4>
                <ul className="space-y-1 text-sm md:text-base font-medium">
                  <li>Awwwards SOTD</li>
                  <li>Behance Feature</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

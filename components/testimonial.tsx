"use client";

import { TimelineContent } from "@/components/ui/timeline-animation";
import { useRef } from "react";

function ClientFeedback() {
  const testimonialRef = useRef<HTMLDivElement>(null);

  const revealVariants = {
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        delay: i * 0.4,
        duration: 0.5,
      },
    }),
    hidden: {
      filter: "blur(10px)",
      y: -20,
      opacity: 0,
    },
  };

  return (
    <main className="w-full bg-white">
      <section className="relative h-full container text-black mx-auto rounded-lg py-14 bg-white" ref={testimonialRef}>
        <article className={"max-w-screen-md mx-auto text-center space-y-2 "} >
          <TimelineContent as="h1" className={"xl:text-4xl text-3xl font-bold text-zinc-900 tracking-tight leading-tight font-sans"} animationNum={0} customVariants={revealVariants} timelineRef={testimonialRef}>
            Trusted by Startups and the world&apos;s largest companies
          </TimelineContent>
          <TimelineContent as="p" className={"mx-auto text-zinc-500 text-sm md:text-base leading-relaxed font-sans max-w-xl"} animationNum={1} customVariants={revealVariants} timelineRef={testimonialRef}>
            Let&apos;s hear how our clients feel about StackAudit
          </TimelineContent>
        </article>
        
        <div className="lg:grid lg:grid-cols-3 gap-2 flex flex-col w-full lg:py-10 pt-10 pb-4 lg:px-10 px-4">
          <div className="md:flex lg:flex-col lg:space-y-2 h-full lg:gap-0 gap-2 ">
            <TimelineContent animationNum={0} customVariants={revealVariants} timelineRef={testimonialRef} className="lg:flex-[7] flex-[6] flex flex-col justify-between relative bg-zinc-50 overflow-hidden rounded-lg border border-gray-200 p-5">
              <div className="absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:50px_56px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]"></div>
              <article className="mt-auto relative z-10">
                <p className="text-zinc-700 font-sans text-sm md:text-base leading-relaxed italic">
                  &ldquo;StackAudit has been a game-changer for us. Their local secret auditing is
                  top-notch and their CLI team is incredibly responsive.&rdquo;
                </p>
                <div className="flex justify-between pt-5">
                  <div>
                    <h2 className="font-bold text-zinc-950 font-sans lg:text-lg text-sm">
                      Guillermo Rauch
                    </h2>
                    <p className="text-zinc-500 text-xs font-sans">CEO of Vercel</p>
                  </div>
                  <img
                    src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=687&auto=format&fit=crop"
                    alt="logo"
                    className="w-16 h-16 rounded-xl object-cover"
                  />
                </div>
              </article>
            </TimelineContent>
            
            <TimelineContent animationNum={1} customVariants={revealVariants} timelineRef={testimonialRef} className="lg:flex-[3] flex-[4] lg:h-fit lg:shrink-0 flex flex-col justify-between relative bg-blue-600 text-white overflow-hidden rounded-lg border border-blue-500 p-5">
              <article className="mt-auto relative z-10">
                <p className="font-sans text-sm leading-relaxed italic">
                  &ldquo;We&apos;ve seen incredible results with StackAudit. Their local pre-commit hooks and
                  dedication are unmatched.&rdquo;
                </p>
                <div className="flex justify-between pt-5">
                  <div>
                    <h2 className="font-bold text-white font-sans text-lg">Rika Shinoda</h2>
                    <p className="text-blue-100 text-xs font-sans">CEO of Kintsugi</p>
                  </div>
                  <img
                    src="https://images.unsplash.com/photo-1512485694743-9c9538b4e6e0?q=80&w=687&auto=format&fit=crop"
                    alt="logo"
                    className="w-16 h-16 rounded-xl object-cover"
                  />
                </div>
              </article>
            </TimelineContent>
          </div>
          
          <div className="lg:h-full md:flex lg:flex-col h-fit lg:space-y-2 lg:gap-0 gap-2">
            <TimelineContent animationNum={2} customVariants={revealVariants} timelineRef={testimonialRef} className="flex flex-col justify-between relative bg-[#111111] text-white overflow-hidden rounded-lg border border-zinc-800 p-5">
              <article className="mt-auto relative z-10">
                <p className="2xl:text-base text-sm font-sans leading-relaxed italic">
                  &ldquo;Their CLI core is highly professional, and their innovative local TUI solutions
                  have truly transformed the way our devs operate.&rdquo;
                </p>
                <div className="flex justify-between items-end pt-5">
                  <div>
                    <h2 className="font-bold text-white font-sans lg:text-lg text-md">
                      Reacher
                    </h2>
                    <p className="text-zinc-400 text-xs font-sans">CEO of OdeaoLabs</p>
                  </div>
                  <img
                    src="https://images.unsplash.com/photo-1566753323558-f4e0952af115?q=80&w=1021&auto=format&fit=crop"
                    alt="logo"
                    className="lg:w-16 lg:h-16 w-12 h-12 rounded-xl object-cover"
                  />
                </div>
              </article>
            </TimelineContent>
            
            <TimelineContent animationNum={3} customVariants={revealVariants} timelineRef={testimonialRef} className="flex flex-col justify-between relative bg-[#111111] text-white overflow-hidden rounded-lg border border-zinc-800 p-5">
              <article className="mt-auto relative z-10">
                <p className="2xl:text-base text-sm font-sans leading-relaxed italic">
                  &ldquo;We&apos;re extremely satisfied with StackAudit. Their native Go binary and offline
                  design have exceeded our expectations.&rdquo;
                </p>
                <div className="flex justify-between items-end pt-5">
                  <div>
                    <h2 className="font-bold text-white font-sans lg:text-lg text-md">John</h2>
                    <p className="text-zinc-400 text-xs font-sans">CEO of Labsbo</p>
                  </div>
                  <img
                    src="https://images.unsplash.com/photo-1615109398623-88346a601842?q=80&w=687&auto=format&fit=crop"
                    alt="logo"
                    className="lg:w-16 lg:h-16 w-12 h-12 rounded-xl object-cover"
                  />
                </div>
              </article>
            </TimelineContent>
            
            <TimelineContent animationNum={4} customVariants={revealVariants} timelineRef={testimonialRef} className="flex flex-col justify-between relative bg-[#111111] text-white overflow-hidden rounded-lg border border-zinc-800 p-5">
              <article className="mt-auto relative z-10">
                <p className="2xl:text-base text-sm font-sans leading-relaxed italic">
                  &ldquo;Their developer support is absolutely exceptional. They are always available on Discord,
                  helping us secure our local repositories.&rdquo;
                </p>
                <div className="flex justify-between items-end pt-5">
                  <div>
                    <h2 className="font-bold text-white font-sans lg:text-lg text-md">
                      Steven Sunny
                    </h2>
                    <p className="text-zinc-400 text-xs font-sans">CEO of boxefi</p>
                  </div>
                  <img
                    src="https://images.unsplash.com/photo-1740102074295-c13fae3e4f8a?q=80&w=687&auto=format&fit=crop"
                    alt="logo"
                    className="lg:w-16 lg:h-16 w-12 h-12 rounded-xl object-cover"
                  />
                </div>
              </article>
            </TimelineContent>
          </div>
          
          <div className="h-full md:flex lg:flex-col lg:space-y-2 lg:gap-0 gap-2">
            <TimelineContent animationNum={5} customVariants={revealVariants} timelineRef={testimonialRef} className="lg:flex-[3] flex-[4] flex flex-col justify-between relative bg-blue-600 text-white overflow-hidden rounded-lg border border-blue-500 p-5">
              <article className="mt-auto relative z-10">
                <p className="font-sans text-sm leading-relaxed italic">
                  &ldquo;StackAudit has been a key partner in our growth and compliance journey.&rdquo;
                </p>
                <div className="flex justify-between pt-5">
                  <div>
                    <h2 className="font-bold text-white font-sans text-lg">Guillermo Rauch</h2>
                    <p className="text-blue-100 text-xs font-sans">CEO of OdeaoLabs</p>
                  </div>
                  <img
                    src="https://images.unsplash.com/photo-1563237023-b1e970526dcb?q=80&w=765&auto=format&fit=crop"
                    alt="logo"
                    className="w-16 h-16 rounded-xl object-cover"
                  />
                </div>
              </article>
            </TimelineContent>
            
            <TimelineContent animationNum={6} customVariants={revealVariants} timelineRef={testimonialRef} className="lg:flex-[7] flex-[6] flex flex-col justify-between relative bg-zinc-50 overflow-hidden rounded-lg border border-gray-200 p-5">
              <div className="absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:50px_56px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]"></div>
              <article className="mt-auto relative z-10">
                <p className="text-zinc-700 font-sans text-sm md:text-base leading-relaxed italic">
                  &ldquo;StackAudit has been a true game-changer for us. Their exceptional local service,
                  combined with deep container health checks, has made a significant impact on our workflow.&rdquo;
                </p>
                <div className="flex justify-between pt-5">
                  <div>
                    <h2 className="font-bold text-zinc-950 font-sans lg:text-lg text-sm">Paul Brauch</h2>
                    <p className="text-zinc-500 text-xs font-sans">CTO of Spectrum</p>
                  </div>
                  <img
                    src="https://images.unsplash.com/photo-1590086782957-93c06ef21604?q=80&w=687&auto=format&fit=crop"
                    alt="logo"
                    className="w-16 h-16 rounded-xl object-cover"
                  />
                </div>
              </article>
            </TimelineContent>
          </div>
        </div>

        <div className="absolute border-b border-zinc-200 bottom-4 h-16 z-[2] md:w-full w-[90%] md:left-0 left-[5%]">
          <div className="container mx-auto w-full h-full relative before:absolute before:-left-2 before:-bottom-2 before:w-4 before:h-4 before:bg-white before:shadow-sm before:border border-gray-200 before:border-gray-300 after:absolute after:-right-2 after:-bottom-2 after:w-4 after:h-4 after:bg-white after:shadow-sm after:border after:border-gray-300 "></div>
        </div>
      </section>
    </main>
  );
}

export default ClientFeedback;

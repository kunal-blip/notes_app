import Link from 'next/link'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { HeroHeader } from '@/components/hero-section-2-header'
// import LogoCloud from '@/components/hero-section-2-logo-cloud'

export default function HeroSection() {
    return (
      <>
        <HeroHeader />
        <main className="overflow-hidden">
          <section className="pt-30">
            <div className="mx-auto max-w-7xl px-6">
                <div className="flex flex-col items-start justify-center gap-6">

                    <h1 className="max-w-2xl text-balance text-5xl font-medium tracking-tight md:text-6xl">
                    🔥 Forge Smarter Notes.
                    <br />
                    Code Better.
                    </h1>

                    <p className="max-w-2xl text-left text-lg md:text-xl">
                    Supercharge your workflow with NoteForge - the smartest way to
                    capture, brainstorm, and organize your ideas.
                    </p>

                    {/* Button */}
                    <Button
                    className="w-fit"
                    size="lg"
                    render={<Link href="#" />}
                    nativeButton={false}
                    >
                    Get Started
                    </Button>

                </div>
              <div className="relative -mx-2 mt-8 overflow-hidden rounded-3xl bg-black p-2 max-sm:-mr-56 sm:mt-12">
                <div className="bg-background ring-foreground/6.5 before:mask-radial-at-top-left before:mask-radial-from-65% before:mask-radial-[100%_60%] before:ring-foreground before:border-foreground/10 relative rounded-2xl p-2 shadow-2xl shadow-black/55 ring before:absolute before:-inset-px before:z-10 before:size-56 before:rounded-tl-2xl before:border-l before:border-t">
                  <div className="bg-foreground/2 z-1 absolute inset-0 rounded-2xl"></div>
                  <Image
                    className="bg-background aspect-15/8 relative rounded-2xl"
                    src="/mail2.png"
                    alt="app screen"
                    width="2700"
                    height="1440"
                  />
                </div>
              </div>
            </div>
          </section>
        </main>
      </>
    );
}

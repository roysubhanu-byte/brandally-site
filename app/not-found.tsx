import { Button } from "@/components/v2/ui";

export default function NotFound() {
  return (
    <section className="flex flex-1 items-center justify-center bg-paper py-32">
      <div className="px-6 text-center">
        <p className="font-display text-8xl text-rust">404</p>
        <h1 className="mt-2 text-3xl text-coal">This page doesn&apos;t exist</h1>
        <p className="mt-3 text-stone">It may have moved when we rebuilt the site.</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/">Back to home</Button>
          <Button href="/case-studies" variant="outline">See case studies</Button>
        </div>
      </div>
    </section>
  );
}

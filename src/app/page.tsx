import Link from "next/link";
import { ArrowRight, FileImage, FileText, Film, ImageDown, PenTool, ShieldCheck, Sparkles, Wand2 } from "lucide-react";
import { Container } from "@/components/layout/Container";

const tools = [
  { name: "Image Compressor", href: "/image-compressor", icon: FileImage, description: "Reduce image size easily", badge: "🖼" },
  { name: "PDF Compressor", href: "/pdf-compressor", icon: FileText, description: "Reduce PDF size", badge: "📄" },
  { name: "Video Compressor", href: "/video-compressor", icon: Film, description: "Compress video", badge: "🎥" },
  { name: "Image to PDF", href: "/image-to-pdf", icon: ImageDown, description: "Convert photos into PDF", badge: "🖼 → 📄" },
  { name: "PDF Editor", href: "/pdf-editor", icon: PenTool, description: "Reorder, rotate and remove pages", badge: "✏️" },
  { name: "Image to SVG", href: "/image-to-svg", icon: Wand2, description: "Convert image to scalable SVG", badge: "⚡" },
];

const faqs = [
  "How does image compression work?",
  "Can I compress a PDF?",
  "Can I compress a video?",
  "Can I choose the target file size?",
  "Are uploaded files stored?",
  "How long are temporary files retained?",
  "Can I convert multiple images to one PDF?",
  "What file formats are supported?",
];

export default function Home() {
  return (
    <div className="pb-20">
      <section className="bg-gradient-to-b from-slate-50 via-white to-slate-100">
        <Container className="py-20 lg:py-28">
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm">
                <Sparkles className="h-3.5 w-3.5 text-violet-600" /> Secure file optimization
              </div>
              <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Compress & Convert Files
              </h1>
              <p className="mt-5 max-w-xl text-lg text-slate-600">
                Fast, simple and privacy-focused file tools. Compress images, PDFs and videos. Convert your photos into professional PDF documents.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/image-compressor" className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-slate-700">
                  Start Compressing <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/image-to-pdf" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50">
                  Convert to PDF
                </Link>
              </div>
              <div className="mt-8 flex flex-wrap gap-6 text-sm text-slate-600">
                <span>Upload: image, PDF, video</span>
                <span>Temporary file handling</span>
                <span>Secure and private</span>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_24px_80px_rgba(15,23,42,0.08)]">
              <div className="rounded-2xl bg-slate-900 p-5 text-white">
                <div className="text-sm uppercase tracking-[0.2em] text-slate-300">Workflow</div>
                <div className="mt-6 space-y-4">
                  {[
                    "Upload your file",
                    "Choose settings",
                    "Process and optimize",
                    "Download the result",
                  ].map((step, index) => (
                    <div key={step} className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-sm font-semibold">{index + 1}</div>
                      <div className="text-sm text-slate-200">{step}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center justify-between text-sm font-medium text-slate-700">
                  <span>Privacy</span>
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                </div>
                <p className="mt-2 text-sm text-slate-600">Your files are processed securely and temporary files are automatically removed.</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <div className="mb-10 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">All tools</p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900">Built for fast compression and conversion</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-6">
            {tools.map(({ name, href, icon: Icon, description, badge }) => (
              <Link key={name} href={href} className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-900 text-xl text-white shadow-sm">{badge}</div>
                <h3 className="text-2xl font-semibold text-slate-900">{name}</h3>
                <p className="mt-3 text-sm text-slate-600">{description}</p>
                <div className="mt-6 flex items-center gap-2 text-sm font-medium text-slate-900">
                  Open Tool <Icon className="h-4 w-4 transition group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-slate-900 py-20 text-white">
        <Container>
          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-300">How it works</p>
            <h2 className="mt-3 text-3xl font-bold">Quick and streamlined</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-4">
            {[
              "Upload",
              "Choose settings",
              "Process",
              "Download",
            ].map((step, index) => (
              <div key={step} className="rounded-3xl border border-slate-700 bg-slate-800/80 p-6">
                <div className="text-sm text-slate-300">Step {index + 1}</div>
                <div className="mt-3 text-2xl font-semibold">{step}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Features</p>
              <h2 className="mt-3 text-3xl font-bold text-slate-900">Built for privacy and speed</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {[
                "Smart file size reduction",
                "Reusable compression abstractions",
                "Responsive uploader experience",
                "Clear processing states",
                "Secure temporary handling",
                "Vercel-friendly deployment model",
              ].map((feature) => (
                <div key={feature} className="rounded-2xl border border-slate-200 bg-white p-5 text-slate-700 shadow-sm">
                  {feature}
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section id="about" className="bg-slate-100 py-20">
        <Container>
          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">FAQ</p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900">Frequently asked questions</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {faqs.map((faq) => (
              <div key={faq} className="rounded-2xl border border-slate-200 bg-white p-5 text-base font-medium text-slate-700 shadow-sm">
                {faq}
              </div>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}

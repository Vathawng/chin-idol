import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="border-t border-chrome/35 bg-gradient-to-b from-[#060729] to-[#17183f] text-white">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-32 py-16 flex flex-col lg:flex-row lg:items-start justify-between gap-12">
        <div>
          <h2 className="font-display text-[32px] leading-none text-white uppercase">
            Chin American Idol
          </h2>
          <p className="font-body text-[16px] text-white/75 mt-3 max-w-sm">
            Celebrating the voices of Chin State, Myanmar — one vote at a time.
          </p>
          <p className="font-body text-[16px] text-white/60 mt-6">
            © {new Date().getFullYear()} Chin American Idol
          </p>
          <Image
            src="/images/logo.png"
            alt="Chin American Idol"
            width={160}
            height={157}
            className="h-[130px] w-auto mt-6"
          />
        </div>

        <div>
          <nav className="flex flex-wrap gap-x-10 gap-y-2">
            <Link href="/" className="font-display text-[24px] sm:text-[32px] text-white uppercase hover:text-chrome transition-colors">
              Home
            </Link>
            <Link href="/watch" className="font-display text-[24px] sm:text-[32px] text-white uppercase hover:text-chrome transition-colors">
              Live
            </Link>
            <Link href="/#contestants" className="font-display text-[24px] sm:text-[32px] text-white uppercase hover:text-chrome transition-colors">
              Contestants
            </Link>
          </nav>
          <p className="font-body text-[16px] text-white/75 mt-6">
            For inquiries, please email{" "}
            <a href="mailto:cyona@info.org" className="underline hover:text-chrome">
              cyona@info.org
            </a>
          </p>
        </div>
      </div>

      {/* Built-by credit — VBX Web Services: cream hornbill mark + live text on the dark footer */}
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-32 pb-10 flex items-center justify-center gap-2.5">
        <span className="font-body text-[14px] text-[#EAE3D4]/70">Built by</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/vbx-mark-cream.svg"
          alt=""
          aria-hidden="true"
          width={22}
          height={25}
          className="h-6 w-auto"
        />
        <span className="font-body text-[15px] font-semibold tracking-wide text-[#EAE3D4]">
          VBX Web Services
        </span>
      </div>
    </footer>
  );
}

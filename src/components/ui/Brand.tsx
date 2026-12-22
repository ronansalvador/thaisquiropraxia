import Image from "next/image";
import { site } from "@/config/site";
export default function Brand({ light = false }: { light?: boolean }) {
  return <a href="#inicio" aria-label="Thaís Quiropraxia, início" className="inline-flex shrink-0 items-center gap-3">
    <Image src={site.assets.logo} alt="" width={54} height={54} className="size-12 rounded-full object-cover" />
    <span className={`font-heading text-2xl leading-none ${light ? "text-white" : "text-primary"}`}>Thaís <span className="block font-body text-[0.58rem] font-medium tracking-[0.26em] uppercase">Quiropraxia</span></span>
  </a>;
}

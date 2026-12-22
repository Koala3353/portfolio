import Image from "next/image";
import DriftRow from "@/components/motion/DriftRow";
import ShotParallax from "@/components/motion/ShotParallax";
import { basePath } from "@/lib/site";

/** Photos from Keene's LinkedIn honors section, kept in public/competitions. */
const photos = [
  {
    src: "/competitions/bpi-datawave-pitch.webp",
    w: 1200,
    h: 726,
    alt: "Keene's team presenting a slide titled Right the first time to a room of judges",
    caption: "Pitching to BPI's data team at the DataWave 2026 finals. We were one of 5 finalists out of 200+ teams, and I came away with a job offer.",
    where: "BPI DataWave 2026 · AI hackathon by the Bank of the Philippine Islands",
    size: "wide",
  },
  {
    src: "/competitions/bpi-datawave-team.webp",
    w: 900,
    h: 1200,
    alt: "Keene and five teammates standing in front of the BPI DataWave backdrop",
    caption: "The team I led at DataWave.",
    where: "BPI DataWave 2026",
    size: "tall",
  },
  {
    src: "/competitions/fusion-team.webp",
    w: 1200,
    h: 900,
    alt: "Keene and three teammates smiling, one holding the 1st runner-up trophy",
    caption: "1st runner-up at FUSION, a marketing case competition.",
    where: "FUSION 2026 · De La Salle University",
    size: "half",
  },
  {
    src: "/competitions/nestle-acts-team.webp",
    w: 1200,
    h: 900,
    alt: "Keene and three teammates on stage behind large ACTS letters",
    caption: "Top 25 in Nestlé Philippines' ACTS case competition.",
    where: "Nestlé ACTS 2025",
    size: "half",
  },
] as const;

export default function OnStage() {
  return (
    <DriftRow className="stage-grid" label="competition photos">
      {photos.map((p) => (
        <li key={p.src} className="stage-item" data-size={p.size}>
          <figure>
            <ShotParallax className="stage-shot">
              <Image
                src={`${basePath}${p.src}`}
                alt={p.alt}
                width={p.w}
                height={p.h}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="h-full w-full object-cover"
              />
            </ShotParallax>
            <figcaption className="stage-caption">
              <span className="status-line block">{p.where}</span>
              <span className="mt-1 block">{p.caption}</span>
            </figcaption>
          </figure>
        </li>
      ))}
    </DriftRow>
  );
}

import Image from "next/image";

const scenes = {
  home: { entrance: "load", plates: ["sun", "mountains", "portrait"] },
  family: { entrance: "load", plates: ["family", "birds"] },
  trail: { entrance: "load", plates: ["slate", "sand", "mist", "trail-ridge"] },
  cactus: { entrance: "scroll", plates: ["blue-block", "pear"] },
  contact: { entrance: "scroll", plates: ["red-block", "yucca"] },
} as const;

type Props = {
  scene: keyof typeof scenes;
  className: string;
  alt?: string;
};

export default function PrintCollage({ scene, className, alt }: Props) {
  const { entrance, plates } = scenes[scene];

  return (
    <div
      className={`print-collage ${className}`}
      data-scene={scene}
      data-entrance={entrance}
      role={alt ? "img" : undefined}
      aria-label={alt}
      aria-hidden={!alt}
    >
      {plates.map((plate) => (
        <Image
          key={plate}
          src={`/portfolio/motion/${plate}.webp`}
          alt=""
          fill
          unoptimized
          loading={scene === "cactus" ? "lazy" : "eager"}
          data-plate={plate}
        />
      ))}
    </div>
  );
}

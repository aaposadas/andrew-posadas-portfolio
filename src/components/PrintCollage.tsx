import Image from "next/image";

const plates = {
  home: ["sun", "mountains", "portrait"],
  family: ["family", "birds"],
  trail: ["slate", "sand", "mist", "trail-ridge"],
  cactus: ["blue-block", "pear"],
  contact: ["red-block", "yucca"],
};

type Props = {
  scene: keyof typeof plates;
  className: string;
  alt?: string;
};

export default function PrintCollage({ scene, className, alt }: Props) {
  return (
    <div
      className={`print-collage ${className}`}
      data-scene={scene}
      role={alt ? "img" : undefined}
      aria-label={alt}
      aria-hidden={!alt}
    >
      {plates[scene].map((plate) => (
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

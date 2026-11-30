import Image from "next/image";

type EditorialImageProps = {
  src: string;
  alt: string;
  aspect?: "portrait" | "landscape" | "square" | "wide";
  priority?: boolean;
  className?: string;
};

const aspectClasses = {
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
  square: "aspect-square",
  wide: "aspect-[16/9]",
};

export default function EditorialImage({
  src,
  alt,
  aspect = "landscape",
  priority = false,
  className = "",
}: EditorialImageProps) {
  return (
    <div
      className={`group relative overflow-hidden bg-sand/30 ${aspectClasses[aspect]} ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
    </div>
  );
}

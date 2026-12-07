import Image, { type ImageProps } from "next/image";

type SaWhenVisibleImageProps = ImageProps & {
  alt: string;
};

/** Fills the parent frame and starts the image request with the page. */
export function SaWhenVisibleImage({
  alt,
  priority,
  ...props
}: SaWhenVisibleImageProps) {
  return (
    <div className="absolute inset-0">
      <Image
        {...props}
        alt={alt}
        {...(priority ? { priority: true as const } : { loading: "eager" as const })}
      />
    </div>
  );
}

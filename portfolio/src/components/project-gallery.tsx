import Image from "next/image";
import { useState } from "react";
import { FiArrowLeft, FiArrowRight, FiMaximize2 } from "react-icons/fi";
import type { Project } from "@/data/projects";

export function Still({ image }: { image: [string, string] }) {
  return (
    <Image
      unoptimized
      fill
      src={"/projects/" + image[0] + ".webp"}
      alt={image[1]}
    />
  );
}
export function ProjectGallery({
  images,
}: {
  images: NonNullable<Project["images"]>;
}) {
  const [index, setIndex] = useState(0);
  const image = images[index];
  return (
    <figure className="gallery">
      <a
        key={image[0]}
        href={"/projects/" + image[0] + ".webp"}
        target="_blank"
        rel="noreferrer"
        aria-label="Open full-size image in a new tab"
      >
        <Still image={image} />
        <FiMaximize2 />
      </a>
      <figcaption aria-live="polite">{image[1]}</figcaption>
      {images.length > 1 && (
        <div className="pager">
          <button
            aria-label="Previous image"
            onClick={() =>
              setIndex((index + images.length - 1) % images.length)
            }
          >
            <FiArrowLeft />
          </button>
          {index + 1} / {images.length}
          <button
            aria-label="Next image"
            onClick={() => setIndex((index + 1) % images.length)}
          >
            <FiArrowRight />
          </button>
        </div>
      )}
    </figure>
  );
}

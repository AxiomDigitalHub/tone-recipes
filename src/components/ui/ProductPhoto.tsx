import Image from "next/image";
import type { ProductPhoto as Photo } from "@/lib/gear/product-photos";

/** The product photo on a gear card. The product name is beside it, so alt is empty. */
export function ProductPhoto({ photo }: { photo: Photo }) {
  return (
    <span className="product-photo">
      <Image src={photo.src} alt="" width={96} height={96} />
    </span>
  );
}

/** Photographer and license, which the photo licenses require us to show. */
export function PhotoCredit({ photo }: { photo: Photo }) {
  return (
    <>
      {" "}
      <span className="product-photo-credit">
        Photo:{" "}
        <a href={photo.sourceUrl} target="_blank" rel="noopener noreferrer">
          {photo.by}
        </a>
        ,{" "}
        <a href={photo.licenseUrl} target="_blank" rel="noopener noreferrer">
          {photo.license}
        </a>
        , edited.
      </span>
    </>
  );
}

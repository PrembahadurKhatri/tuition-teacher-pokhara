import { getImageProps } from "next/image";

/**
 * Himalayan ridge divider (Annapurna range with Machhapuchhre in the middle).
 * Sits on top of a section and rises into the section above it. Phones get a
 * tighter crop so the peaks are not tiny.
 */
export function Ridge() {
  const common = { alt: "", sizes: "100vw" };
  const {
    props: { srcSet: desktop },
  } = getImageProps({ ...common, src: "/photos/himal.webp", width: 2000, height: 160 });
  const {
    props: { srcSet: mobile, ...rest },
  } = getImageProps({ ...common, src: "/photos/himalmobile.webp", width: 1000, height: 98 });

  return (
    <div className="hl-ridge" aria-hidden>
      <picture>
        <source media="(min-width: 768px)" srcSet={desktop} />
        <source srcSet={mobile} />
        <img {...rest} alt="" className="hl-ridge__img" />
      </picture>
    </div>
  );
}

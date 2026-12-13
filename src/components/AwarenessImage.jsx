export default function AwarenessImage({ image, index = 0 }) {
  return <figure className={`community-image community-image-${index + 1}`} data-reveal>
    <img src={image.src} alt={image.alt} />
    <figcaption>{image.description}</figcaption>
  </figure>;
}

import Image from 'next/image'

/**
 * Reviewer photo inside a `relative` round container. With no photo it shows the
 * reviewer's initial: never someone else's face.
 */
export function ReviewAvatar({ name, src }: { name: string; src?: string }) {
  if (!src) {
    return (
      <span
        className="absolute inset-0 flex items-center justify-center bg-[#513394] text-white font-bold text-base"
        aria-hidden
      >
        {name.trim().charAt(0).toUpperCase()}
      </span>
    )
  }
  if (src.endsWith('.svg')) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={name} className="h-full w-full object-cover" />
  }
  return <Image src={src} alt={name} fill sizes="44px" className="object-cover" />
}

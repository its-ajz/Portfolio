export function getEmbedUrl(link?: string): string | null {
  const drive = link?.match(/drive\.google\.com\/file\/d\/([^/?]+)/)
  return drive ? `https://drive.google.com/file/d/${drive[1]}/preview` : null
}

export const isVideo = (src: string) => /\.(mp4|webm)$/i.test(src)

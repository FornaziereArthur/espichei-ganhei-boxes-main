import imagePng from "../assets/image.png";

export const mascotUrl = imagePng;

export function Mascot({ className = "", alt = "Mascote Espichei, Ganhei" }: { className?: string; alt?: string }) {
  return <img src={mascotUrl} alt={alt} className={className} loading="lazy" />;
}

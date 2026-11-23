import Image from "next/image";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/brand/gbingo-mark-reversed.svg"
      alt=""
      aria-hidden
      width={180}
      height={100}
      unoptimized
      className={className}
    />
  );
}

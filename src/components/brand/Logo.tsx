import Image from "next/image";
import Link from "next/link";

export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return <Image src="/icon.svg" alt="" width={480} height={480} unoptimized className={className} />;
}

export function Logo({ withTagline = false, className = "" }: { withTagline?: boolean; className?: string }) {
  return (
    <Link href="/" aria-label="IYANEXT home" className={`inline-flex items-center ${className}`}>
      <Image src={withTagline ? "/brand/iyanext-full.png" : "/brand/iyanext.svg"}
        alt="IYANEXT" width={1370} height={withTagline ? 490 : 430} unoptimized
        priority={!withTagline} className={withTagline ? "w-48" : "w-36 sm:w-40"} />
    </Link>
  );
}

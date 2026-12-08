import Image from "next/image";
import Link from "next/link";
import logoMark from "@/assets/hero/logo.svg";

type BrandProps = {
  className: string;
  onClick?: () => void;
  loading?: "eager" | "lazy";
};

export default function Brand({ className, onClick, loading = "lazy" }: BrandProps) {
  return (
    <Link href="/" className={className} onClick={onClick}>
      <Image
        src={logoMark}
        alt=""
        aria-hidden="true"
        width={50}
        height={56}
        className="brand-mark"
        loading={loading}
      />
      <span className="brand-copy">
        <span className="brand-name">Prarambh</span>
        <span className="brand-description">Child Rehabilitation Centre</span>
      </span>
    </Link>
  );
}

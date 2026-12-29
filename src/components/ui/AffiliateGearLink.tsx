import { getAffiliateLinks } from "@/lib/affiliate";

interface AffiliateGearLinkProps {
  name: string;
  manufacturer?: string;
  className?: string;
}

export default function AffiliateGearLink({
  name,
  manufacturer,
  className = "",
}: AffiliateGearLinkProps) {
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <span>{name}</span>
      <a
        href={getAffiliateLinks(name, manufacturer).amazon}
        target="_blank"
        rel="nofollow sponsored noopener"
        className="fk-gearlink-buy"
        aria-label={`Buy ${name} on Amazon`}
      >
        Buy
      </a>
    </span>
  );
}

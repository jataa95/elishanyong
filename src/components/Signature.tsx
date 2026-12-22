import { signature } from "@/content/signature";

export function Signature({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox={signature.viewBox} fill="currentColor" aria-hidden="true">
      <path d={signature.d} fillRule="evenodd" />
    </svg>
  );
}

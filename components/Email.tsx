import { ProtectedEmail } from "@/components/ProtectedEmail";

/** Adresse e-mail de contact, révélée au clic (voir ProtectedEmail). */
export function Email({ className }: { className?: string }) {
  return <ProtectedEmail className={className} />;
}

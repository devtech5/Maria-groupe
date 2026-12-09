import { ProtectedEmail } from "@/components/ProtectedEmail";
import { CONTACT } from "@/lib/content";

/** Adresse de contact du groupe, encodée côté serveur (voir ProtectedEmail). */
export function Email({ className }: { className?: string }) {
  const address = `${CONTACT.emailUser}@${CONTACT.emailDomain}`;
  const code = Buffer.from([...address].reverse().join("")).toString("base64");
  const fallback = `${CONTACT.emailUser} [at] ${CONTACT.emailDomain.replace(/\./g, " [point] ")}`;
  return <ProtectedEmail code={code} fallback={fallback} className={className} />;
}

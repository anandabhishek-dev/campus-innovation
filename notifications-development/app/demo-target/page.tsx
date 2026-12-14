import Link from "next/link";
import DemoShell from "../components/demo-shell";
import { currentExamples, futureExamples } from "../../features/notifications/fixtures";
export default async function Target({searchParams}: { searchParams: Promise<{item?: string}> }) {
  const {item} = await searchParams;
  const n = [...currentExamples, ...futureExamples].find(v => v.id === item);
  return <DemoShell><h1>{n ? n.actionLabel : "Unknown mock notification"}</h1><p>{n ? "Production target (reference only): " + n.actionPath : "This demo target does not exist."}</p><p>Sandbox only: the related production module is not connected.</p><Link href="/notifications">← Back to notifications</Link></DemoShell>;
}

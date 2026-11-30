import { Prefetched } from "@/trpc/prefetched";
import { caller, loadQuery } from "@/trpc/server";

export const metadata = { title: "Kids" };

export default function KidsLayout({ children }: { children: React.ReactNode }) {
  return <Prefetched load={() => loadQuery("kids.list", undefined, () => caller.kids.list())}>{children}</Prefetched>;
}

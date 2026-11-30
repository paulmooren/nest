import { ShoppingListsView } from "@/components/shopping/lists-view";
import { isModuleEnabled } from "@/lib/modules";
import { loadShoppingList } from "@/trpc/prefetch-shopping";
import { HydrateClient, loadHousehold } from "@/trpc/server";

export default async function ShoppingPage({ searchParams }: { searchParams: Promise<{ list?: string }> }) {
  const { list } = await searchParams;
  const household = await loadHousehold();
  // A Household with Shopping switched off is sent to Today by the page, so there is nothing to load.
  if (isModuleEnabled(household?.disabledModules ?? [], "shopping")) await loadShoppingList("page");

  return (
    <HydrateClient>
      <ShoppingListsView initialListId={list} />
    </HydrateClient>
  );
}

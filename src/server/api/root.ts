import { createTRPCRouter } from "@/server/api/trpc";
import { accountRouter } from "@/server/api/routers/account";
import { categoryRouter } from "@/server/api/routers/category";
import { transactionRouter } from "@/server/api/routers/transaction";
import { budgetRouter } from "@/server/api/routers/budget";
import { dashboardRouter } from "@/server/api/routers/dashboard";
import { userRouter } from "@/server/api/routers/user";
import { recurringRouter } from "@/server/api/routers/recurring";
import { householdRouter } from "@/server/api/routers/household";
import { taskRouter } from "@/server/api/routers/task";
import { shoppingRouter } from "@/server/api/routers/shopping";
import { wishlistRouter } from "@/server/api/routers/wishlist";
import { vaultRouter } from "@/server/api/routers/vault";
import { notesRouter } from "@/server/api/routers/notes";
import { moviesRouter } from "@/server/api/routers/movies";
import { recipesRouter } from "@/server/api/routers/recipes";
import { reminderRouter } from "@/server/api/routers/reminder";
import { notificationRouter } from "@/server/api/routers/notification";
import { inboxRouter } from "@/server/api/routers/inbox";
import { demoRouter } from "@/server/api/routers/demo";
import { budgetGroupRouter } from "@/server/api/routers/budget-group";
import { kidsRouter } from "@/server/api/routers/kids";

export const appRouter = createTRPCRouter({
  account: accountRouter,
  category: categoryRouter,
  transaction: transactionRouter,
  budget: budgetRouter,
  dashboard: dashboardRouter,
  user: userRouter,
  recurring: recurringRouter,
  household: householdRouter,
  task: taskRouter,
  shopping: shoppingRouter,
  wishlist: wishlistRouter,
  vault: vaultRouter,
  notes: notesRouter,
  recipes: recipesRouter,
  movies: moviesRouter,
  reminder: reminderRouter,
  notification: notificationRouter,
  inbox: inboxRouter,
  demo: demoRouter,
  budgetGroup: budgetGroupRouter,
  kids: kidsRouter,
});

export type AppRouter = typeof appRouter;

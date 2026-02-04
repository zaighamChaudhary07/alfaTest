import {
  PaymentCard,
  CardActions,
  AnalyticsCards,
  DailyLimit,
  SavingPlans,
  Cashflow,
  RecentTransactions,
  CurrencyConverter,
  RecentActivity,
} from "./components";
import { StatisticSection } from "./components/StatisticSectionClient";

export default function DashboardPage() {
  return (
    <div className="space-y-6 p-4 sm:p-6 bg-white min-h-full w-full max-w-full overflow-x-hidden">

      {/* Responsive layout: stacked on mobile, flexible widths on desktop */}
      <div className="flex flex-col gap-6 xl:flex-row xl:flex-nowrap">
        {/* Left column - Card, Actions, Daily Limit, Saving Plans */}
        <div className="flex flex-col gap-4 w-full xl:w-[283px] xl:min-w-[283px] xl:max-w-[283px] xl:shrink-0">
          <div className="space-y-4">
            <PaymentCard />
            <CardActions />
          </div>
          <DailyLimit />
          <SavingPlans />
        </div>

        {/* Middle column - Analytics, Cashflow, Recent Transactions */}
        <div className="flex flex-col gap-4 w-full xl:flex-1 xl:min-w-0">
          <AnalyticsCards />
          <Cashflow />
          <RecentTransactions />
        </div>

        {/* Right column - Statistic, Currency Converter, Recent Activity */}
        <div className="flex flex-col gap-4 w-full xl:w-[283px] xl:min-w-[283px] xl:max-w-[283px] xl:shrink-0">
          <StatisticSection />
          <CurrencyConverter />
          <RecentActivity />
        </div>
      </div>
    </div>
  );
}

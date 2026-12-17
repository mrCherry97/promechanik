import { CalendarX } from "lucide-react";
import { HOLIDAY_CLOSURE, isHolidayBannerVisible } from "@/lib/holidayClosure";

const HolidayBanner = ({ now }: { now?: Date }) => {
  if (!isHolidayBannerVisible(now)) return null;

  return (
    <div
      role="status"
      aria-label="Informacja o przerwie świątecznej"
      className="bg-primary text-primary-foreground"
    >
      <div className="container mx-auto px-6 py-2 flex flex-col items-center gap-y-0.5 text-center text-sm">
        <p className="flex flex-col sm:flex-row items-center gap-x-3 gap-y-1">
          <span className="flex items-center gap-2 font-display font-semibold tracking-widest">
            <CalendarX className="h-4 w-4 shrink-0" aria-hidden="true" />
            PRZERWA ŚWIĄTECZNA
          </span>
          <span className="hidden sm:inline opacity-60" aria-hidden="true">
            •
          </span>
          <span>
            Warsztat nieczynny{" "}
            <strong className="font-semibold whitespace-nowrap">
              {HOLIDAY_CLOSURE.from} – {HOLIDAY_CLOSURE.to}
            </strong>
            .
          </span>
        </p>
        <p>Zapraszamy od {HOLIDAY_CLOSURE.reopen}!</p>
        <p className="font-medium">
          Wesołych Świąt i szczęśliwego Nowego Roku!
        </p>
      </div>
    </div>
  );
};

export default HolidayBanner;

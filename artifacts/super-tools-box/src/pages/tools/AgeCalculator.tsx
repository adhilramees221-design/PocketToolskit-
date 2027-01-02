import { useState, useMemo } from "react";
import { ToolLayout } from "@/components/ToolLayout";
import { Input } from "@/components/ui/input";
import { Cake } from "lucide-react";
import { Label } from "@/components/ui/label";
import { count } from "@/lib/format";
import { differenceInYears, differenceInMonths, differenceInCalendarDays, format, addMonths } from "date-fns";

/** The birthday that falls `years` after the birth year. 29 February becomes 1 March in other years. */
const birthdayAfter = (birth: Date, years: number) =>
  new Date(birth.getFullYear() + years, birth.getMonth(), birth.getDate());

/** Whole months, then the days left over. */
function monthsAndDays(from: Date, to: Date) {
  const months = differenceInMonths(to, from);
  return { months, days: differenceInCalendarDays(to, addMonths(from, months)) };
}

export default function AgeCalculator() {
  const [dob, setDob] = useState<string>("");
  const [compareDate, setCompareDate] = useState<string>(format(new Date(), "yyyy-MM-dd"));

  const age = useMemo(() => {
    if (!dob) return null;
    
    const birthDate = new Date(`${dob}T00:00:00`);
    const targetDate = new Date(`${compareDate}T00:00:00`);
    
    if (isNaN(birthDate.getTime()) || isNaN(targetDate.getTime()) || birthDate > targetDate) {
      return null;
    }

    const years = differenceInYears(targetDate, birthDate);
    const { months, days } = monthsAndDays(birthdayAfter(birthDate, years), targetDate);

    const isBirthday = years > 0 && birthdayAfter(birthDate, years).getTime() === targetDate.getTime();
    const nextDate = birthdayAfter(birthDate, years + 1);
    const nextBirthday = {
      isToday: isBirthday,
      date: format(isBirthday ? targetDate : nextDate, "EEEE, d MMMM yyyy"),
      turning: isBirthday ? years : years + 1,
      ...monthsAndDays(targetDate, nextDate),
    };
    
    // Additional fun stats
    const totalMonths = differenceInMonths(targetDate, birthDate);
    const totalDays = differenceInCalendarDays(targetDate, birthDate);
    
    return { years, months, days, totalMonths, totalDays, nextBirthday };
  }, [dob, compareDate]);

  return (
    <ToolLayout toolId="age-calc" 
      instructions={
        <ul className="list-disc pl-5">
          <li>Select your Date of Birth.</li>
          <li>The calculator defaults to today's date, but you can change it to find out your age on a specific date in the future or past.</li>
          <li>View your exact age down to the days, the time left until the next birthday, plus total months and days.</li>
        </ul>
      }
    >
      <div className="max-w-3xl mx-auto">
        <div className="grid sm:grid-cols-2 gap-8 mb-10">
          <div className="space-y-3">
            <Label htmlFor="dob" className="text-base">Date of Birth</Label>
            <Input 
              id="dob"
              type="date" 
              value={dob}
              max={compareDate}
              onChange={(e) => setDob(e.target.value)}
              className="h-14 text-lg bg-muted/50"
            />
          </div>
          
          <div className="space-y-3">
            <Label htmlFor="compare" className="text-base">Age at the Date of</Label>
            <Input 
              id="compare"
              type="date" 
              value={compareDate}
              onChange={(e) => setCompareDate(e.target.value)}
              className="h-14 text-lg bg-muted/50"
            />
          </div>
        </div>

        {age ? (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
            <div className="bg-primary text-primary-foreground rounded-2xl p-4 sm:p-8 shadow-lg text-center flex flex-col items-center justify-center min-h-[200px]">
              <h3 className="text-lg font-medium opacity-90 mb-4">Exact Age</h3>
              <div className="flex justify-center items-end gap-2 md:gap-4 text-center">
                <div className="flex flex-col items-center">
                  <span className="text-4xl sm:text-5xl md:text-7xl font-bold">{age.years}</span>
                  <span className="text-xs sm:text-sm uppercase sm:tracking-widest mt-2 opacity-80">{age.years === 1 ? "Year" : "Years"}</span>
                </div>
                <span className="text-3xl md:text-5xl font-light opacity-50 pb-6">-</span>
                <div className="flex flex-col items-center">
                  <span className="text-4xl sm:text-5xl md:text-7xl font-bold">{age.months}</span>
                  <span className="text-xs sm:text-sm uppercase sm:tracking-widest mt-2 opacity-80">{age.months === 1 ? "Month" : "Months"}</span>
                </div>
                <span className="text-3xl md:text-5xl font-light opacity-50 pb-6">-</span>
                <div className="flex flex-col items-center">
                  <span className="text-4xl sm:text-5xl md:text-7xl font-bold">{age.days}</span>
                  <span className="text-xs sm:text-sm uppercase sm:tracking-widest mt-2 opacity-80">{age.days === 1 ? "Day" : "Days"}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 border rounded-xl p-5 bg-card shadow-sm">
              <span className="p-3 rounded-xl bg-primary/10 text-primary shrink-0">
                <Cake className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <div className="text-sm text-muted-foreground font-medium">Next Birthday</div>
                <div className="text-xl font-bold">
                  {age.nextBirthday.isToday
                    ? "It's the birthday! 🎉"
                    : [
                        age.nextBirthday.months > 0 && count(age.nextBirthday.months, "month"),
                        age.nextBirthday.days > 0 && count(age.nextBirthday.days, "day"),
                      ].filter(Boolean).join(" and ") + " left"}
                </div>
                <div className="text-sm text-muted-foreground">
                  {age.nextBirthday.date} · turning {age.nextBirthday.turning}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="border rounded-xl p-6 bg-card text-center shadow-sm">
                <div className="text-sm text-muted-foreground font-medium mb-1">Total Months</div>
                <div className="text-3xl font-bold text-foreground">{age.totalMonths.toLocaleString()}</div>
              </div>
              <div className="border rounded-xl p-6 bg-card text-center shadow-sm">
                <div className="text-sm text-muted-foreground font-medium mb-1">Total Days</div>
                <div className="text-3xl font-bold text-foreground">{age.totalDays.toLocaleString()}</div>
              </div>
            </div>
          </div>
        ) : (
          <div className="border-2 border-dashed rounded-2xl p-12 text-center text-muted-foreground bg-muted/20">
            Please select your Date of Birth to calculate your age.
          </div>
        )}
      </div>
    </ToolLayout>
  );
}

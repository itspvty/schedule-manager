import { format, parseISO } from "date-fns";
import "./calendar.css";

export type Results = { total: number; best: number; counts: Record<string, number> };
type Props = {
  calendar: string[][];
  results: Results;
  slots: string[];
  toggle: (slot: string) => void;
  saving: boolean;
};

function summary({ total, best }: Results) {
  if (total === 0) return "No responses yet.";
  if (best === 0) return "Nobody selected an hour.";
  if (best === 1 && total > 1) return "No two people share an hour yet.";
  return `Best turnout: ${best} of ${total}.`;
}

export default function AvailabilityCalendar({ calendar, results, slots, toggle, saving }: Props) {
  return (
    <>
      <h3>Group results</h3>
      <p>{summary(results)}</p>
      {results.best > 0 && <p>Green = everyone is free, yellow = some people are free, bold = best option!</p>}
      <div className="days">
        {calendar.map(day => (
          <fieldset key={day[0]} disabled={saving}>
            <legend>{format(parseISO(day[0]), "EEE, MMM d")}</legend>
            {day.map(slot => {
              const count = results.counts[slot];
              let style = "";
              if (count > 0) {
                style = count === results.total ? "full" : "partial";
                if (count === results.best) style += " best";
              }
              return (
                <label key={slot} className={style}>
                  <input type="checkbox" checked={slots.includes(slot)} onChange={() => toggle(slot)} />
                  {format(parseISO(slot), "h a")}
                  {results.total > 0 && ` (${count}/${results.total})`}
                </label>
              );
            })}
          </fieldset>
        ))}
      </div>
    </>
  );
}

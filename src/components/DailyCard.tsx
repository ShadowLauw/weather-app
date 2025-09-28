interface DailyCardProps {
  day: string;
  iconPath: string | undefined;
  high: string;
  low: string;
  isLoading: boolean;
}

export default function DailyCard({
  day,
  iconPath,
  high,
  low,
  isLoading,
}: DailyCardProps) {
  return (
    <div
      className={`${
        isLoading ? "animate-pulse" : ""
      } bg-neutral-800 p-2 rounded-xl flex flex-col gap-3 items-center`}
    >
      {!isLoading && (
        <>
          <h3 className="font-main text-white font-medium text-sm">{day}</h3>
          <img src={iconPath} className="size-12" />
          <div className="flex justify-between w-full">
            <p className="text-sm font-main text-white">{high}</p>
            <p className="text-sm font-main text-neutral-200">{low}</p>
          </div>
        </>
      )}
    </div>
  );
}

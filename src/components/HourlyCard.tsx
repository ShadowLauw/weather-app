interface HourlyCardProps {
  iconPath: string | undefined;
  hour: string;
  temp: string;
  isLoading: boolean;
}

export default function HourlyCard({
  iconPath,
  hour,
  temp,
  isLoading,
}: HourlyCardProps) {
  return (
    <div
      className={`${
        isLoading ? "animate-pulse" : ""
      } bg-neutral-700 rounded-xl flex justify-between items-center py-1 p-2`}
    >
      {!isLoading && (
        <>
          <div className="flex items-center">
            <img src={iconPath} className="size-10" />
            <p className="font-main font-semibold text-sm">{hour}</p>
          </div>
          <p className="font-main text-sm">{temp}</p>
        </>
      )}
    </div>
  );
}

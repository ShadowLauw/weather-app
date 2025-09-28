interface InfoCardProps {
  name: string;
  value: string;
  isLoading: boolean;
}

export default function InfoCard({ name, value, isLoading }: InfoCardProps) {
  return (
    <div
      className={`bg-neutral-800 p-4 rounded-xl ${
        isLoading ? "animate-pulse" : ""
      }`}
    >
      <h3 className="font-main text-neutral-200 font-medium text-sm">{name}</h3>
      <p className="text-2xl font-light font-main mt-4 text-white">
        {!isLoading ? value : "--"}
      </p>
    </div>
  );
}

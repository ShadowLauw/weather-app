import { Label, Radio, RadioGroup } from "@headlessui/react";

type Option<T extends string> = {
  value: T;
  label: string;
};

type SettingsOptionProps<T extends string> = {
  label: string;
  value: T;
  onChange: (val: T) => void;
  options: Option<T>[];
};

export function SettingsOption<T extends string>({
  label,
  value,
  onChange,
  options,
}: SettingsOptionProps<T>) {
  return (
    <>
      <hr className="border-neutral-700 border-1" />
      <RadioGroup value={value} onChange={onChange}>
        <Label className="text-xs font-bold text-neutral-300">{label}</Label>
        <div className="mt-1">
          {options.map((opt) => (
            <Radio
              key={opt.value}
              value={opt.value}
              className={({ checked }) =>
                `flex items-center justify-between p-2 rounded cursor-pointer ${
                  checked ? "bg-neutral-700" : "hover:bg-neutral-600"
                }`
              }
            >
              {({ checked }) => (
                <>
                  <p className="text-sm">{opt.label}</p>
                  {checked && <img src="src/assets/icon-checkmark.svg" />}
                </>
              )}
            </Radio>
          ))}
        </div>
      </RadioGroup>
    </>
  );
}

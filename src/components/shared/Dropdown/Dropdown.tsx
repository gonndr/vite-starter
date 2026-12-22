import { Select } from '@base-ui/react/select';
import { Check, ChevronDown } from 'lucide-react';
import { DropdownOption } from './types';
import styles from './Dropdown.module.scss';

type Props<V extends string> = {
  label: string;
  options: DropdownOption<V>[];
  onChange: (value: V | null) => void;
  value: V | null;
};

const Dropdown = <V extends string>({
  label,
  options,
  onChange,
  value,
}: Props<V>) => (
  <Select.Root<V> items={options} value={value} onValueChange={onChange}>
    <Select.Trigger className={styles.trigger} aria-label={label}>
      <Select.Value placeholder={label} />
      <ChevronDown size={16} aria-hidden />
    </Select.Trigger>
    <Select.Portal>
      <Select.Positioner sideOffset={4} alignItemWithTrigger={false}>
        <Select.Popup className={styles.popup}>
          <Select.List>
            {options.map((option) => (
              <Select.Item
                key={option.value}
                value={option.value}
                className={styles.item}
              >
                <Select.ItemText>{option.label}</Select.ItemText>
                <Select.ItemIndicator
                  render={<Check size={16} aria-hidden />}
                />
              </Select.Item>
            ))}
          </Select.List>
        </Select.Popup>
      </Select.Positioner>
    </Select.Portal>
  </Select.Root>
);

export default Dropdown;

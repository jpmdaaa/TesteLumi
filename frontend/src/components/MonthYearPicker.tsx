import React from 'react';

const monthNames = [
  'JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN',
  'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ',
];

interface MonthYearPickerProps {
  value: string; // format MMM/YYYY
  onChange: (val: string) => void;
  placeholder?: string;
  className?: string;
}

export const MonthYearPicker: React.FC<MonthYearPickerProps> = ({
  value,
  onChange,
  placeholder,
  className = '',
}) => {
  const [mon, year] = value.split('/');
  const selectedMonth = monthNames.indexOf(mon.toUpperCase());
  const selectedYear = year || '';

  const handleMonth = (m: string) => {
    const newMon = monthNames[parseInt(m, 10)];
    onChange(newMon && selectedYear ? `${newMon}/${selectedYear}` : '');
  };

  const handleYear = (y: string) => {
    if (selectedMonth !== -1 && y) {
      onChange(`${monthNames[selectedMonth]}/${y}`);
    } else {
      onChange('');
    }
  };

  // generate a reasonable range of years around today
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 10 }, (_, i) => String(currentYear - 5 + i));

  return (
    <div className={"flex gap-1 " + className}>
      <select
        className="h-10 rounded-xl border border-lumi-border bg-lumi-card/70 px-3 text-sm outline-none transition focus:border-lumi-highlight"
        value={selectedMonth >= 0 ? String(selectedMonth) : ''}
        onChange={(e) => handleMonth(e.target.value)}
      >
        <option value="">{placeholder || 'Mês'}</option>
        {monthNames.map((m, idx) => (
          <option key={m} value={idx}>
            {m}
          </option>
        ))}
      </select>
      <select
        className="h-10 rounded-xl border border-lumi-border bg-lumi-card/70 px-3 text-sm outline-none transition focus:border-lumi-highlight"
        value={selectedYear}
        onChange={(e) => handleYear(e.target.value)}
      >
        <option value="">{placeholder || 'Ano'}</option>
        {years.map((y) => (
          <option key={y} value={y}>
            {y}
          </option>
        ))}
      </select>
    </div>
  );
};

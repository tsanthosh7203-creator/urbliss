'use client';
import { useState, useRef, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import styles from './PropertyFilter.module.css';

// ── Spinner ─────────────────────────────────────────────────────────────────
function TimeSpinner({ value, min, max, onChange, label }: {
  value: string; min: number; max: number;
  onChange: (v: string) => void; label: string;
}) {
  const pad = (n: number) => String(n).padStart(2, '0');
  const inc = () => { let n = parseInt(value, 10); if (isNaN(n)) n = min; onChange(pad(n + 1 > max ? min : n + 1)); };
  const dec = () => { let n = parseInt(value, 10); if (isNaN(n)) n = min; onChange(pad(n - 1 < min ? max : n - 1)); };
  const handleType = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, '');
    if (raw === '') { onChange(''); return; }
    let n = parseInt(raw, 10);
    if (n > max) n = max; if (n < min) n = min;
    onChange(pad(n));
  };
  const handleWheel = (e: React.WheelEvent<HTMLInputElement>) => { e.preventDefault(); e.deltaY < 0 ? inc() : dec(); };
  const handleBlur = () => { const n = parseInt(value, 10); onChange(isNaN(n) ? pad(min === 1 ? 12 : 0) : pad(n)); };

  return (
    <div className={styles.spinner} role="group" aria-label={label}>
      <button type="button" className={styles.spinBtn} onClick={inc}>▲</button>
      <input type="text" inputMode="numeric" className={styles.spinInput}
        value={value} onChange={handleType} onWheel={handleWheel} onBlur={handleBlur}
        maxLength={2} aria-label={label} />
      <button type="button" className={styles.spinBtn} onClick={dec}>▼</button>
    </div>
  );
}

// ── Date+Time Picker ─────────────────────────────────────────────────────────
function DateTimePicker({ label, dateValue, onDateChange, hour, minute, ampm,
  onHour, onMinute, onAmpm }: {
  label: string;
  dateValue: string; onDateChange: (v: string) => void;
  hour: string; minute: string; ampm: 'AM' | 'PM';
  onHour: (v: string) => void; onMinute: (v: string) => void;
  onAmpm: (v: 'AM' | 'PM') => void;
}) {
  const [showTime, setShowTime] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setShowTime(false);
    };
    if (showTime) document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [showTime]);

  const displayTime = `${hour}:${minute} ${ampm}`;

  return (
    <div className={styles.dtGroup}>
      <span className={styles.dtLabel}>{label}</span>

      {/* Date input */}
      <input type="date" value={dateValue} onChange={(e) => onDateChange(e.target.value)}
        className={styles.input} />

      {/* Time trigger */}
      <div className={styles.timeField} ref={ref}>
        <button type="button" className={styles.clockTrigger}
          onClick={() => setShowTime(v => !v)} aria-expanded={showTime}>
          <span className={styles.clockIcon}>🕐</span>
          <span className={styles.timeDisplay}>{displayTime}</span>
          <svg className={`${styles.chevron} ${showTime ? styles.chevronOpen : ''}`}
            xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>

        {showTime && (
          <div className={styles.timePickerDropdown}>
            <div className={styles.timeRow}>
              <TimeSpinner value={hour}   min={1}  max={12} onChange={onHour}   label="Hour" />
              <span className={styles.timeSep}>:</span>
              <TimeSpinner value={minute} min={0}  max={59} onChange={onMinute} label="Minute" />
              <div className={styles.ampmToggle}>
                <button type="button" className={`${styles.ampmBtn} ${ampm === 'AM' ? styles.ampmActive : ''}`} onClick={() => onAmpm('AM')}>AM</button>
                <button type="button" className={`${styles.ampmBtn} ${ampm === 'PM' ? styles.ampmActive : ''}`} onClick={() => onAmpm('PM')}>PM</button>
              </div>
            </div>
            <button type="button" className={styles.timeConfirm} onClick={() => setShowTime(false)}>✓ Done</button>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Main Filter ───────────────────────────────────────────────────────────────
export default function PropertyFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [isOpen, setIsOpen]           = useState(false);
  const [area, setArea]               = useState(searchParams.get('location') || '');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const areaRef = useRef<HTMLDivElement>(null);

  const ALL_CITIES = ['Chennai', 'Bengaluru', 'Kochi', 'Coimbatore', 'Palakkad', 'Pollachi', 'Tirupur', 'Mumbai'];
  const suggestions = area.trim()
    ? ALL_CITIES.filter(city => city.toLowerCase().startsWith(area.toLowerCase().trim()))
    : [];

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (areaRef.current && !areaRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Check-in
  const [checkInDate, setCheckInDate]   = useState(searchParams.get('checkInDate') || '');
  const [checkInHour, setCheckInHour]   = useState('12');
  const [checkInMin,  setCheckInMin]    = useState('00');
  const [checkInAmpm, setCheckInAmpm]   = useState<'AM' | 'PM'>('AM');

  // Check-out
  const [checkOutDate, setCheckOutDate] = useState(searchParams.get('checkOutDate') || '');
  const [checkOutHour, setCheckOutHour] = useState('11');
  const [checkOutMin,  setCheckOutMin]  = useState('00');
  const [checkOutAmpm, setCheckOutAmpm] = useState<'AM' | 'PM'>('AM');

  const [minPrice, setMinPrice]         = useState(searchParams.get('minPrice') || '');
  const [maxPrice, setMaxPrice]         = useState(searchParams.get('maxPrice') || '');

  const handleApplyFilter = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());

    if (area) params.set('location', area); else params.delete('location');

    if (checkInDate) {
      params.set('checkInDate', checkInDate);
      params.set('checkInTime', `${checkInHour}:${checkInMin} ${checkInAmpm}`);
    } else {
      params.delete('checkInDate');
      params.delete('checkInTime');
    }

    if (checkOutDate) {
      params.set('checkOutDate', checkOutDate);
      params.set('checkOutTime', `${checkOutHour}:${checkOutMin} ${checkOutAmpm}`);
    } else {
      params.delete('checkOutDate');
      params.delete('checkOutTime');
    }

    if (minPrice) params.set('minPrice', minPrice); else params.delete('minPrice');
    if (maxPrice) params.set('maxPrice', maxPrice); else params.delete('maxPrice');

    router.push(`/?${params.toString()}#rentals`);
    setIsOpen(false);
  };

  return (
    <div className={styles.filterContainer}>
      <button className={styles.toggleBtn} onClick={() => setIsOpen(!isOpen)} aria-label="Toggle filters">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
          fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
        </svg>
        <span>Filter</span>
      </button>

      {isOpen && (
        <form className={styles.filterForm} onSubmit={handleApplyFilter}>
          {/* Area */}
          <div className={styles.inputGroup} ref={areaRef}>
            <input type="text" placeholder="Area / City" value={area}
              onChange={(e) => {
                setArea(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              className={styles.input} />
            {showSuggestions && suggestions.length > 0 && (
              <ul className={styles.autocompleteDropdown}>
                {suggestions.map((city) => (
                  <li
                    key={city}
                    className={styles.autocompleteItem}
                    onMouseDown={() => {
                      setArea(city);
                      setShowSuggestions(false);
                    }}
                  >
                    {city}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Divider */}
          <div className={styles.sectionDivider}>🗓 Stay Dates</div>

          {/* Check-in */}
          <DateTimePicker
            label="Check-in"
            dateValue={checkInDate}  onDateChange={setCheckInDate}
            hour={checkInHour}       onHour={setCheckInHour}
            minute={checkInMin}      onMinute={setCheckInMin}
            ampm={checkInAmpm}       onAmpm={setCheckInAmpm}
          />

          {/* Check-out */}
          <DateTimePicker
            label="Check-out"
            dateValue={checkOutDate} onDateChange={setCheckOutDate}
            hour={checkOutHour}      onHour={setCheckOutHour}
            minute={checkOutMin}     onMinute={setCheckOutMin}
            ampm={checkOutAmpm}      onAmpm={setCheckOutAmpm}
          />

          {/* Price */}
          <div className={styles.sectionDivider}>💰 Price Range</div>
          <div className={styles.inputGroup} style={{ display: 'flex', gap: '0.5rem' }}>
            <input type="number" placeholder="Min (₹)" value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              className={styles.input} min="0" style={{ width: '50%' }} />
            <input type="number" placeholder="Max (₹)" value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className={styles.input} min="0" style={{ width: '50%' }} />
          </div>

          <button type="submit" className="btn btn-primary"
            style={{ padding: '0.6rem 1.2rem', whiteSpace: 'nowrap', width: '100%', borderRadius: '8px' }}>
            Search
          </button>
        </form>
      )}
    </div>
  );
}

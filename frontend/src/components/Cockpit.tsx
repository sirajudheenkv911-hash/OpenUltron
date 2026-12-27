import { useEffect, useState } from 'react';
import { HoloCore } from './HoloCore';

type Battery = { level: number };

/** Clock, eye core and live phone status. Only real readings are shown. */
export function Cockpit({ phase, pilot }: { phase: string; pilot: boolean }) {
  const [now, setNow] = useState(() => new Date());
  const [battery, setBattery] = useState<number | null>(null);
  useEffect(() => {
    const read = () => {
      setNow(new Date());
      const n = navigator as Navigator & { getBattery?: () => Promise<Battery> };
      void n.getBattery?.().then((b) => setBattery(Math.round(b.level * 100)));
    };
    read();
    const t = setInterval(read, 15000);
    return () => clearInterval(t);
  }, []);
  const row = (label: string, value: string, fill: number) => (
    <div className="ck-row">
      <span>{label}</span><b>{value}</b>
      <i style={{ ['--f' as string]: `${fill}%` }} />
    </div>
  );
  return (
    <div className="ck">
      <div className="ck-clock">
        <b>{now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</b>
        <small>{now.toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'long' })}</small>
      </div>
      <div className="ck-eye"><HoloCore phase={phase} /></div>
      <div className="ck-panel">
        <h4>SYSTEM STATUS</h4>
        {battery !== null && row('Battery', `${battery}%`, battery)}
        {row('Network', navigator.onLine ? 'Online' : 'Offline', navigator.onLine ? 100 : 0)}
        {row('Pilot', pilot ? 'On' : 'Off', pilot ? 100 : 0)}
      </div>
    </div>
  );
}

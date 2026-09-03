import { Clock } from 'lucide-react';
import { CONTACT_HOURS } from '@/data/policies';

export default function ContactHours({ className = '' }: { className?: string }) {
  return (
    <div className={className}>
      <p className="font-bold">Contact Hours</p>
      <ul className="mt-1 space-y-1 text-sm" aria-label="Contact hours, Jordan time">
        {CONTACT_HOURS.map((hours) => <li key={hours}>{hours}</li>)}
      </ul>
    </div>
  );
}

export function ContactHoursWithIcon({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-start gap-4 ${className}`}>
      <div className="w-12 h-12 rounded-full bg-[#2d5016] flex items-center justify-center shrink-0">
        <Clock size={22} className="text-[#e8d5a3]" />
      </div>
      <ContactHours />
    </div>
  );
}
import { DRIVER_STATEMENT } from '@/data/policies';

export default function DriverStatement({ className = '' }: { className?: string }) {
  return <p className={className}>{DRIVER_STATEMENT}</p>;
}
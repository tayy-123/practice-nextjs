import { GlobeAltIcon } from '@heroicons/react/24/outline';
// import { lusitana } from '@/app/ui/fonts'; // 🌟 Hamara naya secondary font import kiya
import { lusitana } from '../ui/fonts';

export default function AcmeLogo() {
  return (
    <div
      // 🌟 Yahan string interpolation ke zariye lusitana.className ko add kiya
      className={`${lusitana.className} flex flex-row items-center leading-none text-white`}
    >
      <GlobeAltIcon className="h-12 w-12 rotate-15" />
      <p className="text-[44px]">Acme</p>
    </div>
  );
}
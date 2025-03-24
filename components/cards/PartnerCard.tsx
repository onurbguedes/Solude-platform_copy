import type { Partner } from '@/types/partner';
import Image from 'next/image';

interface PartnerCardProps {
  partner: Partner;
}

export default function PartnerCard({ partner }: PartnerCardProps) {
  return (
    <Image
      src={partner.logo}
      alt={partner.name}
      width={100}
      height={100}
      objectFit="contain"
      className="flex-shrink-0 col-span-1 p-2 m-2 flex justify-center items-center bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300"
    />
  );
}
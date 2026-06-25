import { ReactNode } from 'react';
import Link from 'next/link';

interface Props {
  title: string;
  href: string;
  children: ReactNode; // للأيقونة
}

export default function Button({ title, href, children }: Props) {
  return (
    <Link 
      href={href} 
      className="group flex items-center gap-3 bg-[#b49b7e] text-stone-800 px-5 py-2 rounded-full w-fit transition-all hover:bg-[#a38a6d]"
    >
      {/* نص الرابط - مهم جداً للـ SEO */}
      <span className="font-bold">{title}</span>

      {/* حاوية الأيقونة - تظهر كدائرة سوداء كما في صورتك */}
      <div className="bg-stone-800 text-white  rounded-full flex items-center justify-center ">
        {children}
      </div>
    </Link>
  );
}
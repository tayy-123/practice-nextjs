// 'use client';
// import {
//   UserGroupIcon,
//   HomeIcon,
//   DocumentDuplicateIcon,
// } from '@heroicons/react/24/outline';
// // 🌟 Next.js ka optimized Link component import kiya
// import Link from 'next/link'; 

// // Map of links to display in the side navigation.
// const links = [
//   { name: 'Home', href: '/dashboard', icon: HomeIcon },
//   { name: 'Invoices', href: '/dashboard/invoices', icon: DocumentDuplicateIcon },
//   { name: 'Customers', href: '/dashboard/customers', icon: UserGroupIcon },
// ];

// export default function NavLinks() {
//   return (
//     <>
//       {links.map((link) => {
//         const LinkIcon = link.icon;
//         return (
//           /* 🌟 HTML ke 'a' tag ko 'Link' component se badal diya aur h-[48px] ko h-12 kiya */
//           <Link
//             key={link.name}
//             href={link.href}
//             className="flex h-12 grow items-center justify-center gap-2 rounded-md bg-gray-50 p-3 text-sm font-medium hover:bg-sky-100 hover:text-blue-600 md:flex-none md:justify-start md:p-2 md:px-3"
//           >
//             <LinkIcon className="w-6" />
//             <p className="hidden md:block">{link.name}</p>
//           </Link>
//         );
//       })}
//     </>
//   );
// }

'use client'; // 🌟 Next.js ko bataya ke yeh component browser par chalega

import {
  UserGroupIcon,
  HomeIcon,
  DocumentDuplicateIcon,
} from '@heroicons/react/24/outline';
import Link from 'next/link';
// 🌟 URL dhoondne ke liye hook import kiya
import { usePathname } from 'next/navigation'; 
// 🌟 Shart ke mutabiq classes lagane ke liye clsx import kiya
import clsx from 'clsx'; 

// Map of links to display in the side navigation.
const links = [
  { name: 'Home', href: '/dashboard', icon: HomeIcon },
  { name: 'Invoices', href: '/dashboard/invoices', icon: DocumentDuplicateIcon },
  { name: 'Customers', href: '/dashboard/customers', icon: UserGroupIcon },
];

export default function NavLinks() {
  // 🌟 Is variable ke andar ab user ka current URL path save ho chuka hai
  const pathname = usePathname(); 

  return (
    <>
      {links.map((link) => {
        const LinkIcon = link.icon;
        return (
          <Link
            key={link.name}
            href={link.href}
            /* 🌟 clsx ke zariye shart lagayi ke agar pathname aur link.href barabar hain toh blue styling apply ho */
            className={clsx(
              'flex h-12 grow items-center justify-center gap-2 rounded-md bg-gray-50 p-3 text-sm font-medium hover:bg-sky-100 hover:text-blue-600 md:flex-none md:justify-start md:p-2 md:px-3',
              {
                'bg-sky-100 text-blue-600': pathname === link.href,
              },
            )}
          >
            <LinkIcon className="w-6" />
            <p className="hidden md:block">{link.name}</p>
          </Link>
        );
      })}
    </>
  );
}
import type { SVGProps } from 'react';

export default function MenuIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="16" height="15" viewBox="0 0 16 15" aria-hidden="true" {...props}>
      <path d="M16 12v3H0v-3h16Zm0-6v3H0V6h16Zm0-6v3H0V0h16Z" fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}

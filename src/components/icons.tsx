import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      {...props}
    >
      <path fill="none" d="M0 0h256v256H0z" />
      <path
        fill="currentColor"
        d="M168 40.7a96 96 0 1 0 47.3 127.3 95.8 95.8 0 0 0-143.3-79.3A96.2 96.2 0 0 0 168 40.7ZM88 128a40 40 0 1 1 40 40 40 40 0 0 1-40-40Z"
      />
    </svg>
  );
}

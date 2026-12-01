'use client';

import type { HTMLAttributes } from 'react';
import { attachProjectTilt } from '../motion/project-tilt';

type TiltCardProps = HTMLAttributes<HTMLElement> & {
  as?: 'article' | 'div' | 'li' | 'section';
};

function bindTilt(node: HTMLElement | null) {
  if (node) return attachProjectTilt(node);
}

export function TiltCard({ as: Tag = 'div', className, children, ...props }: TiltCardProps) {
  return (
    <Tag {...props} className={className ? `tilt-card ${className}` : 'tilt-card'} ref={bindTilt}>
      <span className="project-tilt-light" aria-hidden="true" />
      {children}
    </Tag>
  );
}

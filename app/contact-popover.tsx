'use client';

import { DribbblePreview } from './dribbble-preview';
import { attachProjectTilt } from './motion/project-tilt';
import { TextReveal } from './text-reveal';
import { useCallback, useEffect, useId, useRef, useState } from 'react';

export function ContactPopover({
  lang,
  variant = 'hero',
  revealReady = true,
}: {
  lang: 'zh' | 'en';
  variant?: 'hero' | 'footer' | 'resume';
  revealReady?: boolean;
}) {
  const [mode, setMode] = useState<'closed' | 'preview' | 'pinned'>('closed');
  const [popoverSeen, setPopoverSeen] = useState(false);
  const [placement, setPlacement] = useState<'above' | 'below'>('above');
  const action = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const open = mode !== 'closed';
  const zh = lang === 'zh';
  const popoverId = useId();
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
  const bindPanel = useCallback((node: HTMLDivElement | null) => {
    panel.current = node;
    if (!node) return;
    const detach = attachProjectTilt(node);
    return () => {
      detach();
      panel.current = null;
    };
  }, []);
  const placePopover = useCallback(() => {
    if (!trigger.current || !panel.current) return;
    const top = trigger.current.getBoundingClientRect().top;
    setPlacement(top < panel.current.offsetHeight + 20 ? 'below' : 'above');
  }, []);

  const cancelClose = useCallback(() => {
    clearTimeout(closeTimer.current);
    closeTimer.current = undefined;
  }, []);
  const dismiss = useCallback(() => {
    cancelClose();
    setMode('closed');
  }, [cancelClose]);
  const preview = () => {
    cancelClose();
    setPopoverSeen(true);
    setMode((current) => (current === 'closed' ? 'preview' : current));
  };
  useEffect(() => cancelClose, [cancelClose]);

  useEffect(() => {
    if (!open) return;
    const close = (event: PointerEvent) => {
      if (!action.current?.contains(event.target as Node)) dismiss();
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') dismiss();
    };
    placePopover();
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', escape);
    window.addEventListener('scroll', placePopover, { passive: true });
    window.addEventListener('resize', placePopover);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', escape);
      window.removeEventListener('scroll', placePopover);
      window.removeEventListener('resize', placePopover);
    };
  }, [open, dismiss, placePopover]);

  return (
    <div
      className={
        variant === 'footer'
          ? 'footer-contact-root'
          : variant === 'resume'
            ? 'resume-wechat'
            : 'hero-actions'
      }
      data-reveal-scope
    >
      {variant === 'hero' && <DribbblePreview zh={zh} />}
      <div
        className="contact-action"
        ref={action}
        data-open={open}
        data-placement={placement}
        onPointerEnter={(event) => {
          if (event.pointerType === 'mouse') preview();
        }}
        onPointerLeave={(event) => {
          if (event.pointerType !== 'mouse' || mode !== 'preview') return;
          cancelClose();
          // Allow the pointer to cross the gap from the button to the panel.
          closeTimer.current = setTimeout(() => {
            setMode((current) => (current === 'preview' ? 'closed' : current));
          }, 160);
        }}
        onFocusCapture={preview}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) dismiss();
        }}
      >
        <button
          className={`contact-trigger${variant === 'footer' ? ' footer-contact-trigger' : ''}`}
          ref={trigger}
          data-reveal-surface={variant !== 'footer' ? '' : undefined}
          type="button"
          aria-expanded={open}
          aria-controls={popoverId}
          onClick={() => {
            cancelClose();
            setPopoverSeen(true);
            setMode((current) => (current === 'pinned' ? 'closed' : 'pinned'));
          }}
          onPointerMove={(event) => {
            if (variant !== 'footer' || event.pointerType === 'touch') return;
            const rect = event.currentTarget.getBoundingClientRect();
            const x = ((event.clientX - rect.left) / rect.width - 0.5) * 22;
            const y = ((event.clientY - rect.top) / rect.height - 0.5) * 22;
            event.currentTarget.style.setProperty('--contact-x', `${x}px`);
            event.currentTarget.style.setProperty('--contact-y', `${y}px`);
            event.currentTarget.style.setProperty('--contact-label-x', `${x * 0.42}px`);
            event.currentTarget.style.setProperty('--contact-label-y', `${y * 0.42}px`);
          }}
          onPointerLeave={(event) => {
            event.currentTarget.style.setProperty('--contact-x', '0px');
            event.currentTarget.style.setProperty('--contact-y', '0px');
            event.currentTarget.style.setProperty('--contact-label-x', '0px');
            event.currentTarget.style.setProperty('--contact-label-y', '0px');
          }}
        >
          {variant !== 'footer' && (
            <img src={`${basePath}/icons/wechat.svg`} alt="" aria-hidden="true" />
          )}
          <span className="contact-label">
            <TextReveal
              syncMedia={variant === 'hero' || variant === 'footer'}
              active={variant === 'footer' ? revealReady : undefined}
              granularity={variant === 'footer' ? 'line' : 'auto'}
              delay={variant === 'hero' ? 1100 : variant === 'footer' ? 150 : 0}
            >
              {variant === 'footer'
                ? zh
                  ? '联系我'
                  : 'Get in touch'
                : variant === 'resume'
                  ? zh
                    ? '加我微信'
                    : 'Let’s talk'
                  : zh
                    ? '聊一聊'
                    : 'Let’s talk'}
            </TextReveal>
            {variant === 'footer' && (
              <svg
                data-reveal-media
                className="footer-contact-arrow"
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4.5 15.5l11-11M5.5 4.5h10v10"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </span>
        </button>
        <div
          className={`contact-popover${variant === 'footer' ? ' footer-contact-popover' : ''}`}
          ref={bindPanel}
          id={popoverId}
          role="region"
          aria-hidden={!open}
          aria-label={zh ? '微信联系方式' : 'WeChat contact'}
        >
          <img
            className="wechat-qr"
            loading="lazy"
            decoding="async"
            src={`${basePath}/profile/shanyao-wechat-qr.svg`}
            alt={zh ? '山药的微信二维码' : 'Shanyao’s WeChat QR code'}
          />
          <div className="contact-popover-copy">
            <strong>
              <TextReveal active={popoverSeen}>
                {zh ? '微信 · nealgao' : 'WeChat · nealgao'}
              </TextReveal>
            </strong>
            <span>
              <TextReveal delay={100} active={popoverSeen}>
                {zh ? '加我微信，聊聊你的项目。' : 'Add me and tell me about your project.'}
              </TextReveal>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

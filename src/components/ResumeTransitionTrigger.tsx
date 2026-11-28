"use client";

import { useLenis } from "lenis/react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";

const VIDEO_SRC = "/resume-transition.mp4";
const POSTER_SRC = "/resume-transition-poster.jpg";
const RESUME_HREF = "/resume.pdf";

let prefetched = false;

function prefetchTransitionVideo() {
  if (prefetched || typeof document === "undefined") return;
  prefetched = true;
  const link = document.createElement("link");
  link.rel = "prefetch";
  link.as = "video";
  link.href = VIDEO_SRC;
  document.head.appendChild(link);
}

interface ResumeTransitionTriggerProps {
  children: ReactNode;
  className?: string;
}

export function ResumeTransitionTrigger({
  children,
  className,
}: ResumeTransitionTriggerProps) {
  const lenis = useLenis();
  const [open, setOpen] = useState(false);
  const [dissolving, setDissolving] = useState(false);
  const [buffering, setBuffering] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressBarRef = useRef<HTMLSpanElement>(null);
  const redirectingRef = useRef(false);

  const goToResume = useCallback(() => {
    if (redirectingRef.current) return;
    redirectingRef.current = true;
    setDissolving(true);
    window.setTimeout(() => {
      window.location.assign(RESUME_HREF);
    }, 180);
  }, []);

  const closeOverlay = useCallback(() => {
    const video = videoRef.current;
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    lenis?.start();
    redirectingRef.current = false;
    setDissolving(false);
    setBuffering(false);
    setOpen(false);
  }, [lenis]);

  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    const video = videoRef.current;
    if (!dialog || !video) return;

    lenis?.stop();
    if (!dialog.open) {
      dialog.showModal();
    }

    let rafId = 0;
    const tick = () => {
      if (video.duration > 0 && Number.isFinite(video.duration)) {
        const ratio = Math.min(1, video.currentTime / video.duration);
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${ratio})`;
        }
        if (video.duration - video.currentTime <= 0.45 && !redirectingRef.current) {
          setDissolving(true);
        }
      }
      if (!video.paused && !video.ended) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const startPlayback = () => {
      video.currentTime = 0;
      const playPromise = video.play();
      if (playPromise) {
        playPromise
          .then(() => {
            setBuffering(false);
            rafId = window.requestAnimationFrame(tick);
          })
          .catch(() => {
            goToResume();
          });
      }
    };

    const stallTimer = window.setTimeout(() => {
      if (video.readyState < 2) {
        setBuffering(true);
      }
    }, 850);

    startPlayback();

    return () => {
      window.clearTimeout(stallTimer);
      window.cancelAnimationFrame(rafId);
      lenis?.start();
    };
  }, [open, goToResume, lenis]);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    event.preventDefault();
    redirectingRef.current = false;
    setDissolving(false);
    setOpen(true);
  };

  return (
    <>
      <a
        href={RESUME_HREF}
        className={className}
        onClick={handleClick}
        onMouseEnter={prefetchTransitionVideo}
        onFocus={prefetchTransitionVideo}
      >
        {children}
      </a>

      {open && (
        <dialog
          ref={dialogRef}
          className="resume-dialog"
          data-lenis-prevent
          aria-label="Opening resume transition"
          onCancel={(event) => {
            event.preventDefault();
            closeOverlay();
          }}
        >
          <div className="resume-dialog__stage">
            <video
              ref={videoRef}
              className="resume-dialog__video"
              src={VIDEO_SRC}
              poster={POSTER_SRC}
              muted
              playsInline
              preload="auto"
              onWaiting={() => setBuffering(true)}
              onPlaying={() => setBuffering(false)}
              onEnded={goToResume}
              onError={goToResume}
            />

            <div
              className={
                dissolving
                  ? "resume-dialog__veil resume-dialog__veil--active"
                  : "resume-dialog__veil"
              }
              aria-hidden="true"
            />

            <div className="resume-dialog__chrome">
              <div className="resume-dialog__status">
                <span>
                  {buffering
                    ? "Buffering transition — skip anytime"
                    : "Transitioning to resume"}
                </span>
                <span className="resume-dialog__track" aria-hidden="true">
                  <span ref={progressBarRef} className="resume-dialog__fill" />
                </span>
              </div>

              <div className="resume-dialog__actions">
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={goToResume}
                >
                  Skip to resume
                </button>
                <button
                  type="button"
                  className="btn btn--glass"
                  onClick={closeOverlay}
                >
                  Stay on portfolio
                </button>
              </div>
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}

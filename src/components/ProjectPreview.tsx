import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../lib/motion';

interface Props {
    image: string;
    /** A short silent clip. The card stays a plain picture without one. */
    preview?: string;
}

// The picture on a project card. Hovering plays a few seconds of the project
// over it; on a touch screen the card in the middle of the screen plays instead.
// Nothing is downloaded until a clip is wanted.
export default function ProjectPreview({ image, preview }: Props) {
    const boxRef = useRef<HTMLSpanElement | null>(null);
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const [active, setActive] = useState(false);
    const [playing, setPlaying] = useState(false);
    const [enabled] = useState(() => !!preview && !prefersReducedMotion());

    useEffect(() => {
        const box = boxRef.current;
        if (!enabled || !box) return;

        if (window.matchMedia('(hover: hover)').matches) {
            // The link is what takes keyboard focus, so listen there.
            const target = box.closest('a') ?? box;
            let timer = 0;
            // A short wait, so a pointer just passing over sets nothing off.
            const on = () => { timer = window.setTimeout(() => setActive(true), 150); };
            const off = () => { window.clearTimeout(timer); setActive(false); };
            target.addEventListener('mouseenter', on);
            target.addEventListener('mouseleave', off);
            target.addEventListener('focus', on);
            target.addEventListener('blur', off);
            return () => {
                off();
                target.removeEventListener('mouseenter', on);
                target.removeEventListener('mouseleave', off);
                target.removeEventListener('focus', on);
                target.removeEventListener('blur', off);
            };
        }

        if (typeof IntersectionObserver === 'undefined') return;
        // The root is cut down to a line across the middle of the screen, which
        // only one card can cross at a time.
        const observer = new IntersectionObserver(
            ([entry]) => setActive(entry.isIntersecting),
            { rootMargin: '-50% 0px -50% 0px' }
        );
        observer.observe(box);
        return () => observer.disconnect();
    }, [enabled]);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;
        if (active) {
            // React does not reliably set the attribute, and phones refuse to
            // autoplay without it.
            video.muted = true;
            video.play().catch(() => { /* the picture stays up */ });
        } else {
            video.pause();
            setPlaying(false);
        }
    }, [active]);

    return (
        <span className="project-media zoom" ref={boxRef}>
            <img src={image} alt="thumbnail" width="100%" />
            {enabled && (
                <video
                    ref={videoRef}
                    className={playing ? 'on' : undefined}
                    src={preview}
                    preload="none"
                    muted
                    loop
                    playsInline
                    aria-hidden="true"
                    tabIndex={-1}
                    onPlaying={() => setPlaying(true)}
                    // Start from the top next time, once the fade back is over.
                    onTransitionEnd={(e) => { if (!active) e.currentTarget.currentTime = 0; }}
                />
            )}
        </span>
    );
}

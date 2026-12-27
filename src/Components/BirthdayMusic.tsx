import {
    forwardRef,
    useEffect,
    useImperativeHandle,
    useRef,
} from "react";

import { getBirthdayMusic } from "../data/birthdayMusic";

declare global {
    interface Window {
        YT?: {
            Player: new (
                element: HTMLElement | string,
                options: {
                    videoId: string;
                    playerVars?: Record<string, number>;
                    events?: {
                        onReady?: (event: { target: YTPlayer }) => void;
                        onStateChange?: (event: { data: number }) => void;
                    };
                }
            ) => YTPlayer;

            PlayerState: {
                PLAYING: number;
                ENDED: number;
            };
        };

        onYouTubeIframeAPIReady?: () => void;
    }
}

interface YTPlayer {
    playVideo: () => void;
    pauseVideo: () => void;
    setVolume: (volume: number) => void;
    destroy: () => void;
    getPlayerState: () => number;
}

export interface BirthdayMusicHandle {
    play: () => void;
}

interface BirthdayMusicProps {
    name: string;
}

const BirthdayMusic = forwardRef<
    BirthdayMusicHandle,
    BirthdayMusicProps
>(({ name }, ref) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const playerRef = useRef<YTPlayer | null>(null);
    const readyRef = useRef(false);
    const playRequestedRef = useRef(false);

    const videoId = getBirthdayMusic(name);

    useImperativeHandle(ref, () => ({
        play() {
            playRequestedRef.current = true;

            if (readyRef.current && playerRef.current) {
                playerRef.current.setVolume(20);
                playerRef.current.playVideo();
            }
        },
    }));

    useEffect(() => {
        let cancelled = false;

        const initializePlayer = () => {
            if (
                cancelled ||
                !containerRef.current ||
                !window.YT?.Player ||
                playerRef.current
            ) {
                return;
            }

            playerRef.current = new window.YT.Player(
                containerRef.current,
                {
                    videoId,
                    playerVars: {
                        autoplay: 0,
                        controls: 1,
                        playsinline: 1,
                        rel: 0,
                        modestbranding: 1,
                    },
                    events: {
                        onReady: (event) => {
                            readyRef.current = true;
                            event.target.setVolume(20);

                            if (playRequestedRef.current) {
                                event.target.playVideo();
                            }
                        },
                    },
                }
            );
        };

        if (window.YT?.Player) {
            initializePlayer();
        } else {
            const existingScript = document.querySelector(
                'script[src="https://www.youtube.com/iframe_api"]'
            );

            if (!existingScript) {
                const script = document.createElement("script");
                script.src = "https://www.youtube.com/iframe_api";
                document.head.appendChild(script);
            }

            const previousCallback = window.onYouTubeIframeAPIReady;

            window.onYouTubeIframeAPIReady = () => {
                previousCallback?.();
                initializePlayer();
            };

            // Also check in case the API became available while mounting.
            const interval = window.setInterval(() => {
                if (window.YT?.Player) {
                    window.clearInterval(interval);
                    initializePlayer();
                }
            }, 100);

            return () => {
                cancelled = true;
                window.clearInterval(interval);
                playerRef.current?.destroy();
                playerRef.current = null;
                readyRef.current = false;
            };
        }

        return () => {
            cancelled = true;
            playerRef.current?.destroy();
            playerRef.current = null;
            readyRef.current = false;
        };
    }, [videoId]);

    return (
        <div
            style={{
                position: "fixed",
                bottom: 16,
                right: 16,
                width: 180,
                height: 100,
                zIndex: 9999,
                overflow: "hidden",
                borderRadius: 12,
                background: "#111",
                opacity: 0.01,
                transition: "opacity 0.3s ease",
                boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
            }}
        >
            <div
                ref={containerRef}
                style={{
                    width: "100%",
                    height: "100%",
                }}
            />
        </div>
    );
});

BirthdayMusic.displayName = "BirthdayMusic";

export default BirthdayMusic;
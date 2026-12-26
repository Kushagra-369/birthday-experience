import { useEffect, useState } from "react";
import "./BirthdayCountdown.css";
const birthdays: Record<string, { day: number; month: number }> = {
    "urvish khanchi": { day: 13, month: 8 },
    "raghav gupta": { day: 22, month: 3 },
    "prananjay aggarwal": { day: 25, month: 0 },
    "vinay dhiman": { day: 9, month: 8 },
    "cherag gupta": { day: 4, month: 2 },
    ansh: { day: 20, month: 3 },
    "vinay singh": { day: 22, month: 9 },
    "sawan gund": { day: 12, month: 7 },
    arun: { day: 11, month: 9 },
    shruti: { day: 11, month: 6 },
    dhriti: { day: 15, month: 0 },
};

interface Props {
    name: string;
}

export default function BirthdayCountdown({ name }: Props) {
    const [now, setNow] = useState(Date.now());

    useEffect(() => {
        const interval = window.setInterval(() => {
            setNow(Date.now());
        }, 1000);

        return () => window.clearInterval(interval);
    }, []);

    const normalizedName = name
        .trim()
        .toLowerCase()
        .replace(/\s+/g, " ");

    const person = birthdays[normalizedName];

    if (!person) return null;

    const current = new Date(now);

    const isBirthday =
        current.getDate() === person.day &&
        current.getMonth() === person.month;

    let target = new Date(
        current.getFullYear(),
        person.month,
        person.day,
        0, 0, 0
    );

    if (target.getTime() <= now && !isBirthday) {
        target = new Date(
            current.getFullYear() + 1,
            person.month,
            person.day,
            0, 0, 0
        );
    }

    const difference = isBirthday
        ? 0
        : Math.max(0, target.getTime() - now);

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );
    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );
    const seconds = Math.floor((difference / 1000) % 60);

    const format = (value: number) =>
        String(value).padStart(2, "0");

    return (
        <div className="birthday-countdown">
            <div className="countdown-heading">
                <span className="countdown-dot" />
                {isBirthday ? "TODAY IS YOUR DAY" : "COUNTING DOWN TO YOUR DAY"}
            </div>

            {isBirthday ? (
                <div className="birthday-today">
                    Happy Birthday! ♡
                </div>
            ) : (
                <div className="countdown-timer">
                    <div className="countdown-unit">
                        <strong>{format(days)}</strong>
                        <span>Days</span>
                    </div>

                    <div className="countdown-separator">:</div>

                    <div className="countdown-unit">
                        <strong>{format(hours)}</strong>
                        <span>Hours</span>
                    </div>

                    <div className="countdown-separator">:</div>

                    <div className="countdown-unit">
                        <strong>{format(minutes)}</strong>
                        <span>Min</span>
                    </div>

                    <div className="countdown-separator">:</div>

                    <div className="countdown-unit">
                        <strong>{format(seconds)}</strong>
                        <span>Sec</span>
                    </div>
                </div>
            )}
        </div>
    );
}
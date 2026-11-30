"use client";

import { MotionConfig } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { wedding } from "@/config/wedding";
import { IntroEnvelope } from "./intro-envelope";
import { Hero } from "./hero";
import { Verse } from "./verse";
import { Countdown } from "./countdown";
import { SaveTheDate } from "./save-the-date";
import { Welcome } from "./welcome";
import { Families } from "./families";
import { Venue } from "./venue";
import { Footer } from "./footer";
import { MusicPlayer } from "./music-player";
import { FallingLeaves } from "./falling-leaves";

export function Invitation() {
  const [opened, setOpened] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    a.volume = 0.5;
    const on = () => setPlaying(true);
    const off = () => setPlaying(false);
    a.addEventListener("play", on);
    a.addEventListener("pause", off);
    return () => {
      a.removeEventListener("play", on);
      a.removeEventListener("pause", off);
    };
  }, []);

  const play = useCallback(() => {
    audioRef.current?.play().catch(() => setPlaying(false));
  }, []);

  const handleOpen = () => {
    setOpened(true);
    // This tap is the user gesture that lets mobile browsers start audio.
    if (wedding.music.enabled) play();
  };

  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) play();
    else a.pause();
  };

  return (
    <MotionConfig reducedMotion="user">
      {wedding.music.enabled && (
        <audio ref={audioRef} src={wedding.music.src} loop preload="none" />
      )}
      <IntroEnvelope open={opened} onOpen={handleOpen} />
      <main className="mx-auto min-h-screen max-w-[540px] overflow-x-hidden sm:my-8 sm:rounded-[2rem] sm:border sm:border-gold/30 sm:shadow-[0_10px_40px_-15px_rgba(58,49,40,0.25)]">
        {opened && (
          <>
            <Hero />
            <Verse />
            <Countdown />
            <SaveTheDate />
            <Welcome />
            <Families />
            <Venue />
            <Footer />
          </>
        )}
      </main>
      {opened && <FallingLeaves />}
      {opened && <MusicPlayer playing={playing} onToggle={toggle} />}
    </MotionConfig>
  );
}

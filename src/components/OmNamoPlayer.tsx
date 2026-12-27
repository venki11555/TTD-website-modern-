"use client";
import { assetPath } from "@/lib/assetPath";

import React, { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX, Play, Pause } from "lucide-react";

export default function OmNamoPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const userPausedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [awaitingGesture, setAwaitingGesture] = useState(false);

  const playAudio = (audio: HTMLAudioElement) => {
    audio.volume = 0.45;
    audio.play().then(
      () => {
        setIsPlaying(true);
        setAwaitingGesture(false);
      },
      () => {
        setIsPlaying(false);
        setAwaitingGesture(true);
      }
    );
  };

  useEffect(() => {
    const audio = new Audio(assetPath("/audio/om-namo-venkatesaya.mp3"));
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0.45;
    audioRef.current = audio;

    const onPlay = () => {
      setIsPlaying(true);
      setAwaitingGesture(false);
    };
    const onPause = () => setIsPlaying(false);

    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    audio.play().then(
      () => {
        setIsPlaying(true);
        setAwaitingGesture(false);
      },
      () => {
        setIsPlaying(false);
        setAwaitingGesture(true);
      }
    );

    const handleFirstGesture = () => {
      if (!userPausedRef.current && audioRef.current?.paused) {
        audioRef.current.play().then(
          () => {
            setIsPlaying(true);
            setAwaitingGesture(false);
          },
          () => {
            setIsPlaying(false);
            setAwaitingGesture(true);
          }
        );
      }
    };

    window.addEventListener("pointerdown", handleFirstGesture, {
      once: true,
      passive: true,
    });
    window.addEventListener("keydown", handleFirstGesture, {
      once: true,
      passive: true,
    });

    return () => {
      window.removeEventListener("pointerdown", handleFirstGesture);
      window.removeEventListener("keydown", handleFirstGesture);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      userPausedRef.current = true;
      audio.pause();
      setIsPlaying(false);
      setAwaitingGesture(false);
    } else {
      userPausedRef.current = false;
      playAudio(audio);
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    const nextMuted = !isMuted;
    audio.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && !isPlaying && !userPausedRef.current) {
      playAudio(audio);
    }
  };

  return (
    <div className="inline-flex items-center gap-1.5 bg-gradient-to-r from-[#2c090b] via-[#1c0c19] to-[#0c1632] border border-[#e5b34c]/55 rounded-full px-2.5 py-0.5 text-[11px] text-[#faf2e4] shadow-xs shrink-0 transition-all hover:border-[#f8df9c]">
      <button
        type="button"
        onClick={togglePlay}
        className="inline-flex items-center gap-1.5 text-[#f6d388] hover:text-white font-semibold cursor-pointer"
        aria-label={
          isPlaying
            ? "Pause Om Namo Venkatesaya chant"
            : "Play Om Namo Venkatesaya chant"
        }
        title={
          isPlaying
            ? "Pause Om Namo Venkatesaya"
            : "Play Om Namo Venkatesaya"
        }
      >
        {isPlaying ? (
          <Pause className="w-3 h-3 shrink-0" />
        ) : (
          <Play className="w-3 h-3 shrink-0" />
        )}

        {/* Serene Animated Nada Bars When Playing */}
        {isPlaying && (
          <span
            aria-hidden="true"
            className="inline-flex items-end gap-[2px] h-3 mx-0.5"
          >
            <span className="w-[2px] h-full bg-[#e5b34c] rounded-full origin-bottom ttd-bar-1" />
            <span className="w-[2px] h-full bg-[#ff7e42] rounded-full origin-bottom ttd-bar-2" />
            <span className="w-[2px] h-full bg-[#e5b34c] rounded-full origin-bottom ttd-bar-3" />
          </span>
        )}

        <span className="min-[460px]:hidden whitespace-nowrap">
          {isPlaying ? "Playing" : "Chant"}
        </span>
        <span className="hidden min-[460px]:inline whitespace-nowrap">
          {isPlaying
            ? "Om Namo Venkatesaya"
            : awaitingGesture
            ? "Tap to play Om Namo Venkatesaya"
            : "Om Namo Venkatesaya (Paused)"}
        </span>
      </button>

      <button
        type="button"
        onClick={toggleMute}
        className="p-0.5 rounded-full hover:bg-white/12 text-[#e7cf9d] hover:text-white cursor-pointer transition-colors"
        aria-label={isMuted ? "Unmute chant" : "Mute chant"}
        title={isMuted ? "Unmute" : "Mute"}
      >
        {isMuted ? (
          <VolumeX className="w-3.5 h-3.5" />
        ) : (
          <Volume2 className="w-3.5 h-3.5" />
        )}
      </button>
    </div>
  );
}

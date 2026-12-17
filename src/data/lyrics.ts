import type Song from "./song";

export default interface Lyrics {
    song: Song,
    lyricFile: string,
    lyricSource: string,
    lyricType: LyricType
}

type LyricType = "plainText" | "lineSync" | "wordSync"
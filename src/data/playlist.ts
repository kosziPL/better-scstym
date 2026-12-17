import type Author from "./author";
import type Song from "./song"

export default interface Playlist {
    title: string,
    type: PlaylistType
    songs: Array<Song>,
    author: Author,
    url: string
}

type PlaylistType = "album" | "playlist";
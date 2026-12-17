import type Song from "../data/song";

let queue: Song[] = [];     // The root of this whole module LMAO

function addToQueue(song: Song) {
    queue.push(song);
}
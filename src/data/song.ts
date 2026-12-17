export default interface Song {
    name: string,
    featuredArtists: Array<string>,
    coverUrl: string,
    artistsUrl: Array<string>,
    duration: number                // This number will be devided by 1000. For example number 120340 it'll be like 120 secounds and 340 milisecounds. 
}
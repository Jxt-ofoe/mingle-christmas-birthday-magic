import { Photo, Song } from './types';

// Using consistent, reliable audio sources for demo purposes
export const MUSIC_URLS = {
  // Christmas background loop
  CHRISTMAS: '/public/songs/Pentatonix - The First Noel (Official Video) [0u5UvnKlCTA].mp3', 
  // Birthday background loop
  BIRTHDAY: '/public/songs/Cutest Happy Birthday Song Ever_ [OQKZCWEnnvc].mp3', 
};

export const PLAYLIST: Song[] = [
  {
    id: '1',
    title: 'Jingle Bell ',
    artist: 'Bobby Helms',
    // Using a reliable test mp3 for demo
    url: '/public/songs/Jingle Bells with Lyrics _ Christmas Songs HD _ Christmas Songs and Carols [3CWJNqyub3o].mp3',
    note: 'Start the day with some classic rockin!'
  },
  {
    id: '2',
    title: 'Birthday Girl',
    artist: 'Stomzy',
    url: '/public/songs/Stormzy - Birthday Girl [8qRjd3pYfsc].mp3',
    note: 'Classy vibes for a classy friend.'
  },
  {
    id: '3',
    title: 'Carol Of The Bell',
    artist: 'Lindsey Stirling',
    url: '/public/songs/Lindsey Stirling - Carol of the Bells (Official Music Video) [EKkzbbLYPuI].mp3',
    note: 'For when we are sipping cocoa.'
  },
  {
    id: '4',
    title: 'Speechless',
    artist: 'Naomi Scott',
    url: '/public/songs/Naomi Scott - Speechless (from Aladdin) (Official Video) [mw5VIEIvuMI].mp3',
    note: 'Time to dance!'
  }
];

export const GALLERY_PHOTOS: Photo[] = [
  { id: '1', url: '/public/photos/pic1.jpg', caption: '', theme: 'birthday' },
  { id: '2', url: '/public/photos/pic2.jpg', caption: '', theme: 'birthday' },
  { id: '3', url: '/public/photos/pic3.jpg', caption: '', theme: 'birthday' },
  { id: '4', url: '/public/photos/pic6.jpg', caption: '', theme: 'birthday' },
  { id: '5', url: '/public/photos/pic5.jpg', caption: '', theme: 'birthday' },
  { id: '6', url: '/public/photos/pic7.jpg', caption: '', theme: 'birthday' },
  { id: '7', url: '/public/photos/pic4.jpg', caption: '', theme: 'birthday' },
];

export const BIRTHDAY_MESSAGE = `A double celebration for a double amazing person! 🎂🎄
Happy Birthday and Merry Christmas! It’s not everyone who gets cake, gifts, Christmas food,
 and birthday attention all on the same day—but if anyone deserves it, it’s you.

I hope your day is full of laughter, warm hugs, good vibes, and the best memories.
 You’ve been such a great friend, and I’m grateful for every moment, every conversation,
  and every smile you’ve brought into my life.

May this new age treat you kindly. May you grow, glow, and achieve everything you’re reaching for. 
Enjoy today—you deserve every bit of joy coming your way. 🌟🎁`;
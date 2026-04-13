const mongoose = require('mongoose');
require('dotenv').config();
const Song = require('./models/Song');

const seedSongs = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to DB for seeding');

    // Clear existing songs to prevent duplicates if ran multiple times
    await Song.deleteMany({});

    const songs = [
      {
        title: 'Apna Bana Le',
        artist: 'Arijit Singh, Sachin-Jigar',
        album: 'Bhediya',
        duration: 260,
        audioUrl: '/audio/apna_bana_le.mp3',
        coverImage: 'https://i.scdn.co/image/ab6761610000e5eb0261696c5df3be99da6ed3f3',
        genre: 'Bollywood'
      },
      {
        title: 'Kalank Title Track',
        artist: 'Arijit Singh, Pritam',
        album: 'Kalank',
        duration: 268,
        audioUrl: '/audio/kalank.m4a',
        coverImage: 'https://i.scdn.co/image/ab67616d0000b273c08202c50371e234d20caf62',
        genre: 'Bollywood'
      },
      {
        title: 'Baazigar',
        artist: 'DIVINE, Armani White',
        album: 'Baazigar',
        duration: 185,
        audioUrl: '/audio/baazigar.m4a',
        coverImage: 'https://i.scdn.co/image/ab6761610000e5ebe4bae1cd1803402a906b61ba',
        genre: 'Desi Hip Hop'
      },
      {
        title: 'One Bottle Down',
        artist: 'Yo Yo Honey Singh',
        album: 'One Bottle Down',
        duration: 258,
        audioUrl: '/audio/one_bottle_down.m4a',
        coverImage: 'https://i.pinimg.com/736x/9c/53/db/9c53db3c77c85113bad9e6345717ae7c.jpg',
        genre: 'Pop'
      }
    ];

    await Song.insertMany(songs);
    console.log('Songs seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding songs: ', error);
    process.exit(1);
  }
};

seedSongs();

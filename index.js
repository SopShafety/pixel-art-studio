#!/usr/bin/env node
import { Jimp } from 'jimp';
import chalk, { Chalk } from 'chalk';
import { writeFile } from 'fs/promises';
import { resolve } from 'path';

const colorChalk = new Chalk({ level: 3 });

const boostArg = process.argv.indexOf('--boost');
const boost = boostArg !== -1 ? parseFloat(process.argv[boostArg + 1]) : 1.0;

const imagePath = process.argv[2];

if (!imagePath) {
  console.log(`
ANSI Art Studio

Usage:
  node index.js <image> [options]

Arguments:
  image             Path to the image file (jpg, png, etc.)

Options:
  --boost <number>  Brightness multiplier (default: 1.0)

Examples:
  node index.js images/photo.jpg
  node index.js images/photo.jpg --boost 1.5
  `);
  process.exit(0);
}

try {
  const image = await Jimp.read(resolve(process.cwd(), imagePath));

  const targetWidth = 80;
  const targetHeight = Math.floor((image.height / image.width) * targetWidth * 0.5);

  image.resize({ w: targetWidth, h: targetHeight });

  let output = '';

  for (let y = 0; y < image.height; y++) {
    for (let x = 0; x < image.width; x++) {
      const hex = image.getPixelColor(x, y);
      const r = Math.min(255, ((hex >> 24) & 0xff) * boost);
      const g = Math.min(255, ((hex >> 16) & 0xff) * boost);
      const b = Math.min(255, ((hex >> 8)  & 0xff) * boost);
      const chars = '@#*+=:.';
      const brightness = (r * 299 + g * 587 + b * 114) / 1000;
      const char = chars[Math.floor((1 - brightness / 255) * (chars.length - 1))];
      output += colorChalk.rgb(r, g, b)(char);
    }
    output += '\n';
  }

  process.stdout.write(output);
  await writeFile('output.txt', output);
  console.log('Saved to output.txt');
} catch (err) {
  console.error(chalk.red(`Error: ${err.message}`));
}

const { createCanvas } = require('canvas');
const fs = require('fs');
const ffmpeg = require('fluent-ffmpeg');
const ffmpegPath = require('ffmpeg-static');
const { PassThrough } = require('stream');

ffmpeg.setFfmpegPath(ffmpegPath);

const width = 640;
const height = 360;
const canvas = createCanvas(width, height);
const ctx = canvas.getContext('2d');
const fps = 30;
const duration = 60; // 1 minute
const totalFrames = fps * duration;

const pass = new PassThrough();

const proc = ffmpeg()
  .input(pass)
  .inputOptions([
    '-f image2pipe',
    '-vcodec png',
    `-r ${fps}`
  ])
  .output('public/surveillance.mp4')
  .outputOptions([
    '-vcodec libx264',
    '-pix_fmt yuv420p',
    '-preset ultrafast'
  ])
  .on('end', () => console.log('Video created!'))
  .on('error', (err) => console.error('Error:', err))
  .run();

function generateFrames() {
  for (let i = 0; i < totalFrames; i++) {
    const t = i / fps;
    
    // Draw background
    ctx.fillStyle = '#1e2832';
    ctx.fillRect(0, 0, width, height);
    
    // Draw grid
    ctx.strokeStyle = '#323c46';
    ctx.lineWidth = 1;
    for (let y = 0; y < height; y += 40) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke();
    }
    for (let x = 0; x < width; x += 40) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height); ctx.stroke();
    }
    
    if (t <= 10.0) {
      // Draw person walking
      const progress = t / 10.0;
      const startX = -50;
      const endX = width + 50;
      const xCenter = startX + (endX - startX) * progress;
      const yCenter = height / 2;
      
      const pW = 40;
      const pH = 100;
      
      // Person body
      ctx.fillStyle = '#c8c8c8';
      ctx.fillRect(xCenter - pW/2, yCenter - pH/2, pW, pH);
      // Head
      ctx.beginPath();
      ctx.arc(xCenter, yCenter - pH/2 - 15, 15, 0, Math.PI * 2);
      ctx.fill();
      
      // Tracking box
      ctx.strokeStyle = '#ff0000';
      ctx.lineWidth = 2;
      const boxLeft = xCenter - pW/2 - 10;
      const boxTop = yCenter - pH/2 - 40;
      const boxWidth = pW + 20;
      const boxHeight = pH + 60;
      ctx.strokeRect(boxLeft, boxTop, boxWidth, boxHeight);
      
      // Crosshair
      ctx.beginPath();
      ctx.moveTo(xCenter - 10, yCenter); ctx.lineTo(xCenter + 10, yCenter);
      ctx.moveTo(xCenter, yCenter - 10); ctx.lineTo(xCenter, yCenter + 10);
      ctx.stroke();
      
      ctx.fillStyle = '#ff0000';
      ctx.font = '12px Arial';
      ctx.fillText('MOTION DETECTED', boxLeft, boxTop - 5);
    }
    
    // Timestamp
    ctx.fillStyle = '#00ff00';
    ctx.font = '16px monospace';
    const s = Math.floor(t);
    ctx.fillText(`CAM-1 REC 2026-05-04 13:50:${s.toString().padStart(2, '0')}`, 10, height - 20);
    
    const buffer = canvas.toBuffer('image/png');
    pass.write(buffer);
  }
  pass.end();
}

console.log(`Generating ${duration}s video...`);
generateFrames();

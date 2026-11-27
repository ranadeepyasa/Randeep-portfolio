import asyncio
import edge_tts
import os
import subprocess
import imageio_ffmpeg
from scipy.io import wavfile

async def main():
    text = "Hi, I'm Ranadeep Reddy Yasa, an AI and Full Stack Developer. Welcome to my portfolio. Scroll down to see my work."
    c = edge_tts.Communicate(text, 'en-IN-PrabhatNeural', rate='+14%')
    await c.save('public/intro_10s_exact.mp3')

if __name__ == '__main__':
    asyncio.run(main())
    ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
    subprocess.run([ffmpeg, '-y', '-i', 'public/intro_10s_exact.mp3', 'test.wav'], check=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    sr, data = wavfile.read('test.wav')
    dur = len(data) / sr
    print(f"Calibrated Audio Duration: {dur:.2f} seconds")
    if os.path.exists('test.wav'):
        os.remove('test.wav')

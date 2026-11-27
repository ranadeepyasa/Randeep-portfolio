import asyncio
import edge_tts
import os

text = "Hi, I'm Ranadeep Reddy Yasa, an AI and Full Stack Developer. Welcome to my portfolio. Scroll down to see my work."

async def main():
    os.makedirs('public', exist_ok=True)
    # Generate with slight pause and natural pacing to fit ~9-10s
    communicate = edge_tts.Communicate(text, 'en-IN-PrabhatNeural', rate='-4%', pitch='+0Hz')
    await communicate.save('public/exact_10s_intro.mp3')
    print("Generated exact_10s_intro.mp3! Size:", os.path.getsize('public/exact_10s_intro.mp3'))

if __name__ == '__main__':
    asyncio.run(main())

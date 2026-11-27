import asyncio
import edge_tts
import os

text = "Hi, I'm Ranadeep Reddy Yasa, an AI and Full Stack Developer. Welcome to my portfolio. Scroll down to see my skills, projects, and achievements."

async def main():
    os.makedirs('public', exist_ok=True)
    communicate = edge_tts.Communicate(text, 'en-IN-PrabhatNeural', rate='+1%', pitch='+0Hz')
    await communicate.save('public/intro_voice.mp3')
    print("New exact dialogue audio generated! Size:", os.path.getsize('public/intro_voice.mp3'))

if __name__ == '__main__':
    asyncio.run(main())

import asyncio
import edge_tts
import os

text = "Hi, I'm Ranadeep Reddy Yasa, an AI and Full Stack Developer. Welcome to my portfolio. Scroll down to see my skills, projects, and achievements."

async def main():
    # en-US-AndrewMultilingualNeural delivers a warm, articulate, easygoing conversational tone matching Arbor
    communicate = edge_tts.Communicate(text, 'en-US-AndrewMultilingualNeural', rate='-2%', pitch='-1Hz')
    await communicate.save('public/intro_voice.mp3')
    print("SUCCESS: Generated Arbor-style conversational audio. Size:", os.path.getsize('public/intro_voice.mp3'))

if __name__ == '__main__':
    asyncio.run(main())

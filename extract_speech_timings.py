import asyncio
import edge_tts
import json
import os

text = (
    "Hello! I'm Ranadeep Reddy Yasa. Welcome to my interactive 3D portfolio. "
    "I'm an Artificial Intelligence and Machine Learning engineer and Full Stack Developer studying at Woxsen University in Hyderabad. "
    "I specialize in building intelligent ML pipelines, working with Large Language Models, and engineering scalable, modern web applications. "
    "Take a look around to explore my academic projects, technical skills, and experience."
)

async def main():
    communicate = edge_tts.Communicate(text, 'en-IN-PrabhatNeural', rate='+1%', pitch='+0Hz')
    word_timings = []
    
    async for chunk in communicate.stream():
        if chunk['type'] == 'WordBoundary':
            word_timings.append({
                'offset': round(chunk['offset'] / 10_000_000, 3), # seconds
                'duration': round(chunk['duration'] / 10_000_000, 3),
                'word': chunk['text']
            })
    
    print(f"Total word timings: {len(word_timings)}")
    if word_timings:
        total_dur = word_timings[-1]['offset'] + word_timings[-1]['duration']
        print(f"Speech duration: {total_dur:.2f} seconds")
        print("First 5 words:", word_timings[:5])
        print("Last 3 words:", word_timings[-3:])
    
    os.makedirs('public', exist_ok=True)
    with open('public/speech_timings.json', 'w') as f:
        json.dump(word_timings, f, indent=2)
    print("Saved public/speech_timings.json successfully!")

if __name__ == '__main__':
    asyncio.run(main())

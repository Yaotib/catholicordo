import httpx
import os

GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions"

async def format_liturgy(data: dict) -> str:
    prompt = f"""
You are a Catholic liturgical presenter. Format the following structured data into a 
clean, readable daily liturgy summary. Do NOT add any commentary, interpretation, 
or theological explanation. Only reformat and present the given information clearly.

Data:
- Date: {data.get('date')}
- Season: {data.get('liturgical_season')}
- Week: {data.get('liturgical_week')}
- Feast: {data.get('feast') or 'No feast today'}
- Color: {data.get('liturgical_color')}
- First Reading: {data.get('first_reading')}
- Psalm: {data.get('psalm')}
- Gospel: {data.get('gospel')}

Output a clean summary in 2-3 short paragraphs.
"""

    async with httpx.AsyncClient() as client:
        response = await client.post(
            GROQ_API_URL,
            headers={
                "Authorization": f"Bearer {os.getenv('GROQ_API_KEY')}",
                "Content-Type": "application/json"
            },
            json={
                "model": "llama3-8b-8192",
                "messages": [{"role": "user", "content": prompt}],
                "max_tokens": 300
            }
        )
        result = response.json()
        return result["choices"][0]["message"]["content"]
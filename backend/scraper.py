import requests
from bs4 import BeautifulSoup

def scrape_wikipedia(url: str) -> dict:
    headers = {
        "User-Agent": "ai-quiz-generator/1.0 (+https://example.com)"
    }
    resp = requests.get(url, headers=headers, timeout=15)
    if resp.status_code != 200:
        raise Exception(f"Failed to fetch page, status={resp.status_code}")
    soup = BeautifulSoup(resp.text, "html.parser")

    # Title
    title = soup.find("h1", id="firstHeading")
    title_text = title.get_text(strip=True) if title else ""

    # Grab main content paragraphs
    content_div = soup.find("div", {"class": "mw-parser-output"})
    paragraphs = []
    if content_div:
        for p in content_div.find_all("p", recursive=False):
            t = p.get_text(strip=True)
            if t:
                paragraphs.append(t)
    content_text = "\n\n".join(paragraphs)
    return {"title": title_text, "content": content_text}

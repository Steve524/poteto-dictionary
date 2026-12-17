"""Build the offline reader, retaining the last good data on failed updates."""
from pathlib import Path
import subprocess
import base64
import json
import sys

root = Path(__file__).resolve().parent

def read(name):
    return (root / name).read_text(encoding="utf-8")

def write(name, content):
    if (root / name).exists() and read(name) == content:
        return
    temp = root / (name + ".tmp")
    temp.write_text(content, encoding="utf-8", newline="\n")
    temp.replace(root / name)

def build():
    previous = json.loads(read("data/words.js").removeprefix("const dictionaryWords = "))
    data = previous
    if "--offline" not in sys.argv:
        response = subprocess.check_output(
            ["curl", "-fsS", "--retry", "2", "--max-time", "30",
             "https://potetodictionary.com/api/words"],
            creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
        )
        data = json.loads(response)
        if not isinstance(data, list) or len(data) < len(previous):
            raise ValueError("Incomplete dictionary")
        for row in data:
            for field in ("term", "category", "definition", "source"):
                if not isinstance(row[field], str) or not row[field].strip():
                    raise ValueError("Invalid entry")
        if not {w["term"] for w in previous} <= {w["term"] for w in data}:
            raise ValueError("Missing existing terms")

    words = "const dictionaryWords = " + json.dumps(data, ensure_ascii=False, indent=2) + "\n"
    image = "data:image/png;base64," + base64.b64encode((root / "src/poteto.png").read_bytes()).decode()
    html = read("src/template.html").replace('href="poteto.png"', 'href="' + image + '"')
    html = html.replace('src="../data/personal.js"', 'src="data/personal.js"')
    html = html.replace('<link rel="stylesheet" href="book.css">', '<style>\n' + read("src/book.css") + '</style>')
    html = html.replace('  <script defer src="../data/words.js"></script>\n  <script defer src="book.js"></script>\n', '')
    script = words.replace("<", "\\u003c") + read("src/book.js").replace("'poteto.png'", "document.querySelector('link[rel=icon]').href")
    html = html.replace("</body>", "<script>\n" + script + "</script>\n</body>")
    write("data/words.js", words)
    write("index.html", html)

if __name__ == "__main__":
    build()

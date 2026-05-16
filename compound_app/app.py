import os
import json
from flask import Flask, render_template, request, jsonify
from anthropic import Anthropic
from compounds_db import lookup

app = Flask(__name__)
anthropic_client = Anthropic()  # reads ANTHROPIC_API_KEY from env

AI_PROMPT = """You are a chemistry reference assistant. For the compound "{name}", return ONLY a JSON object (no markdown, no explanation) with this exact structure:
{{
  "name": "<canonical compound name>",
  "iupac": "<IUPAC name or 'Unknown'>",
  "solubility": {{
    "water": "<value at 25°C>",
    "ethanol": "<value>",
    "other": "<any notable solvent>"
  }},
  "best_solvents": [
    {{"solvent": "<name>", "note": "<why it's good>"}},
    {{"solvent": "<name>", "note": "<why it's good>"}},
    {{"solvent": "<name>", "note": "<why it's good>"}}
  ],
  "freebasing": {{
    "note": "<brief explanation of freebasing applicability>",
    "base": "<recommended base or N/A>",
    "procedure": "<brief procedure or N/A>"
  }},
  "pka": "<pKa value(s) or 'Unknown'>",
  "notes": "<important safety/chemistry notes>"
}}

If the compound is not a basic alkaloid/amine (e.g. it's an acid or neutral), set freebasing base and procedure to "N/A" and explain why in the note.
If the compound name is unrecognizable or fictional, return {{"error": "Unknown compound"}}."""


def query_ai(compound_name: str) -> dict:
    message = anthropic_client.messages.create(
        model="claude-opus-4-7",
        max_tokens=1024,
        messages=[
            {"role": "user", "content": AI_PROMPT.format(name=compound_name)}
        ],
    )
    raw = message.content[0].text.strip()
    # Strip markdown code fences if present
    if raw.startswith("```"):
        raw = raw.split("```")[1]
        if raw.startswith("json"):
            raw = raw[4:]
    return json.loads(raw)


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/api/lookup", methods=["POST"])
def api_lookup():
    data = request.get_json(force=True)
    name = (data.get("compound") or "").strip()
    if not name:
        return jsonify({"error": "No compound name provided"}), 400

    # Try static database first
    result = lookup(name)
    if result:
        return jsonify({"source": "database", "data": result})

    # Fall back to Claude AI
    try:
        result = query_ai(name)
        if "error" in result:
            return jsonify({"error": result["error"]}), 404
        return jsonify({"source": "ai", "data": result})
    except Exception as exc:
        return jsonify({"error": f"AI lookup failed: {exc}"}), 500


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(debug=True, host="0.0.0.0", port=port)

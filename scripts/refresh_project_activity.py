"""Publish only recent authored commits from explicitly listed public project cards."""
import datetime as dt
import json
import pathlib
import subprocess
import sys

PROJECTS = {
    "buildscape": "HoYin1600p/Buildscape",
    "dimtoggle": "KyroXova/DimToggle",
    "lootgamesolver": "KyroXova/LootGameSolver",
}
AUTHOR = "KyroXova"
ROOT = pathlib.Path(__file__).resolve().parent.parent
TODAY = dt.datetime.now(dt.timezone.utc).date()
START = TODAY - dt.timedelta(days=TODAY.weekday() + 25 * 7)

def api(path, paginate=False):
    args = ["gh", "api", path]
    if paginate:
        args.extend(["--paginate"])
    result = subprocess.run(args, check=True, capture_output=True, text=True)
    if not paginate:
        return json.loads(result.stdout)
    decoder = json.JSONDecoder()
    buffer = result.stdout.lstrip()
    records = []
    while buffer:
        page, end = decoder.raw_decode(buffer)
        if not isinstance(page, list):
            raise ValueError("Expected a list of commits")
        records.extend(page)
        buffer = buffer[end:].lstrip()
    return records

def collect(repository):
    info = api("repos/" + repository)
    # Never fetch commits for a repository whose public visibility is not confirmed.
    if info.get("private") is not False or info.get("full_name", "").lower() != repository.lower():
        return None
    branch = info["default_branch"]
    from urllib.parse import urlencode
    query = urlencode({"sha": branch, "author": AUTHOR, "per_page": 100})
    commits = api("repos/" + repository + "/commits?" + query, paginate=True)
    dates, seen = {}, set()
    for commit in commits:
        if (commit.get("author") or {}).get("login", "").lower() != AUTHOR.lower():
            continue
        sha = commit["sha"]
        if sha in seen:
            continue
        seen.add(sha)
        date = dt.datetime.fromisoformat(commit["commit"]["author"]["date"].replace("Z", "+00:00")).astimezone(dt.timezone.utc).date()
        if START <= date <= TODAY:
            key = date.isoformat()
            dates[key] = dates.get(key, 0) + 1
    # Recheck visibility before materializing derived public data.
    if api("repos/" + repository).get("private") is not False:
        return None
    return dict(sorted(dates.items()))

def main():
    projects = {}
    for key, repository in PROJECTS.items():
        try:
            dates = collect(repository)
        except (subprocess.CalledProcessError, KeyError, ValueError) as exc:
            # Do not display unavailable data as zero or leak API response content.
            print(f"{key}: unavailable ({type(exc).__name__})", file=sys.stderr)
            continue
        if dates:
            projects[key] = dates
        print(f"{key}: {sum((dates or {}).values())} authored commits")
    output = {"schema": 1, "start": START.isoformat(), "through": TODAY.isoformat(), "projects": projects}
    (ROOT / "assets/project-activity.json").write_text(json.dumps(output, separators=(",", ":")) + "\n")

if __name__ == "__main__":
    main()

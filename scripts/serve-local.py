"""Serve the app on loopback without reusing cached development assets."""
import argparse
from functools import partial
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit


PREVIEW_PATH = "/preview/"


class DevHandler(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        if path.startswith(PREVIEW_PATH):
            path = "/" + path.removeprefix(PREVIEW_PATH)
        return super().translate_path(path)

    def send_head(self):
        url = urlsplit(self.path)
        if url.path == "/":
            # Give the preview a fresh asset path for browsers with the old files cached.
            self.send_response(HTTPStatus.FOUND)
            target = PREVIEW_PATH + ("?" + url.query if url.query else "")
            self.send_header("Location", target)
            self.send_header("Content-Length", "0")
            self.end_headers()
            return None
        # A branch switch can give files older timestamps than a previous response.
        del self.headers["If-Modified-Since"]
        return super().send_head()

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=8000)
    args = parser.parse_args()
    app = Path(__file__).resolve().parents[1] / "app"
    handler = partial(DevHandler, directory=app)
    with ThreadingHTTPServer(("127.0.0.1", args.port), handler) as server:
        print(f"Local preview: http://127.0.0.1:{server.server_port}{PREVIEW_PATH}?mock", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()

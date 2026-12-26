#!/usr/bin/env python3
"""Serve the game-development video library so YouTube embeds can play.

Run from any folder with: python3 start-playlist-explorer.py
A browser tab opens automatically. Press Ctrl+C to stop the local server.
"""
import http.server
import os
import socketserver
import threading
import webbrowser

ROOT = os.path.dirname(os.path.abspath(__file__))
PAGE = "topic-summaries-explorer.html"

class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *_args):
        pass

os.chdir(ROOT)
socketserver.TCPServer.allow_reuse_address = True
with socketserver.TCPServer(("127.0.0.1", 0), QuietHandler) as server:
    address = f"http://localhost:{server.server_address[1]}/{PAGE}"
    print(f"Opening {address}\nPress Ctrl+C to stop the server.", flush=True)
    threading.Timer(0.5, lambda: webbrowser.open(address)).start()
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.")

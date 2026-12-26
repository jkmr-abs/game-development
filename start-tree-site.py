#!/usr/bin/env python3
"""Serve this folder on localhost and open topic-summaries-tree.html.

YouTube refuses to play embedded videos on pages opened as plain files,
so the page has to be opened from a web address like http://localhost:8000.
Run:  python3 start-tree-site.py      (press Ctrl+C to stop)
"""
import http.server, socketserver, threading, webbrowser, os, sys

PAGE = "topic-summaries-tree.html"
os.chdir(os.path.dirname(os.path.abspath(__file__)))

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass

socketserver.TCPServer.allow_reuse_address = True
with socketserver.TCPServer(("127.0.0.1", 0), Quiet) as srv:   # port 0 = any free port
    url = f"http://localhost:{srv.server_address[1]}/{PAGE}"
    print(f"Open this address in your browser: {url}\nPress Ctrl+C to stop.", flush=True)
    if "--no-browser" not in sys.argv:
        threading.Timer(0.5, lambda: webbrowser.open(url)).start()
    try: srv.serve_forever()
    except KeyboardInterrupt: print("\nStopped.")

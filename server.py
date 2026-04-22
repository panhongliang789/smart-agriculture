#!/usr/bin/env python3
"""Simple HTTP server with cache control headers for development"""
from http.server import HTTPServer, SimpleHTTPRequestHandler
import os

class NoCacheHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        # Add cache-control headers to prevent caching
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        super().end_headers()

if __name__ == '__main__':
    port = 8080
    print(f"Starting server on port {port}...")
    print(f"Open http://localhost:{port} in your browser")
    print("Press Ctrl+C to stop")
    httpd = HTTPServer(('0.0.0.0', port), NoCacheHandler)
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down server...")
        httpd.shutdown()

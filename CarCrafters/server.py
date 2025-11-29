#!/usr/bin/env python3
"""
CarCrafters - Simple Static Web Server
Serves:
 - templates/index.html for the homepage
 - /images folder for local car images
 - Any other static files (CSS, JS, JSON)
"""

import http.server
import socketserver
from pathlib import Path

# Configuration
PORT = 8081
BASE_DIR = Path(__file__).parent

class CustomHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    """Custom handler to serve homepage + static files"""

    def __init__(self, *args, **kwargs):
        # Set base directory so static files load correctly
        super().__init__(*args, directory=str(BASE_DIR), **kwargs)

    def do_GET(self):
        # Serve homepage from /templates/index.html
        if self.path in ('/', '/index.html'):
            self.path = '/templates/index.html'
        
        # Serve other HTML pages from templates directory
        elif self.path in ('/gallery.html', '/gallery'):
            self.path = '/templates/gallery.html'
        
        elif self.path in ('/car_detail.html', '/car_detail'):
            self.path = '/templates/car_detail.html'
        
        elif self.path in ('/error.html', '/error'):
            self.path = '/templates/error.html'

        # Explicitly handle static files
        if self.path.startswith('/static/'):
            try:
                # Construct absolute path
                # self.path is like /static/js/gallery.js?v=debug
                # Remove query parameters
                clean_path = self.path.split('?')[0]
                
                # relative_path is static/js/gallery.js
                relative_path = clean_path.lstrip('/')
                file_path = BASE_DIR / relative_path
                
                print(f"DEBUG: Serving static file: {file_path}")
                
                if file_path.exists() and file_path.is_file():
                    # Determine MIME type
                    mime_type = 'application/octet-stream'
                    if file_path.suffix == '.css':
                        mime_type = 'text/css'
                    elif file_path.suffix == '.js':
                        mime_type = 'application/javascript'
                    elif file_path.suffix == '.json':
                        mime_type = 'application/json'
                    
                    # Read and serve file
                    with open(file_path, 'rb') as f:
                        content = f.read()
                        self.send_response(200)
                        self.send_header('Content-Type', mime_type)
                        self.send_header('Content-Length', str(len(content)))
                        self.end_headers()
                        self.wfile.write(content)
                        return
                else:
                    print(f"DEBUG: File not found: {file_path}")
                    self.send_error(404, "File not found")
                    return
            except Exception as e:
                print(f"DEBUG: Error serving file: {e}")
                self.send_error(500, str(e))
                return

        # Allow images located in /images/
        if self.path.startswith('/images/'):
            print(f"DEBUG: Request for image: {self.path}")
            return super().do_GET()

        # Normal static file handling (css, js, json, etc)
        print(f"DEBUG: Fallback request: {self.path}")
        return super().do_GET()

    def end_headers(self):
        # CORS (useful for fetch requests)
        self.send_header('Access-Control-Allow-Origin', '*')
        super().end_headers()


def run_server():
    """Start the web server"""
    with socketserver.TCPServer(("", PORT), CustomHTTPRequestHandler) as httpd:
        print("=" * 60)
        print("🚗 CarCrafters Server Started! 🚗")
        print("=" * 60)
        print(f"\n✅ Server running at: http://localhost:{PORT}")
        print(f"📁 Serving from: {BASE_DIR}")
        print("\n💡 Press Ctrl+C to stop the server\n")
        print("=" * 60)

        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n\n🛑 Server stopped by user")
            print("=" * 60)


if __name__ == "__main__":
    run_server()

import os
import sys
from http.server import HTTPServer, SimpleHTTPRequestHandler

class TestHandler(SimpleHTTPRequestHandler):
    def do_GET(self):
        print(f"收到请求: {self.path}")
        super().do_GET()

def run_server():
    os.chdir(r'g:\aliyun002\smart-agriculture')
    port = 8080
    
    login_file = 'admin/login.html'
    if os.path.exists(login_file):
        print(f"登录页面文件存在: {os.path.abspath(login_file)}")
    else:
        print(f"登录页面文件不存在: {login_file}")
        return
    
    admin_dir = 'admin'
    if os.path.exists(admin_dir):
        files = os.listdir(admin_dir)
        print(f"admin目录内容: {files}")
    else:
        print(f"admin目录不存在")
        return
    
    print(f"\n启动服务器在 http://localhost:{port}")
    print(f"工作目录: {os.getcwd()}")
    print(f"访问地址: http://localhost:{port}/admin/login.html")
    print(f"按 Ctrl+C 停止服务器\n")
    
    httpd = HTTPServer(('0.0.0.0', port), TestHandler)
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n服务器已停止")
        httpd.shutdown()

if __name__ == '__main__':
    run_server()

# live_server.py
from livereload import Server

server = Server()

# Watch multiple folders and file types
server.watch('*.html')                         # ルートのhtml
server.watch('pages/*.html')                   # pagesディレクトリ
server.watch('components/*.html')              # componentsディレクトリ
server.watch('**/*.css')                       # サブディレクトリ含むCSS全部
server.watch('**/*.js')                        # サブディレクトリ含むJS全部

# Serve from the root directory
server.serve(root='.')

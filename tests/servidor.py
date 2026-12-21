# Servidor local para os testes: python tests/servidor.py [porta]
# Igual ao "python -m http.server", mas com fila maior: vários testes ao mesmo tempo não têm conexões recusadas.
import functools, http.server, os, sys
class S(http.server.ThreadingHTTPServer): request_queue_size = 256
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
porta = int(sys.argv[1]) if len(sys.argv) > 1 else 8765
raiz = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
S(('127.0.0.1', porta), functools.partial(H, directory=raiz)).serve_forever()

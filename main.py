"""Punto de entrada de SalviaBIoT (legacy Tkinter / PyWebView con -m salviabiot).

Uso:
    .\\.venv\\Scripts\\python.exe main.py
    # o, equivalente:
    .\\.venv\\Scripts\\python.exe -m salviabiot
"""

from salviabiot.ui.app import ejecutar

if __name__ == "__main__":
    ejecutar()

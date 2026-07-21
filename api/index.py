import sys
import os

# Add backend directory to sys.path for Vercel Serverless Function execution
sys.path.append(os.path.join(os.path.dirname(__file__), "..", "backend"))

from app.main import app

# Vercel WSGI/ASGI handler entry point

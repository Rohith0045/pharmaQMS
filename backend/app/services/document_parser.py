import io
import logging
from pypdf import PdfReader

logger = logging.getLogger(__name__)

class DocumentParser:
    @staticmethod
    def parse_pdf(file_bytes: bytes) -> str:
        """Extracts text content from PDF file bytes."""
        try:
            reader = PdfReader(io.BytesIO(file_bytes))
            text = ""
            for page in reader.pages:
                extracted = page.extract_text()
                if extracted:
                    text += extracted + "\n"
            return text.strip()
        except Exception as e:
            logger.error(f"Failed to parse PDF document: {e}")
            return ""

    @staticmethod
    def parse_file(file_bytes: bytes, filename: str) -> str:
        """Parses file based on filename extension."""
        if filename.lower().endswith(".pdf"):
            return DocumentParser.parse_pdf(file_bytes)
        else:
            try:
                return file_bytes.decode("utf-8")
            except Exception:
                return file_bytes.decode("latin-1", errors="ignore")

document_parser = DocumentParser()

import io
import fitz  # PyMuPDF
import docx
from app.core.exceptions import FileValidationException
from app.utils.text_utils import clean_extracted_text


class DocumentParserService:
    @staticmethod
    def extract_text_from_pdf(file_bytes: bytes) -> str:
        try:
            doc = fitz.open(stream=file_bytes, filetype="pdf")
            text_chunks = []
            for page in doc:
                text_chunks.append(page.get_text())
            doc.close()
            full_text = "\n".join(text_chunks)
            cleaned = clean_extracted_text(full_text)
            if not cleaned:
                raise FileValidationException("PDF file contains no readable text or is image-only")
            return cleaned
        except Exception as e:
            if isinstance(e, FileValidationException):
                raise e
            raise FileValidationException(f"Failed to parse PDF document: {str(e)}")

    @staticmethod
    def extract_text_from_docx(file_bytes: bytes) -> str:
        try:
            doc_file = io.BytesIO(file_bytes)
            document = docx.Document(doc_file)
            paragraphs = [p.text for p in document.paragraphs if p.text.strip()]
            full_text = "\n".join(paragraphs)
            cleaned = clean_extracted_text(full_text)
            if not cleaned:
                raise FileValidationException("DOCX file contains no text")
            return cleaned
        except Exception as e:
            if isinstance(e, FileValidationException):
                raise e
            raise FileValidationException(f"Failed to parse DOCX document: {str(e)}")

    @classmethod
    def parse_document(cls, filename: str, file_bytes: bytes) -> str:
        if filename.lower().endswith(".pdf"):
            return cls.extract_text_from_pdf(file_bytes)
        elif filename.lower().endswith(".docx"):
            return cls.extract_text_from_docx(file_bytes)
        else:
            raise FileValidationException("Unsupported document format")


document_parser = DocumentParserService()

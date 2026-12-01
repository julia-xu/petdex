import os
import uuid
from datetime import datetime, timedelta
from typing import Optional
from urllib.parse import unquote, urlparse
from azure.storage.blob import (
    BlobServiceClient,
    generate_blob_sas,
    BlobSasPermissions
)
from dotenv import load_dotenv

load_dotenv()

connection_string = os.getenv("AZURE_STORAGE_CONNECTION_STRING")
container_name = os.getenv("AZURE_STORAGE_CONTAINER")

blob_service_client = BlobServiceClient.from_connection_string(connection_string)

def get_account_name_and_key():
    parts = dict(p.split("=", 1) for p in connection_string.split(";") if "=" in p)
    return parts.get("AccountName"), parts.get("AccountKey")

def create_container_if_not_exists():
    try:
        blob_service_client.create_container(container_name)
    except Exception:
        pass

def blob_name_from_url(blob_url: str) -> str:
    path = unquote(urlparse(blob_url).path).lstrip("/")
    prefix = f"{container_name}/"
    if path.startswith(prefix):
        return path[len(prefix):]
    return path.split("/", 1)[-1]

def canonical_photo_url(blob_name: str) -> str:
    account_name, _ = get_account_name_and_key()
    return f"https://{account_name}.blob.core.windows.net/{container_name}/{blob_name}"

def fresh_photo_url(photo_url: Optional[str]) -> Optional[str]:
    """Return a read link that lasts 24 hours. Safe to call on every page load."""
    if not photo_url:
        return photo_url

    account_name, account_key = get_account_name_and_key()
    stored = photo_url.split("?")[0]
    expected_prefix = f"https://{account_name}.blob.core.windows.net/{container_name}/"
    if not stored.startswith(expected_prefix):
        return photo_url

    blob_name = blob_name_from_url(photo_url)
    sas_token = generate_blob_sas(
        account_name=account_name,
        container_name=container_name,
        blob_name=blob_name,
        account_key=account_key,
        permission=BlobSasPermissions(read=True),
        expiry=datetime.utcnow() + timedelta(hours=24)
    )
    return f"{canonical_photo_url(blob_name)}?{sas_token}"

def upload_photo(file_bytes: bytes, file_extension: str = "jpg") -> str:
    create_container_if_not_exists()

    blob_name = f"{uuid.uuid4()}.{file_extension}"

    blob_client = blob_service_client.get_blob_client(
        container=container_name,
        blob=blob_name
    )

    blob_client.upload_blob(file_bytes)
    return canonical_photo_url(blob_name)

def delete_photo(blob_url: str):
    try:
        blob_name = blob_name_from_url(blob_url)
        blob_client = blob_service_client.get_blob_client(
            container=container_name,
            blob=blob_name
        )
        blob_client.delete_blob()
    except Exception:
        pass
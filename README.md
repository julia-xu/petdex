# PetDex

A personal field guide for real animals. Snap a photo, and PetDex checks that a pet is in the frame, names it, and files the catch with a personality, a fun fact, and a rarity.

## What it does

- Upload a photo from the camera roll or the camera.
- Photos with no animal are discarded.
- A catch saves the original photo, a 48-pixel sprite cut from the corner background, and a dex entry: name, species, description, personality, fun fact, and rarity (Common, Uncommon, Rare, or Legendary).
- The home book lists every catch, newest first. An entry shows the sprite, the original photo, and the write-up. Pets can be deleted.
- The Collection page is a placeholder.

## Tech

- Frontend: React 19, TypeScript, Vite, React Router, and Axios.
- Backend: FastAPI and Uvicorn, with Pydantic models. Pillow builds the sprite.
- Photos and pet records live in Azure. There is no login; catches are stored as `anonymous`.

## Hookups

| Service | Role | Config |
| --- | --- | --- |
| Azure AI Vision | Tags, caption, and objects. Rejects photos that are not an animal. | `AZURE_VISION_ENDPOINT`, `AZURE_VISION_KEY` |
| Azure OpenAI | Writes the name, personality, fun fact, and rarity from those tags. | `AZURE_OPENAI_ENDPOINT`, `AZURE_OPENAI_KEY`, `AZURE_OPENAI_DEPLOYMENT` |
| Azure Blob Storage | Stores the photo and the sprite PNG. The API hands the browser a 24-hour read link. | `AZURE_STORAGE_CONNECTION_STRING`, `AZURE_STORAGE_CONTAINER` |
| Azure Cosmos DB | Stores each pet, partitioned by `/species`. | `COSMOS_CONNECTION_STRING`, `COSMOS_DATABASE`, `COSMOS_CONTAINER` |

The frontend on port 5173 calls the API at `http://localhost:8000`.

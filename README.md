# LearnHub (Demo)

Features:
- Provide YouTube videos per coding language (stored in MongoDB)
- Allow users to select coding languages easily
- Maintain particular videos per language via the videos collection (API to add/update)
- Store user data in MongoDB (plain text passwords for demo only)
- Folder structure: backend routes/models/config + frontend public

## Setup
1. Install dependencies: `npm install`
2. Start MongoDB locally (default URI mongodb://127.0.0.1:27017)
3. Start server: `node server.js`
4. Open http://localhost:1800

## Notes
- This demo stores passwords in plain text (insecure). For production, use bcrypt hashing.
- You can update videos for a language using POST /api/videos/:lang with JSON body `{ "videos": ["id1","id2"] }`.

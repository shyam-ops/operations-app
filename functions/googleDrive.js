import { authenticate } from "@google-cloud/local-auth";
import fs from "fs";
import { google } from "googleapis";

const localAuthClient = await authenticate({
  keyfilePath: "./functions/credentials.json",
  scopes: ["https://www.googleapis.com/auth/drive"],
});

const { token } = await localAuthClient.getAccessToken();

const oauth2Client = new google.auth.OAuth2();
oauth2Client.setCredentials({ access_token: token });

const drive = google.drive({
  version: "v3",
  auth: oauth2Client,
});

console.log("Google Drive connected");

// const response = await drive.files.list({
//   q: "name = 'operations-app-images' and mimeType = 'application/vnd.google-apps.folder' and trashed = false",
//   fields: "files(id, name)",
// });

// console.log(response.data.files);
// const folderId = response.data.files[0].id;
const folderId = "1adT1Aj8OhefxUxnD7bT05HqkP_BxURzV";

const uploadResponse = await drive.files.create({
  requestBody: {
    name: "test-image.png",
    parents: [folderId],
  },
  media: {
    mimeType: "image/png",
    body: fs.createReadStream("./assets/images/bikes/icon.png"),
  },
  fields: "id, name",
});

console.log("Image uploaded:");
console.log(uploadResponse.data);

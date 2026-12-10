import { authenticate } from "@google-cloud/local-auth";
import fs from "fs";
import { google } from "googleapis";

const auth = await authenticate({
  keyfilePath: "./functions/credentials.json",
  scopes: ["https://www.googleapis.com/auth/drive"],
});

const { token } = await auth.getAccessToken();

const oauth2Client = new google.auth.OAuth2();

oauth2Client.setCredentials({
  access_token: token,
});

const drive = google.drive({
  version: "v3",
  auth: oauth2Client,
});

async function downloadImage() {
  const folderId = "1adT1Aj8OhefxUxnD7bT05HqkP_BxURzV";

  const response = await drive.files.list({
    q: `'${folderId}' in parents and name = 'test-image.png' and trashed = false`,
    fields: "files(id, name)",
  });
  const file = response.data.files[0];

  if (!file) {
    throw new Error("Image not found in Google Drive");
  }

  console.log("Found image:", file.name);

  const destination = fs.createWriteStream("./assets/images/icons/icon.png");

  const downloadResponse = await drive.files.get(
    {
      fileId: file.id,
      alt: "media",
    },
    {
      responseType: "stream",
    },
  );

  downloadResponse.data
    .on("end", () => {
      console.log("Image downloaded successfully");
    })
    .on("error", (error) => {
      console.error("Download error:", error);
    })
    .pipe(destination);
}

downloadImage();

import { authenticate } from "@google-cloud/local-auth";
import express from "express";
import fs from "fs";
import { google } from "googleapis";
import multer from "multer";

const app = express();

const upload = multer({
  dest: "functions/uploads/",
});

app.use(express.json());

// Google Drive authentication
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

console.log("Google Drive connected");

// Home route
app.get("/", (req, res) => {
  res.send("Operations App server is running");
});

// Upload route
app.post("/upload", upload.single("image"), async (req, res) => {
  try {
    console.log("Image received:", req.file);

    const folderId = "1adT1Aj8OhefxUxnD7bT05HqkP_BxURzV";

    const existingFiles = await drive.files.list({
      q: `'${folderId}' in parents and name = 'icon.png' and trashed = false`,
      fields: "files(id, name)",
    });

    for (const file of existingFiles.data.files) {
      await drive.files.delete({
        fileId: file.id,
      });

      console.log("Old icon.png deleted:", file.id);
    }
    const uploadResponse = await drive.files.create({
      requestBody: {
        name: "icon.png",
        parents: [folderId],
      },

      media: {
        mimeType: req.file.mimetype,
        body: fs.createReadStream(req.file.path),
      },

      fields: "id, name",
    });

    const fileId = uploadResponse.data.id;
    const destination = fs.createWriteStream("./assets/images/icons/icon.png");
    const downloadResponse = await drive.files.get(
      {
        fileId: fileId,
        alt: "media",
      },
      {
        responseType: "stream",
      },
    );

    downloadResponse.data
      .on("error", (error) => {
        console.error("Download error:", error);
        res.status(500).json({
          message: "Download failed",
        });
      })
      .pipe(destination); // .pipe(destination) means "Send the downloaded data to the destination."

    destination.on("finish", () => {
      console.log("New icon.png downloaded successfully");
      res.json({ message: "Image uploaded" });
    });
    console.log("Uploaded to Google Drive:");
    console.log(uploadResponse.data);
  } catch (error) {
    console.error("Google Drive upload error:", error);

    res.status(500).json({
      message: "Google Drive upload failed",
    });
  }
});

app.listen(3000, "0.0.0.0", () => {
  console.log("Server running on port 3000");
});

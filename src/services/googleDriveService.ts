/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface GoogleDriveFile {
  id: string;
  name: string;
  mimeType: string;
  webViewLink?: string;
  createdTime?: string;
}

export async function uploadJsonToGoogleDrive(
  accessToken: string,
  fileName: string,
  data: object
): Promise<GoogleDriveFile> {
  const metadata = {
    name: fileName,
    mimeType: 'application/json',
  };

  const fileContent = JSON.stringify(data, null, 2);
  const form = new FormData();
  form.append(
    'metadata',
    new Blob([JSON.stringify(metadata)], { type: 'application/json' })
  );
  form.append('file', new Blob([fileContent], { type: 'application/json' }));

  const response = await fetch(
    'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      body: form,
    }
  );

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Google Drive upload failed: ${errText}`);
  }

  return response.json();
}

export async function listGoogleDriveFiles(
  accessToken: string
): Promise<GoogleDriveFile[]> {
  const response = await fetch(
    "https://www.googleapis.com/drive/v3/files?q=name contains 'eventsaathi' and trashed=false&fields=files(id,name,mimeType,webViewLink,createdTime)",
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Failed to list Google Drive files: ${errText}`);
  }

  const data = await response.json();
  return data.files || [];
}

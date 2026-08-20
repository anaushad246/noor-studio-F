import api from "./axios";

/**
 * Uploads a local file to the backend storage endpoint.
 *
 * @param {File} file
 * @returns {Promise<{
 *   success: boolean,
 *   data: {
 *     imageUrl: string,
 *     publicId: string,
 *     width: number,
 *     height: number,
 *     format: string,
 *     bytes: number
 *   }
 * }>}
 */
export async function uploadMedia(file) {
    const formData = new FormData();
    formData.append("file", file);

    const response = await api.post("/media/upload", formData, {
        headers: {
            "Content-Type": "multipart/form-data"
        }
    });
    return response.data;
}

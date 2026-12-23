import { v2 as cloudinary } from 'cloudinary'
import { BadRequestError } from './errors/appError'

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME!,
  api_key: process.env.CLOUDINARY_API_KEY!,
  api_secret: process.env.CLOUDINARY_API_SECRET!,
})
export async function testCloudinaryConnection() {
  try {
    const result = await cloudinary.api.ping()

    console.log("CLOUDINARY PING:", result)

    return result
  } catch (error) {
    console.error("CLOUDINARY PING ERROR:", error)
    throw error
  }
}

export async function testCloudinaryUpload() {
  const buffer = Buffer.from(
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+j7V8AAAAASUVORK5CYII=",
    "base64"
  )

  return new Promise((resolve, reject) => {
    cloudinary.uploader.upload_stream(
      {
        folder: "users",
        resource_type: "image",
        public_id: "connection-test",
        overwrite: true,
      },
      (error, result) => {
        if (error || !result) {
          console.error("CLOUDINARY ERROR:", {
            message: error?.message,
            http_code: error?.http_code,
            name: error?.name,
            error: error?.error,
            response: error?.response,
            headers: error?.response?.headers,
          })

          return reject(error ?? new Error("Cloudinary upload failed"))
        }

        resolve({
          url: result.secure_url,
          publicId: result.public_id,
        })
      }
    ).end(buffer)
  })
}

export type UploadResult = {
  url: string
  publicId: string
}

type UploadOptions = {
  folder: string
  maxSize: number
  allowedMimeTypes: string[]
  resourceType: 'image' | 'raw'
}

export async function uploadFile(
  file: File,
  options: UploadOptions
): Promise<UploadResult> {

  if (file.size > options.maxSize) {
    throw new BadRequestError("El archivo supera el tamaño máximo permitido")
  }

  if (!options.allowedMimeTypes.includes(file.type)) {
    throw new BadRequestError("El tipo de archivo no está permitido")
  }

  const buffer = Buffer.from(await file.arrayBuffer())

  const publicId = options.resourceType === "raw"
    ? file.name
    : undefined

  console.log("CLOUDINARY CONFIG:", {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME,
    apiKeyExists: !!process.env.CLOUDINARY_API_KEY,
    apiSecretExists: !!process.env.CLOUDINARY_API_SECRET,
    apiKeyLength: process.env.CLOUDINARY_API_KEY?.length,
    apiSecretLength: process.env.CLOUDINARY_API_SECRET?.length,
  })

  return new Promise((resolve, reject) => {
    cloudinary.uploader.upload_stream(
      {
        folder: options.folder,
        resource_type: options.resourceType,
        ...(publicId && { public_id: publicId }),
      },
      (error, result) => {
        if (error || !result) {
          console.error("CLOUDINARY ERROR:", {
            message: error?.message,
            http_code: error?.http_code,
            name: error?.name,
            error: error?.error,
          })
          return reject(error ?? new Error('Cloudinary upload failed'))
        }

        resolve({
          url: result.secure_url,
          publicId: result.public_id,

        })
        console.log({
          url: result.secure_url,
          publicId: result.public_id,
          originalName: file.name
        })
      }
    ).end(buffer)

  })
}

export async function deleteFile(
  publicId: string,
  resourceType: 'image' | 'raw'
): Promise<void> {
  await cloudinary.uploader.destroy(publicId, {
    resource_type: resourceType,
  })
}
import { Injectable } from '@nestjs/common';
import { v2 as cloudinary, UploadApiResponse } from 'cloudinary';
import * as toStream from 'buffer-to-stream';

@Injectable()
export class FilesRepository {
  async uploadImage(file: Express.Multer.File): Promise<UploadApiResponse> {
    return new Promise((resolve, reject) => {
      const upload = cloudinary.uploader.upload_stream(
        { resource_type: 'auto' },
        (error, result) => {
          if (error) {
            reject(error);
          } else {
            resolve(result!);
          }
        },
      );

      toStream(file.buffer).pipe(upload);
    });
  }
}

// @Injectable()
// export class FilesRepository {
//   async uploadImage(file: Express.Multer.File): Promise<UploadApiResponse> {
//     const upload = cloudinary.uploader.upload_stream(
//       { resource_type: 'auto' }
//     );

//     toStream(file.buffer).pipe(upload);

//     return await new Promise((resolve, reject) => {
//       upload.on('result', (result) => {
//         resolve(result);
//       });

//       upload.on('error', (error) => {
//         reject(error);
//       });
//     });
//   }
// }

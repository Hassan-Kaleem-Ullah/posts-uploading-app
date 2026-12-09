const ImageKit = require("@imagekit/nodejs");

const client = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

async function uploadFile(file) {

  const response = await client.files.upload({
    file,
    fileName: "image" + Date.now(),
    folder: 'test-posts/image'
  });

  return response;

}

module.exports = uploadFile;

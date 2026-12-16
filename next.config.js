// pdfkit reads its font files from disk, so it must stay outside the server bundle.
module.exports = { experimental: { serverComponentsExternalPackages: ['pdfkit'] } };

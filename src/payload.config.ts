import path from "node:path";
import { fileURLToPath } from "node:url";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { s3Storage } from "@payloadcms/storage-s3";
import { buildConfig } from "payload";
import sharp from "sharp";
import { Media } from "./collections/Media";
import { Partners } from "./collections/Partners";
import { Projects } from "./collections/Projects";
import { QuoteRequests } from "./collections/QuoteRequests";
import { Services } from "./collections/Services";
import { Users } from "./collections/Users";
import { Settings } from "./globals/Settings";
import { emailAdapter } from "./lib/email";

const dirname = path.dirname(fileURLToPath(import.meta.url));
const { S3_BUCKET, S3_ENDPOINT, S3_REGION, S3_ACCESS_KEY_ID, S3_SECRET_ACCESS_KEY } = process.env;

export default buildConfig({
  admin: {
    user: Users.slug,
    meta: { titleSuffix: " · G.BINGO Admin" },
    importMap: { baseDir: path.resolve(dirname) },
  },
  collections: [QuoteRequests, Services, Projects, Partners, Media, Users],
  globals: [Settings],
  secret: process.env.PAYLOAD_SECRET ?? "",
  typescript: { outputFile: path.resolve(dirname, "payload-types.ts") },
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL },
    migrationDir: path.resolve(dirname, "migrations"),
  }),
  sharp,
  email: emailAdapter(),
  plugins: [
    s3Storage({
      enabled: Boolean(S3_BUCKET),
      alwaysInsertFields: true,
      collections: { media: true },
      bucket: S3_BUCKET ?? "",
      config: {
        endpoint: S3_ENDPOINT,
        region: S3_REGION,
        forcePathStyle: true,
        credentials: { accessKeyId: S3_ACCESS_KEY_ID ?? "", secretAccessKey: S3_SECRET_ACCESS_KEY ?? "" },
      },
    }),
  ],
});

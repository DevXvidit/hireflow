import { Schema, model, type HydratedDocument, type InferSchemaType, type Types } from 'mongoose';

const bookmarkSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    job: { type: Schema.Types.ObjectId, ref: 'Job', required: true, index: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

bookmarkSchema.index({ user: 1, job: 1 }, { unique: true });
bookmarkSchema.index({ user: 1, createdAt: -1, _id: -1 });

export type BookmarkFields = InferSchemaType<typeof bookmarkSchema> & {
  user: Types.ObjectId;
  job: Types.ObjectId;
};
export type BookmarkDocument = HydratedDocument<BookmarkFields>;

export const Bookmark = model('Bookmark', bookmarkSchema);

import mongoose from 'mongoose';

const ContentDraftSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    type: { type: String, required: true },
    title: { type: String, required: true },
    plot: { type: String, required: true, default: '' },
    duration: { type: String, required: true, default: '' },
    genres: { type: [String], required: true, default: [] },
    cast: { type: Array, required: true, default: [] },
    seasons: { type: Array, required: true, default: [] },
    posterUrl: { type: String, required: false },
    thumbnailKey: { type: String, required: false },
    videoKey: { type: String, required: false },
    status: { type: String, required: true, default: 'draft' },
    createdAt: { type: String, required: true },
    updatedAt: { type: String, required: true },
  },
  {
    versionKey: false,
    timestamps: false,
    collection: 'content_drafts',
  },
);

export type ContentDraftDoc = mongoose.InferSchemaType<typeof ContentDraftSchema>;

export const ContentDraftModel =
  (mongoose.models.ContentDraft as mongoose.Model<ContentDraftDoc>) ||
  mongoose.model<ContentDraftDoc>('ContentDraft', ContentDraftSchema);

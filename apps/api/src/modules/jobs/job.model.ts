import { Schema, model, type HydratedDocument, type InferSchemaType, type Types } from 'mongoose';
import { CURRENCIES, JOB_CATEGORIES, JOB_TYPES } from '../../constants';

const salarySchema = new Schema(
  {
    min: { type: Number, required: true, min: 0 },
    max: { type: Number, required: true, min: 0 },
    currency: { type: String, enum: CURRENCIES, default: 'INR' },
  },
  { _id: false },
);

const jobSchema = new Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 100 },
    company: { type: String, required: true, trim: true, maxlength: 100 },
    description: { type: String, required: true, maxlength: 5000 },
    location: { type: String, required: true, trim: true, maxlength: 100 },
    type: { type: String, enum: JOB_TYPES, required: true },
    category: { type: String, enum: JOB_CATEGORIES, required: true },
    salary: { type: salarySchema, required: true },
    applyTo: { type: String, required: true, trim: true, maxlength: 200 },
    postedBy: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  },
  {
    timestamps: true,
    toJSON: {
      transform: (_doc, ret: Record<string, unknown>) => {
        ret.id = String(ret._id);
        delete ret._id;
        delete ret.__v;
        return ret;
      },
    },
  },
);

jobSchema.index({ createdAt: -1, _id: -1 });
jobSchema.index({ category: 1, createdAt: -1 });

export type JobFields = InferSchemaType<typeof jobSchema> & { postedBy: Types.ObjectId };
export type JobDocument = HydratedDocument<JobFields>;

export const Job = model('Job', jobSchema);

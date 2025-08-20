  import mongoose from 'mongoose';

  const snippetSchema = new mongoose.Schema({
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [100, 'Title cannot exceed 100 characters']
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, 'Description cannot exceed 500 characters']
    },
    codeCategory: {
      type: String,
      required: [true, 'Code category is required'],
      trim: true
    },
    codeContent: {
      type: String,
      required: [true, 'Code content is required']
    },
    tags: {
      type: [String],
      default: []
    },
    isPublic: {
      type: Boolean,
      default: false
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    }
  }, {
    timestamps: true,
    strict: true
  });

  // Create text index for search functionality
  snippetSchema.index(
    { title: 'text', description: 'text', codeContent: 'text', tags: 'text' },
    { name: 'text_search_index', weights: { title: 10, tags: 5, description: 3, codeContent: 1 } }
  );

  const Snippet = mongoose.model('Snippet', snippetSchema);

  export default Snippet;
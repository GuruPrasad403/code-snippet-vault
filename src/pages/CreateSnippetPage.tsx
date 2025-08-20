import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import { ArrowLeft, Save } from 'lucide-react';
import Input from '../components/common/Input';
import Textarea from '../components/common/Textarea';
import Select from '../components/common/Select';
import Button from '../components/common/Button';
import Toggle from '../components/common/Toggle';
import TagInput from '../components/common/TagInput';
import CodeEditor from '../components/common/CodeEditor';
import { createSnippet } from '../services/snippetService';
import { SnippetFormData } from '../types/Snippet';

const CODE_CATEGORIES = [
  { value: 'javascript', label: 'JavaScript' },
  { value: 'typescript', label: 'TypeScript' },
  { value: 'python', label: 'Python' },
  { value: 'java', label: 'Java' },
  { value: 'csharp', label: 'C#' },
  { value: 'cpp', label: 'C++' },
  { value: 'go', label: 'Go' },
  { value: 'rust', label: 'Rust' },
  { value: 'php', label: 'PHP' },
  { value: 'ruby', label: 'Ruby' },
  { value: 'swift', label: 'Swift' },
  { value: 'kotlin', label: 'Kotlin' },
  { value: 'html', label: 'HTML' },
  { value: 'css', label: 'CSS' },
  { value: 'sql', label: 'SQL' },
  { value: 'bash', label: 'Bash/Shell' },
  { value: 'powershell', label: 'PowerShell' },
  { value: 'markdown', label: 'Markdown' },
  { value: 'json', label: 'JSON' },
  { value: 'yaml', label: 'YAML' },
  { value: 'other', label: 'Other' },
];

const CreateSnippetPage: React.FC = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { control, register, handleSubmit, formState: { errors }, setValue, watch } = useForm<SnippetFormData>({
    defaultValues: {
      title: '',
      description: '',
      codeCategory: '',
      codeContent: '',
      tags: [],
      isPublic: false,
    },
  });

  const selectedCategory = watch('codeCategory');

  const onSubmit = async (data: SnippetFormData) => {
    try {
      setIsSubmitting(true);
      await createSnippet(data);
      toast.success('Snippet created successfully!');
      navigate('/dashboard');
    } catch (error) {
      console.error('Error creating snippet:', error);
      toast.error('Failed to create snippet');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back
        </button>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
          Create New Snippet
        </h1>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6">
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <Input
                label="Title"
                id="title"
                placeholder="Enter a descriptive title"
                error={errors.title?.message}
                {...register('title', {
                  required: 'Title is required',
                  maxLength: {
                    value: 100,
                    message: 'Title cannot exceed 100 characters',
                  },
                })}
              />

              <Controller
                name="codeCategory"
                control={control}
                rules={{ required: 'Code category is required' }}
                render={({ field }) => (
                  <Select
                    label="Code Category"
                    options={CODE_CATEGORIES}
                    error={errors.codeCategory?.message}
                    {...field}
                  />
                )}
              />

              <Textarea
                label="Description (optional)"
                id="description"
                placeholder="Add a description for your snippet"
                rows={3}
                error={errors.description?.message}
                {...register('description', {
                  maxLength: {
                    value: 500,
                    message: 'Description cannot exceed 500 characters',
                  },
                })}
              />

              <Controller
                name="tags"
                control={control}
                render={({ field: { onChange, value } }) => (
                  <TagInput
                    label="Tags (optional)"
                    placeholder="Add tags..."
                    value={value}
                    onChange={onChange}
                    maxTags={10}
                  />
                )}
              />

              <Controller
                name="isPublic"
                control={control}
                render={({ field: { onChange, value } }) => (
                  <div className="mt-6">
                    <Toggle
                      label="Make this snippet public"
                      checked={value}
                      onChange={onChange}
                      id="isPublic"
                    />
                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400 ml-12">
                      Public snippets can be viewed by anyone
                    </p>
                  </div>
                )}
              />
            </div>

            <div>
              <Controller
                name="codeContent"
                control={control}
                rules={{ required: 'Code content is required' }}
                render={({ field: { onChange, value } }) => (
                  <CodeEditor
                    label="Code Content"
                    value={value}
                    onChange={onChange}
                    language={selectedCategory || 'javascript'}
                    height="350px"
                    error={errors.codeContent?.message}
                  />
                )}
              />
            </div>
          </div>

          <div className="flex justify-end space-x-3 mt-6">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate('/dashboard')}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white\" xmlns="http://www.w3.org/2000/svg\" fill="none\" viewBox="0 0 24 24">
                    <circle className="opacity-25\" cx="12\" cy="12\" r="10\" stroke="currentColor\" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Saving...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  Save Snippet
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateSnippetPage;
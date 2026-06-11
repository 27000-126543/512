import { useState, useRef, useCallback } from 'react'
import { Upload, X, FileText, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface UploadFile {
  id: string
  file: File
  name: string
  size: number
  progress: number
  status: 'uploading' | 'success' | 'error'
  error?: string
}

interface FileUploadProps {
  accept?: string
  maxSize?: number
  multiple?: boolean
  onUpload?: (files: File[]) => Promise<void> | void
  className?: string
}

const formatFileSize = (bytes: number) => {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i]
}

const generateId = () => Math.random().toString(36).substring(2, 9)

export default function FileUpload({
  accept = '.xlsx,.xls,.csv',
  maxSize = 10 * 1024 * 1024,
  multiple = true,
  onUpload,
  className,
}: FileUploadProps) {
  const [files, setFiles] = useState<UploadFile[]>([])
  const [isDragging, setIsDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFiles = useCallback(
    async (fileList: FileList | File[]) => {
      const validFiles: File[] = []
      const newFiles: UploadFile[] = []

      Array.from(fileList).forEach((file) => {
        if (file.size > maxSize) {
          newFiles.push({
            id: generateId(),
            file,
            name: file.name,
            size: file.size,
            progress: 0,
            status: 'error',
            error: `文件超过 ${formatFileSize(maxSize)}`,
          })
        } else {
          validFiles.push(file)
          newFiles.push({
            id: generateId(),
            file,
            name: file.name,
            size: file.size,
            progress: 0,
            status: 'uploading',
          })
        }
      })

      setFiles((prev) => [...prev, ...newFiles])

      for (const f of newFiles.filter((nf) => nf.status === 'uploading')) {
        try {
          for (let i = 10; i <= 100; i += 30) {
            await new Promise((resolve) => setTimeout(resolve, 150))
            setFiles((prev) =>
              prev.map((item) => (item.id === f.id ? { ...item, progress: i } : item))
            )
          }

          if (onUpload) {
            await onUpload([f.file])
          }

          setFiles((prev) =>
            prev.map((item) => (item.id === f.id ? { ...item, progress: 100, status: 'success' } : item))
          )
        } catch (err) {
          setFiles((prev) =>
            prev.map((item) =>
              item.id === f.id ? { ...item, status: 'error', error: '上传失败' } : item
            )
          )
        }
      }
    },
    [maxSize, onUpload]
  )

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)
      if (e.dataTransfer.files.length > 0) {
        handleFiles(e.dataTransfer.files)
      }
    },
    [handleFiles]
  )

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files.length > 0) {
        handleFiles(e.target.files)
        e.target.value = ''
      }
    },
    [handleFiles]
  )

  const removeFile = useCallback((id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id))
  }, [])

  return (
    <div className={cn('w-full', className)}>
      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={cn(
          'flex min-h-48 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-8 text-center transition-all duration-200',
          isDragging
            ? 'border-teal-500 bg-teal-50'
            : 'border-slate-300 bg-slate-50 hover:border-teal-400 hover:bg-teal-50/50'
        )}
      >
        <div
          className={cn(
            'flex h-14 w-14 items-center justify-center rounded-full transition-colors',
            isDragging ? 'bg-teal-500 text-white' : 'bg-teal-100 text-teal-600'
          )}
        >
          <Upload className="h-7 w-7" />
        </div>
        <div className="mt-4">
          <p className="text-sm font-semibold text-slate-700">
            {isDragging ? '释放文件以上传' : '拖拽文件到此处，或点击选择'}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            支持 {accept} 格式，单个文件不超过 {formatFileSize(maxSize)}
          </p>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={handleInputChange}
          className="hidden"
        />
      </div>

      {files.length > 0 && (
        <div className="mt-4 space-y-2">
          {files.map((file) => (
            <div
              key={file.id}
              className={cn(
                'flex items-center gap-3 rounded-lg border p-3',
                file.status === 'error'
                  ? 'border-red-200 bg-red-50'
                  : file.status === 'success'
                    ? 'border-teal-200 bg-teal-50'
                    : 'border-slate-200 bg-white'
              )}
            >
              <div
                className={cn(
                  'flex h-10 w-10 shrink-0 items-center justify-center rounded-lg',
                  file.status === 'error'
                    ? 'bg-red-100 text-red-600'
                    : file.status === 'success'
                      ? 'bg-teal-100 text-teal-600'
                      : 'bg-slate-100 text-slate-600'
                )}
              >
                <FileText className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-slate-900">{file.name}</p>
                <div className="mt-1 flex items-center gap-2">
                  <span className="text-xs text-slate-500">{formatFileSize(file.size)}</span>
                  {file.status === 'uploading' && (
                    <div className="flex items-center gap-1.5 text-xs text-teal-600">
                      <Loader2 className="h-3 w-3 animate-spin" />
                      {file.progress}%
                    </div>
                  )}
                  {file.status === 'success' && (
                    <span className="flex items-center gap-1 text-xs text-teal-600">
                      <CheckCircle2 className="h-3 w-3" />
                      上传成功
                    </span>
                  )}
                  {file.status === 'error' && (
                    <span className="flex items-center gap-1 text-xs text-red-600">
                      <AlertCircle className="h-3 w-3" />
                      {file.error || '上传失败'}
                    </span>
                  )}
                </div>
                {file.status === 'uploading' && (
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-teal-500 transition-all duration-200"
                      style={{ width: `${file.progress}%` }}
                    />
                  </div>
                )}
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  removeFile(file.id)
                }}
                className="shrink-0 rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

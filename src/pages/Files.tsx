import React, { useState, useRef } from 'react';
import { Upload, FileText, Image, Video, Music, Archive, Trash2, Download, Eye } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/enhanced-card';
import { Button } from '@/components/ui/enhanced-button';
import { useToast } from '@/hooks/use-toast';

interface FileItem {
  id: string;
  name: string;
  size: number;
  type: string;
  uploadDate: Date;
  file: File;
}

const Files: React.FC = () => {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const getFileIcon = (type: string) => {
    if (type.startsWith('image/')) return Image;
    if (type.startsWith('video/')) return Video;
    if (type.startsWith('audio/')) return Music;
    if (type.includes('zip') || type.includes('rar')) return Archive;
    return FileText;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFiles = event.target.files;
    if (!uploadedFiles || uploadedFiles.length === 0) return;

    setIsUploading(true);

    // Simulate upload delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    const newFiles: FileItem[] = Array.from(uploadedFiles).map((file, index) => ({
      id: Date.now().toString() + index,
      name: file.name,
      size: file.size,
      type: file.type,
      uploadDate: new Date(),
      file: file
    }));

    setFiles(prev => [...prev, ...newFiles]);
    
    toast({
      title: "Files uploaded successfully!",
      description: `${newFiles.length} file(s) have been added to your storage.`,
    });

    setIsUploading(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDeleteFile = (id: string) => {
    setFiles(prev => prev.filter(file => file.id !== id));
    toast({
      title: "File deleted",
      description: "The file has been removed from your storage.",
    });
  };

  const handleViewFile = (file: FileItem) => {
    if (file.type.startsWith('image/')) {
      const url = URL.createObjectURL(file.file);
      window.open(url, '_blank');
    } else {
      toast({
        title: "Preview not available",
        description: "Preview is only available for image files in this demo.",
      });
    }
  };

  const handleDownloadFile = (file: FileItem) => {
    const url = URL.createObjectURL(file.file);
    const a = document.createElement('a');
    a.href = url;
    a.download = file.name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast({
      title: "Download started",
      description: `${file.name} is being downloaded.`,
    });
  };

  const totalSize = files.reduce((sum, file) => sum + file.size, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold text-foreground">My Files</h1>
        <p className="text-muted-foreground">
          Manage and organize your uploaded files
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card variant="glass" className="hover:shadow-glow transition-all duration-300">
          <CardContent className="flex items-center space-x-4 p-4">
            <div className="p-2 bg-primary/20 rounded-lg">
              <FileText className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-lg font-bold text-foreground">{files.length}</p>
              <p className="text-xs text-muted-foreground">Total Files</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="glass" className="hover:shadow-glow transition-all duration-300">
          <CardContent className="flex items-center space-x-4 p-4">
            <div className="p-2 bg-success/20 rounded-lg">
              <Archive className="w-6 h-6 text-success" />
            </div>
            <div>
              <p className="text-lg font-bold text-foreground">{formatFileSize(totalSize)}</p>
              <p className="text-xs text-muted-foreground">Storage Used</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="glass" className="hover:shadow-glow transition-all duration-300">
          <CardContent className="flex items-center space-x-4 p-4">
            <div className="p-2 bg-accent/20 rounded-lg">
              <Upload className="w-6 h-6 text-accent" />
            </div>
            <div>
              <p className="text-lg font-bold text-foreground">∞</p>
              <p className="text-xs text-muted-foreground">Storage Limit</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Upload Area */}
      <Card variant="glass" className="hover:shadow-glow transition-all duration-300">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="w-5 h-5" />
            Upload Files
          </CardTitle>
          <CardDescription>
            Upload any type of file to your secure storage
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div 
            className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-sm text-muted-foreground mb-4">
              Click to upload or drag and drop files here
            </p>
            <Button 
              variant="premium"
              disabled={isUploading}
            >
              {isUploading ? 'Uploading...' : 'Choose Files'}
            </Button>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            onChange={handleFileUpload}
            className="hidden"
          />
        </CardContent>
      </Card>

      {/* Files List */}
      {files.length > 0 ? (
        <Card variant="elevated">
          <CardHeader>
            <CardTitle>Your Files</CardTitle>
            <CardDescription>
              Manage your uploaded files
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {files.map((file) => {
                const FileIcon = getFileIcon(file.type);
                return (
                  <div 
                    key={file.id}
                    className="flex items-center justify-between p-4 bg-surface rounded-lg hover:bg-surface-hover transition-colors"
                  >
                    <div className="flex items-center space-x-4 flex-1 min-w-0">
                      <div className="p-2 bg-primary/20 rounded-lg">
                        <FileIcon className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">
                          {file.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {formatFileSize(file.size)} • {formatDate(file.uploadDate)}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleViewFile(file)}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDownloadFile(file)}
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteFile(file.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card variant="surface">
          <CardContent className="text-center py-12">
            <FileText className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No files uploaded yet</h3>
            <p className="text-muted-foreground mb-4">
              Upload your first file to get started with secure file management
            </p>
            <Button 
              variant="premium"
              onClick={() => fileInputRef.current?.click()}
            >
              Upload Files
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default Files;
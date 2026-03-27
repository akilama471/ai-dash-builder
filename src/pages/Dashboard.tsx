import React, { useState, useRef } from 'react';
import { Upload, Plus, FileText, Shield, Users, Activity } from 'lucide-react';
import { Button } from '@/components/ui/enhanced-button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/enhanced-card';
import { useToast } from '@/hooks/use-toast';

const Dashboard: React.FC = () => {
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const stats = [
    {
      title: "Total Files",
      value: uploadedFiles.length.toString(),
      icon: FileText,
      change: "+12%",
      changeType: "increase" as const
    },
    {
      title: "Encrypted Files",
      value: Math.floor(uploadedFiles.length * 0.7).toString(),
      icon: Shield,
      change: "+8%",
      changeType: "increase" as const
    },
    {
      title: "Active Users",
      value: "1",
      icon: Users,
      change: "0%",
      changeType: "neutral" as const
    },
    {
      title: "System Status",
      value: "Online",
      icon: Activity,
      change: "100%",
      changeType: "increase" as const
    }
  ];

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);

    // Simulate upload delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    const fileArray = Array.from(files);
    setUploadedFiles(prev => [...prev, ...fileArray]);
    
    toast({
      title: "Files uploaded successfully!",
      description: `${fileArray.length} file(s) have been saved to your dashboard.`,
    });

    setIsUploading(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleAddEncryption = () => {
    toast({
      title: "Encryption Module",
      description: "Opening encryption configuration...",
    });
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome to your secure file management system
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Card key={index} variant="elevated" className="hover:shadow-glow transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
              <p className={`text-xs ${
                stat.changeType === 'increase' ? 'text-success' : 'text-muted-foreground'
              }`}>
                {stat.change} from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Actions */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* File Upload */}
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
          <CardContent className="space-y-4">
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors">
              <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-sm text-muted-foreground mb-4">
                Click to upload or drag and drop files here
              </p>
              <Button 
                variant="premium"
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploading}
                className="w-full"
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

        {/* Encryption */}
        <Card variant="glass" className="hover:shadow-glow transition-all duration-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Encryption Manager
            </CardTitle>
            <CardDescription>
              Add new encryption protocols and manage security
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-6 bg-gradient-glow rounded-lg border border-primary/20">
              <Shield className="mx-auto h-12 w-12 text-primary mb-4" />
              <p className="text-sm text-muted-foreground text-center mb-4">
                Configure advanced encryption settings
              </p>
              <Button 
                variant="premium"
                onClick={handleAddEncryption}
                className="w-full"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add New Encryption
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Files */}
      {uploadedFiles.length > 0 && (
        <Card variant="elevated">
          <CardHeader>
            <CardTitle>Recent Files</CardTitle>
            <CardDescription>
              Your recently uploaded files
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {uploadedFiles.slice(-5).reverse().map((file, index) => (
                <div 
                  key={index}
                  className="flex items-center justify-between p-3 bg-surface rounded-lg hover:bg-surface-hover transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <FileText className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-sm font-medium text-foreground">{file.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {formatFileSize(file.size)} • {file.type || 'Unknown type'}
                      </p>
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Just now
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default Dashboard;
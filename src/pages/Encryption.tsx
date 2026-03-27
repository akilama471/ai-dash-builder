import React, { useState } from 'react';
import { Shield, Lock, Unlock, Key, FileText } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/enhanced-card';
import { Button } from '@/components/ui/enhanced-button';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

const Encryption: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [isEncrypted, setIsEncrypted] = useState(false);
  const { toast } = useToast();

  // Simple Caesar cipher for demo purposes
  const caesarCipher = (text: string, shift: number = 3) => {
    return text.replace(/[a-zA-Z]/g, (char) => {
      const start = char <= 'Z' ? 65 : 97;
      return String.fromCharCode(((char.charCodeAt(0) - start + shift) % 26) + start);
    });
  };

  const handleEncrypt = () => {
    if (!inputText.trim()) {
      toast({
        title: "Input required",
        description: "Please enter some text to encrypt.",
        variant: "destructive",
      });
      return;
    }

    const encrypted = caesarCipher(inputText, 3);
    setOutputText(encrypted);
    setIsEncrypted(true);
    
    toast({
      title: "Text encrypted successfully!",
      description: "Your text has been encrypted using Caesar cipher.",
    });
  };

  const handleDecrypt = () => {
    if (!inputText.trim()) {
      toast({
        title: "Input required",
        description: "Please enter some text to decrypt.",
        variant: "destructive",
      });
      return;
    }

    const decrypted = caesarCipher(inputText, -3);
    setOutputText(decrypted);
    setIsEncrypted(false);
    
    toast({
      title: "Text decrypted successfully!",
      description: "Your text has been decrypted.",
    });
  };

  const handleClear = () => {
    setInputText('');
    setOutputText('');
    setIsEncrypted(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold text-foreground">Encryption / Decryption</h1>
        <p className="text-muted-foreground">
          Secure your data with advanced encryption algorithms
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card variant="glass" className="hover:shadow-glow transition-all duration-300">
          <CardContent className="flex items-center space-x-4 p-4">
            <div className="p-2 bg-primary/20 rounded-lg">
              <Lock className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">Encryption Algorithm</p>
              <p className="text-xs text-muted-foreground">Caesar Cipher (Demo)</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="glass" className="hover:shadow-glow transition-all duration-300">
          <CardContent className="flex items-center space-x-4 p-4">
            <div className="p-2 bg-success/20 rounded-lg">
              <Key className="w-6 h-6 text-success" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">Security Level</p>
              <p className="text-xs text-muted-foreground">Demo Level</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="glass" className="hover:shadow-glow transition-all duration-300">
          <CardContent className="flex items-center space-x-4 p-4">
            <div className="p-2 bg-accent/20 rounded-lg">
              <FileText className="w-6 h-6 text-accent" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">Processed Items</p>
              <p className="text-xs text-muted-foreground">Text Encryption</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Encryption Interface */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Input */}
        <Card variant="glass" className="hover:shadow-glow transition-all duration-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Input Text
            </CardTitle>
            <CardDescription>
              Enter the text you want to encrypt or decrypt
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              placeholder="Enter your text here..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="min-h-[200px] bg-surface border-border/50 focus:border-primary resize-none"
            />
            
            <div className="flex gap-2">
              <Button 
                variant="premium" 
                onClick={handleEncrypt}
                className="flex-1"
                disabled={!inputText.trim()}
              >
                <Lock className="w-4 h-4 mr-2" />
                Encrypt
              </Button>
              
              <Button 
                variant="secondary" 
                onClick={handleDecrypt}
                className="flex-1"
                disabled={!inputText.trim()}
              >
                <Unlock className="w-4 h-4 mr-2" />
                Decrypt
              </Button>
              
              <Button 
                variant="outline" 
                onClick={handleClear}
              >
                Clear
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Output */}
        <Card variant="glass" className="hover:shadow-glow transition-all duration-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Output Result
            </CardTitle>
            <CardDescription>
              {isEncrypted ? 'Encrypted' : 'Decrypted'} text will appear here
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="min-h-[200px] p-4 bg-surface border border-border/50 rounded-lg">
              {outputText ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 mb-3">
                    {isEncrypted ? (
                      <div className="flex items-center gap-2 text-primary">
                        <Lock className="w-4 h-4" />
                        <span className="text-sm font-medium">Encrypted</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-success">
                        <Unlock className="w-4 h-4" />
                        <span className="text-sm font-medium">Decrypted</span>
                      </div>
                    )}
                  </div>
                  <p className="text-foreground font-mono text-sm break-all">
                    {outputText}
                  </p>
                </div>
              ) : (
                <div className="flex items-center justify-center h-full text-muted-foreground">
                  <div className="text-center">
                    <Shield className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p className="text-sm">Result will appear here</p>
                  </div>
                </div>
              )}
            </div>

            {outputText && (
              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => {
                  navigator.clipboard.writeText(outputText);
                  toast({
                    title: "Copied to clipboard",
                    description: "The result has been copied to your clipboard.",
                  });
                }}
              >
                Copy to Clipboard
              </Button>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Info Card */}
      <Card variant="surface">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Key className="w-5 h-5" />
            About This Demo
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            This encryption demo uses a simple Caesar cipher for demonstration purposes. 
            In a production environment, you would use stronger encryption algorithms like AES-256, 
            RSA, or other industry-standard encryption methods for securing sensitive data.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default Encryption;

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Upload, FileText, Link, ArrowRight } from 'lucide-react';

const ContentUpload = () => {
  const navigate = useNavigate();
  const [text, setText] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [url, setUrl] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };
  
  const handleContinue = () => {
    setIsUploading(true);
    
    // In a real app, we'd upload the content to the backend
    // For demo purposes, we'll simulate a delay and then navigate
    setTimeout(() => {
      setIsUploading(false);
      
      // Pass the content type and data to the game page
      let contentData;
      if (text) {
        contentData = { type: 'text', content: text };
      } else if (file) {
        contentData = { type: 'file', content: file.name };
      } else if (url) {
        contentData = { type: 'url', content: url };
      }
      
      navigate('/game', { state: { contentData } });
    }, 1500);
  };
  
  const isFormValid = () => {
    return (text.length > 0) || file !== null || (url.length > 0);
  };
  
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 bg-gradient-to-b from-primary/10 to-background py-12">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl">
            <h1 className="mb-6 text-center text-3xl font-bold">Upload Content</h1>
            <p className="mb-8 text-center text-muted-foreground">
              Upload your content and our AI will transform it into an interactive learning game.
            </p>
            
            <Tabs defaultValue="text" className="mb-8">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="text" className="gap-2">
                  <FileText className="h-4 w-4" />
                  Text
                </TabsTrigger>
                <TabsTrigger value="file" className="gap-2">
                  <Upload className="h-4 w-4" />
                  File
                </TabsTrigger>
                <TabsTrigger value="url" className="gap-2">
                  <Link className="h-4 w-4" />
                  URL
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="text" className="mt-4">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="text-content">Paste your text content</Label>
                    <Textarea
                      id="text-content"
                      placeholder="Enter or paste your text content here..."
                      value={text}
                      onChange={(e) => setText(e.target.value)}
                      className="min-h-40"
                    />
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="file" className="mt-4">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="file-upload">Upload a file (PDF, DOCX, TXT)</Label>
                    <div className="flex h-40 cursor-pointer flex-col items-center justify-center rounded-md border border-dashed border-border bg-muted/50 px-6 py-10 text-center">
                      <Upload className="mb-4 h-10 w-10 text-muted-foreground" />
                      <div className="space-y-1 text-sm">
                        <p className="text-muted-foreground">
                          {file ? file.name : 'Drag and drop or click to upload'}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          PDF, DOCX, TXT up to 10MB
                        </p>
                      </div>
                      <input
                        id="file-upload"
                        type="file"
                        accept=".pdf,.docx,.txt"
                        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                        onChange={handleFileChange}
                      />
                    </div>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="url" className="mt-4">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="url-input">Enter a URL</Label>
                    <div className="flex items-center gap-2">
                      <input
                        id="url-input"
                        type="url"
                        placeholder="https://example.com/article"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      />
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
            
            <div className="flex justify-center">
              <Button 
                onClick={handleContinue} 
                disabled={!isFormValid() || isUploading}
                className="gap-2 px-8"
              >
                {isUploading ? 'Processing...' : 'Continue'}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ContentUpload;

'use client';

import * as React from 'react';
import { createPortal } from 'react-dom';
import html2canvas from 'html2canvas';
import { useToast } from '@/hooks/use-toast';
import { X } from 'lucide-react';
import { Button } from '../ui/button';

interface ScreenSelectorProps {
  onCapture: (imageDataUrl: string) => void;
  onClose: () => void;
}

export function ScreenSelector({ onCapture, onClose }: ScreenSelectorProps) {
  const [startPos, setStartPos] = React.useState<{ x: number; y: number } | null>(null);
  const [endPos, setEndPos] = React.useState<{ x: number; y: number } | null>(null);
  const [isDrawing, setIsDrawing] = React.useState(false);
  const { toast } = useToast();
  const selectorRef = React.useRef<HTMLDivElement>(null);
  const [isMounted, setIsMounted] = React.useState(false);

  React.useEffect(() => {
    setIsMounted(true);
    // Prevent body scrolling when overlay is active
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) return; // Only main button
    setIsDrawing(true);
    setStartPos({ x: e.clientX, y: e.clientY });
    setEndPos({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDrawing || !startPos) return;
    setEndPos({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = async (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDrawing || !startPos || !endPos) return;
    setIsDrawing(false);

    const x = Math.min(startPos.x, endPos.x);
    const y = Math.min(startPos.y, endPos.y);
    const width = Math.abs(startPos.x - endPos.x);
    const height = Math.abs(startPos.y - endPos.y);

    if (width < 20 || height < 20) {
      // Area too small, reset
      setStartPos(null);
      setEndPos(null);
      return;
    }

    try {
      if (selectorRef.current) {
        selectorRef.current.style.opacity = '0';
      }
      
      await new Promise(resolve => setTimeout(resolve, 50)); // small delay to allow UI to hide

      const canvas = await html2canvas(document.body, {
        x: window.scrollX + x,
        y: window.scrollY + y,
        width: width,
        height: height,
        useCORS: true,
        logging: false,
      });
      
      const dataUrl = canvas.toDataURL('image/png');
      onCapture(dataUrl);

    } catch (error) {
      console.error('Error capturing screen:', error);
      toast({
        variant: 'destructive',
        title: 'Capture Error',
        description: 'Could not capture the selected area. Please try again.',
      });
      onClose();
    }
  };
  
  const selectionBox = React.useMemo(() => {
    if (!startPos || !endPos) return null;
    const left = Math.min(startPos.x, endPos.x);
    const top = Math.min(startPos.y, endPos.y);
    const width = Math.abs(startPos.x - endPos.x);
    const height = Math.abs(startPos.y - endPos.y);
    
    return { left, top, width, height };
  }, [startPos, endPos]);

  const overlayContent = (
    <div
      ref={selectorRef}
      className="fixed inset-0 z-[200] cursor-crosshair"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
    >
        {/* Box shadow trick to create the inverted overlay */}
        {selectionBox && (
            <div
            className="absolute border-2 border-dashed border-primary bg-transparent"
            style={{
                left: selectionBox.left,
                top: selectionBox.top,
                width: selectionBox.width,
                height: selectionBox.height,
                boxShadow: '0 0 0 9999px rgba(0, 0, 0, 0.5)',
            }}
            />
        )}

      <div className="absolute top-4 right-4 flex items-center gap-4 text-white">
        <p className="text-sm font-medium hidden md:block bg-black/50 px-3 py-1 rounded-md">Click and drag to select an area</p>
        <Button 
            variant="ghost" 
            size="icon" 
            onClick={(e) => { e.stopPropagation(); onClose(); }} 
            className="rounded-full h-10 w-10 bg-black/30 hover:bg-black/50 text-white hover:text-white"
        >
          <X className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );

  if (!isMounted) {
    return null;
  }

  return createPortal(overlayContent, document.body);
}

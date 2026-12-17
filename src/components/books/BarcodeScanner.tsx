import { useEffect, useRef, useState } from 'react';
import { BrowserMultiFormatReader } from '@zxing/browser';
import { X, Camera, Loader2 } from 'lucide-react';
import { Button } from '../ui/Button';

interface BarcodeScannerProps {
  onScan: (isbn: string) => void;
  onClose: () => void;
}

export function BarcodeScanner({ onScan, onClose }: BarcodeScannerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const readerRef = useRef<BrowserMultiFormatReader | null>(null);

  useEffect(() => {
    const reader = new BrowserMultiFormatReader();
    readerRef.current = reader;

    const startScanning = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const devices = await BrowserMultiFormatReader.listVideoInputDevices();
        if (devices.length === 0) {
          setError('Nessuna fotocamera trovata');
          setIsLoading(false);
          return;
        }

        // Preferisci fotocamera posteriore (environment) su mobile
        const backCamera = devices.find((d: MediaDeviceInfo) =>
          d.label.toLowerCase().includes('back') || d.label.toLowerCase().includes('rear')
        );
        const deviceId = backCamera?.deviceId ?? devices[0].deviceId;

        if (!videoRef.current) return;

        await reader.decodeFromVideoDevice(
          deviceId,
          videoRef.current,
          (result, error) => {
            if (result) {
              const text = result.getText();
              // ISBN ha 10 o 13 cifre
              if (/^\d{10}(\d{3})?$/.test(text)) {
                onScan(text);
                // Scansione completata, ferma il reader
              }
            }
            if (error) {
              // Ignora errori di decodifica normali (nessun codice trovato nel frame)
            }
          }
        );

        setIsLoading(false);
      } catch (err) {
        console.error('Camera error:', err);
        setError('Impossibile accedere alla fotocamera');
        setIsLoading(false);
      }
    };

    startScanning();

    return () => {
      // Cleanup - ferma lo stream video
      if (videoRef.current?.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [onScan]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4">
      <div className="relative w-full max-w-lg">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-white">
            <Camera size={24} />
            <h2 className="text-lg font-semibold">Scannerizza ISBN</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Chiudi scanner"
          >
            <X size={20} />
          </button>
        </div>

        {/* Video preview */}
        <div className="relative aspect-[4/3] bg-gray-900 rounded-2xl overflow-hidden shadow-2xl">
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            autoPlay
            playsInline
            muted
          />

          {/* Overlay guida */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-64 h-32 border-4 border-white/50 rounded-xl shadow-lg">
              <div className="absolute -top-2 -left-2 w-8 h-8 border-t-4 border-l-4 border-white rounded-tl-xl" />
              <div className="absolute -top-2 -right-2 w-8 h-8 border-t-4 border-r-4 border-white rounded-tr-xl" />
              <div className="absolute -bottom-2 -left-2 w-8 h-8 border-b-4 border-l-4 border-white rounded-bl-xl" />
              <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-4 border-r-4 border-white rounded-br-xl" />
            </div>
          </div>

          {/* Loading overlay */}
          {isLoading && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60">
              <Loader2 size={40} className="text-white animate-spin mb-3" />
              <p className="text-white text-sm">Avvio fotocamera...</p>
            </div>
          )}

          {/* Error overlay */}
          {error && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 p-6">
              <p className="text-white text-center mb-4">{error}</p>
              <Button variant="secondary" onClick={onClose}>
                Chiudi
              </Button>
            </div>
          )}
        </div>

        {/* Istruzioni */}
        <div className="mt-4 p-4 bg-white/10 rounded-xl text-white text-sm text-center backdrop-blur-sm">
          <p className="font-medium mb-1">Inquadra il codice a barre ISBN</p>
          <p className="text-white/70 text-xs">
            Posiziona il codice nell'area evidenziata. La scansione avverrà automaticamente.
          </p>
        </div>
      </div>
    </div>
  );
}

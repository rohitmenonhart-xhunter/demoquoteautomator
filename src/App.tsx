import { useState } from 'react';
import { Camera, Check, Loader2, Scan, Database } from 'lucide-react';

type AppState = 'idle' | 'scanning' | 'detected' | 'details';

interface Product {
  id: string;
  name: string;
  family: string;
  modelCode: string;
  specifications: {
    power: string;
    lightSource: string;
    colorTemp: string;
    finish: string;
    dimensions: string;
  };
  confidence: number;
}

const mockProduct: Product = {
  id: '1',
  name: 'Apex Pendant Series',
  family: 'Contemporary Pendant',
  modelCode: 'APX-PD-3000',
  specifications: {
    power: '40W LED',
    lightSource: 'Integrated LED',
    colorTemp: '3000K Warm White',
    finish: 'Matte Black',
    dimensions: 'Ø300mm × H400mm',
  },
  confidence: 94.7,
};

function App() {
  const [appState, setAppState] = useState<AppState>('idle');
  const [product, setProduct] = useState<Product | null>(null);

  const handleScan = () => {
    setAppState('scanning');
    setTimeout(() => {
      setAppState('detected');
      setProduct(mockProduct);
      setTimeout(() => {
        setAppState('details');
      }, 1500);
    }, 2000);
  };

  const handleReset = () => {
    setAppState('idle');
    setProduct(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-900 rounded-2xl mb-4">
            <Scan className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-light text-slate-900 mb-2">LightScan</h1>
          <p className="text-slate-600 text-sm">Instant fixture recognition</p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          {appState === 'idle' && (
            <div className="aspect-[3/4] bg-slate-900 relative flex items-center justify-center">
              <div className="absolute inset-0 opacity-20">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-800 to-slate-900"></div>
              </div>
              <div className="relative z-10 text-center">
                <div className="w-32 h-32 mx-auto mb-6 rounded-full border-2 border-slate-500 border-dashed flex items-center justify-center">
                  <Camera className="w-12 h-12 text-slate-400" />
                </div>
                <p className="text-slate-400 text-sm mb-8">Point camera at light fixture</p>
                <button
                  onClick={handleScan}
                  className="px-8 py-3 bg-white text-slate-900 rounded-full font-medium hover:bg-slate-100 transition-colors"
                >
                  Start Scan
                </button>
              </div>
            </div>
          )}

          {appState === 'scanning' && (
            <div className="aspect-[3/4] bg-slate-900 relative flex items-center justify-center">
              <div className="absolute inset-0">
                <img
                  src="https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Light fixture"
                  className="w-full h-full object-cover opacity-70"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/50 to-slate-900/80"></div>

              <div className="relative z-10">
                <div className="w-64 h-64 mx-auto border-2 border-blue-400 rounded-lg animate-pulse">
                  <div className="absolute -top-1 -left-1 w-6 h-6 border-t-4 border-l-4 border-blue-400"></div>
                  <div className="absolute -top-1 -right-1 w-6 h-6 border-t-4 border-r-4 border-blue-400"></div>
                  <div className="absolute -bottom-1 -left-1 w-6 h-6 border-b-4 border-l-4 border-blue-400"></div>
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-4 border-r-4 border-blue-400"></div>
                </div>
                <div className="text-center mt-8">
                  <Loader2 className="w-8 h-8 text-blue-400 animate-spin mx-auto mb-3" />
                  <p className="text-white text-sm">Analyzing fixture...</p>
                </div>
              </div>
            </div>
          )}

          {appState === 'detected' && product && (
            <div className="aspect-[3/4] bg-slate-900 relative flex items-center justify-center">
              <div className="absolute inset-0">
                <img
                  src="https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Light fixture"
                  className="w-full h-full object-cover opacity-70"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/50 to-slate-900/80"></div>

              <div className="relative z-10">
                <div className="w-64 h-64 mx-auto border-2 border-green-400 rounded-lg">
                  <div className="absolute -top-1 -left-1 w-6 h-6 border-t-4 border-l-4 border-green-400"></div>
                  <div className="absolute -top-1 -right-1 w-6 h-6 border-t-4 border-r-4 border-green-400"></div>
                  <div className="absolute -bottom-1 -left-1 w-6 h-6 border-b-4 border-l-4 border-green-400"></div>
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-4 border-r-4 border-green-400"></div>
                </div>
                <div className="text-center mt-8">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-green-400 rounded-full mb-3">
                    <Check className="w-6 h-6 text-slate-900" />
                  </div>
                  <p className="text-white text-sm mb-1">Fixture detected</p>
                  <p className="text-green-400 text-xs">{product.confidence}% confidence</p>
                </div>
              </div>
            </div>
          )}

          {appState === 'details' && product && (
            <div className="aspect-[3/4] flex flex-col">
              <div className="h-48 bg-slate-900 relative">
                <img
                  src="https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Light fixture"
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute top-4 right-4 bg-green-500 text-white text-xs font-medium px-3 py-1.5 rounded-full">
                  {product.confidence}% Match
                </div>
              </div>

              <div className="flex-1 p-6 overflow-y-auto">
                <div className="mb-6">
                  <div className="inline-flex items-center gap-2 text-xs text-slate-500 mb-2">
                    <Database className="w-3.5 h-3.5" />
                    <span>{product.family}</span>
                  </div>
                  <h2 className="text-2xl font-light text-slate-900 mb-1">{product.name}</h2>
                  <p className="text-sm text-slate-600 font-mono">{product.modelCode}</p>
                </div>

                <div className="space-y-4">
                  <div className="border-t border-slate-100 pt-4">
                    <h3 className="text-xs font-medium text-slate-900 uppercase tracking-wide mb-3">
                      Specifications
                    </h3>
                    <dl className="space-y-2.5">
                      <div className="flex justify-between text-sm">
                        <dt className="text-slate-600">Power</dt>
                        <dd className="text-slate-900 font-medium">{product.specifications.power}</dd>
                      </div>
                      <div className="flex justify-between text-sm">
                        <dt className="text-slate-600">Light Source</dt>
                        <dd className="text-slate-900 font-medium">{product.specifications.lightSource}</dd>
                      </div>
                      <div className="flex justify-between text-sm">
                        <dt className="text-slate-600">Color Temp</dt>
                        <dd className="text-slate-900 font-medium">{product.specifications.colorTemp}</dd>
                      </div>
                      <div className="flex justify-between text-sm">
                        <dt className="text-slate-600">Finish</dt>
                        <dd className="text-slate-900 font-medium">{product.specifications.finish}</dd>
                      </div>
                      <div className="flex justify-between text-sm">
                        <dt className="text-slate-600">Dimensions</dt>
                        <dd className="text-slate-900 font-medium">{product.specifications.dimensions}</dd>
                      </div>
                    </dl>
                  </div>
                </div>

                <button
                  onClick={handleReset}
                  className="w-full mt-6 px-6 py-3 bg-slate-900 text-white rounded-xl font-medium hover:bg-slate-800 transition-colors"
                >
                  Scan Another
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="text-center mt-8">
          <p className="text-xs text-slate-500">
            Demo interface showcasing instant fixture recognition
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;

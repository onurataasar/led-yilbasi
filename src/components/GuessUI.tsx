'use client';

import { useGameStore } from '@/store/gameStore';
import { CONTESTANTS } from '@/core/config';
import { Trash2 } from 'lucide-react';

export default function GuessUI() {
  const { guesses, removeGuess, submitGuesses, editGuesses, isSubmitted, score } = useGameStore();

  const getContestantName = (id: string) => CONTESTANTS.find(c => c.id === id)?.name || 'Unknown';

  return (
    <div className="absolute top-0 left-0 w-full h-full pointer-events-none p-8 flex flex-col justify-between">
      <div className="pointer-events-auto bg-black/50 p-4 rounded-xl backdrop-blur-sm max-w-md">
        <h2 className="text-2xl font-bold text-white mb-4">Tahminleriniz</h2>
        <div className="space-y-2 max-h-[40vh] overflow-y-auto">
          {Object.entries(guesses).length === 0 ? (
            <p className="text-gray-300">Hediyeleşme tahminlerini yapmak için küreleri sürükleyip eşleştir!</p>
          ) : (
            Object.entries(guesses).map(([giverId, receiverId]) => (
              <div key={giverId} className="flex items-center justify-between bg-white/10 p-2 rounded">
                <span className="text-white text-sm">
                  {getContestantName(giverId)} <span className="text-primary">➔</span> {getContestantName(receiverId)}
                </span>
                {!isSubmitted && (
                  <button 
                    onClick={() => removeGuess(giverId)}
                    className="text-red-400 hover:text-red-300"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
            ))
          )}
        </div>
        
        {!isSubmitted ? (
            <div className="flex gap-2 mt-4">
                 <button
                    onClick={submitGuesses}
                    disabled={Object.keys(guesses).length === 0}
                    className="flex-1 bg-primary hover:bg-blue-600 text-white font-bold py-2 px-4 rounded disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                    Tahminleri Gönder
                </button>
                <button
                    onClick={() => {
                        if(confirm('Tüm tahminleri silmek istediğine emin misin?')) {
                            useGameStore.getState().reset();
                        }
                    }}
                    disabled={Object.keys(guesses).length === 0}
                    className="bg-red-500/20 hover:bg-red-500/40 text-red-200 font-bold py-2 px-4 rounded disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                    Sıfırla
                </button>
            </div>
        ) : (
            <div className="mt-4 p-4 bg-green-500/20 border border-green-500 rounded text-center">
                <p className="text-green-300 font-bold">Tahminler Gönderildi!</p>
                <p className="text-sm text-gray-300 mt-1">Sonuçlar Yılbaşında açıklanacak.</p>
                <button 
                    onClick={editGuesses}
                    className="mt-3 text-sm bg-white/10 hover:bg-white/20 text-white py-1 px-3 rounded transition-colors"
                >
                    Tahminleri Güncelle
                </button>
            </div>
        )}
      </div>

      <div className="pointer-events-auto self-end">
        <div className="bg-black/50 p-4 rounded-xl backdrop-blur-sm">
            <h3 className="text-white font-bold">Nasıl Oynanır?</h3>
            <ul className="text-sm text-gray-300 list-disc list-inside">
                <li>Bir kişiyi tut ve sürükle (Hediye Veren)</li>
                <li>Başka birinin üzerine bırak (Hediye Alan)</li>
                <li>Tüm eşleşmeleri tamamla!</li>
            </ul>
        </div>
      </div>
    </div>
  );
}

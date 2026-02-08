'use client';

import { useState, useRef } from 'react';
import { Sidebar } from '../components';

// Icons
const UploadIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <polyline points="17,8 12,3 7,8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <line x1="12" y1="3" x2="12" y2="15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const FileIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <polyline points="14,2 14,8 20,8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const CheckIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polyline points="20,6 9,17 4,12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const RefreshIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M23 4V10H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M1 20V14H7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M3.51 9C4.01717 7.56678 4.87913 6.2854 6.01547 5.27542C7.1518 4.26543 8.52547 3.55976 10.0083 3.22426C11.4911 2.88875 13.0348 2.93434 14.4952 3.35677C15.9556 3.77921 17.2853 4.56471 18.36 5.64L23 10M1 14L5.64 18.36C6.71475 19.4353 8.04437 20.2208 9.50481 20.6432C10.9652 21.0657 12.5089 21.1113 13.9917 20.7758C15.4745 20.4402 16.8482 19.7346 17.9845 18.7246C19.1209 17.7146 19.9828 16.4332 20.49 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

type UploadStatus = 'idle' | 'uploading' | 'success' | 'error';

export default function AtualizacaoPage() {
  const [file, setFile] = useState<File | null>(null);
  const [version, setVersion] = useState('');
  const [status, setStatus] = useState<UploadStatus>('idle');
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      // Validar extensão .bin
      if (!selectedFile.name.toLowerCase().endsWith('.bin')) {
        setMessage({ type: 'error', text: 'Por favor, selecione um arquivo .BIN válido' });
        return;
      }
      setFile(selectedFile);
      setMessage(null);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      if (!droppedFile.name.toLowerCase().endsWith('.bin')) {
        setMessage({ type: 'error', text: 'Por favor, selecione um arquivo .BIN válido' });
        return;
      }
      setFile(droppedFile);
      setMessage(null);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const simulateUpload = async () => {
    if (!file || !version.trim()) {
      setMessage({ type: 'error', text: 'Por favor, preencha todos os campos' });
      return;
    }

    // Validar formato da versão (ex: 1.0.0, v2.1.3, etc.)
    const versionRegex = /^v?\d+\.\d+(\.\d+)?$/;
    if (!versionRegex.test(version.trim())) {
      setMessage({ type: 'error', text: 'Formato de versão inválido. Use: 1.0.0 ou v1.0.0' });
      return;
    }

    setStatus('uploading');
    setProgress(0);
    setMessage(null);

    // Simular upload para S3
    const totalSteps = 10;
    for (let i = 1; i <= totalSteps; i++) {
      await new Promise(resolve => setTimeout(resolve, 300 + Math.random() * 200));
      setProgress((i / totalSteps) * 100);
    }

    // Simular sucesso (em produção, aqui seria a chamada real para a API/S3)
    setStatus('success');
    setMessage({ 
      type: 'success', 
      text: `Firmware v${version.replace('v', '')} enviado com sucesso para o S3!` 
    });
  };

  const resetForm = () => {
    setFile(null);
    setVersion('');
    setStatus('idle');
    setProgress(0);
    setMessage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const removeFile = () => {
    setFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="min-h-screen bg-[#fff8eb]">
      <Sidebar />

      <main className="ml-0 lg:ml-[130px] min-h-screen p-4 lg:p-6 pt-24 lg:pt-6">
        {/* Header */}
        <div className="mb-6 w-full">
          <div className="flex items-center gap-3 mb-2">
            <div className="text-[#ff6200]">
              <RefreshIcon />
            </div>
            <h1 className="text-[28px] lg:text-[32px] font-bold text-[#424242]">
              Atualização de Firmware
            </h1>
          </div>
          <p className="text-[#697077] text-[16px]">
            Envie novas versões de firmware para os dispositivos TermoSense
          </p>
        </div>

        {/* Upload Card */}
        <div className="bg-white rounded-[20px] p-6 lg:p-8 shadow-sm w-full max-w-5xl mx-auto">
          <h2 className="text-[20px] font-bold text-[#424242] mb-6">
            Upload de Firmware
          </h2>

          {/* File Drop Zone */}
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onClick={() => status === 'idle' && fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-[16px] p-8 text-center cursor-pointer transition-all duration-200 mb-6 ${
              file 
                ? 'border-[#ff6200] bg-orange-50' 
                : 'border-[#dde1e6] hover:border-[#ff6200] hover:bg-orange-50/50'
            } ${status !== 'idle' ? 'pointer-events-none opacity-60' : ''}`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".bin"
              onChange={handleFileChange}
              className="hidden"
            />

            {file ? (
              <div className="flex flex-col items-center gap-3">
                <div className="text-[#ff6200]">
                  <FileIcon />
                </div>
                <div>
                  <p className="text-[#424242] font-medium text-[16px]">{file.name}</p>
                  <p className="text-[#697077] text-[14px]">{formatFileSize(file.size)}</p>
                </div>
                {status === 'idle' && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFile();
                    }}
                    className="text-[#d11919] text-[14px] hover:underline"
                  >
                    Remover arquivo
                  </button>
                )}
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3">
                <div className="text-[#697077]">
                  <UploadIcon />
                </div>
                <div>
                  <p className="text-[#424242] font-medium text-[16px]">
                    Arraste o arquivo .BIN aqui
                  </p>
                  <p className="text-[#697077] text-[14px]">
                    ou clique para selecionar
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Version Input */}
          <div className="mb-6">
            <label htmlFor="version" className="block text-[#424242] font-medium mb-2">
              Versão do Firmware
            </label>
            <input
              type="text"
              id="version"
              value={version}
              onChange={(e) => setVersion(e.target.value)}
              placeholder="Ex: 1.0.0 ou v2.1.3"
              disabled={status !== 'idle'}
              className="w-full px-4 py-3 border border-[#dde1e6] rounded-[12px] text-[#424242] placeholder:text-[#a2a9b0] focus:outline-none focus:border-[#ff6200] focus:ring-2 focus:ring-[#ff6200]/20 transition-all disabled:bg-gray-100 disabled:cursor-not-allowed"
            />
          </div>

          {/* Progress Bar */}
          {status === 'uploading' && (
            <div className="mb-6">
              <div className="flex justify-between mb-2">
                <span className="text-[#697077] text-[14px]">Enviando para S3...</span>
                <span className="text-[#ff6200] font-medium text-[14px]">{Math.round(progress)}%</span>
              </div>
              <div className="w-full h-3 bg-[#dde1e6] rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-[#ff6200] to-[#ff8c00] rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {/* Success State */}
          {status === 'success' && (
            <div className="mb-6 flex items-center gap-3 p-4 bg-green-50 rounded-[12px] border border-green-200">
              <div className="text-green-600">
                <CheckIcon />
              </div>
              <div>
                <p className="text-green-800 font-medium">Upload concluído!</p>
                <p className="text-green-600 text-[14px]">Firmware pronto para distribuição</p>
              </div>
            </div>
          )}

          {/* Message */}
          {message && (
            <div className={`mb-6 p-4 rounded-[12px] ${
              message.type === 'success' 
                ? 'bg-green-50 border border-green-200 text-green-800' 
                : 'bg-red-50 border border-red-200 text-red-800'
            }`}>
              {message.text}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3">
            {status === 'idle' ? (
              <button
                onClick={simulateUpload}
                disabled={!file || !version.trim()}
                className="flex-1 py-3 px-6 bg-[#ff6200] text-white font-medium rounded-[12px] hover:bg-[#e55a00] transition-all disabled:bg-[#dde1e6] disabled:text-[#a2a9b0] disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <polyline points="17,8 12,3 7,8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <line x1="12" y1="3" x2="12" y2="15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>Enviar Firmware</span>
              </button>
            ) : status === 'uploading' ? (
              <button
                disabled
                className="flex-1 py-3 px-6 bg-[#dde1e6] text-[#697077] font-medium rounded-[12px] cursor-not-allowed flex items-center justify-center gap-2"
              >
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-[#ff6200]"></div>
                <span>Enviando...</span>
              </button>
            ) : (
              <button
                onClick={resetForm}
                className="flex-1 py-3 px-6 bg-[#ff6200] text-white font-medium rounded-[12px] hover:bg-[#e55a00] transition-all flex items-center justify-center gap-2"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M23 4V10H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M1 20V14H7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M3.51 9C4.01717 7.56678 4.87913 6.2854 6.01547 5.27542C7.1518 4.26543 8.52547 3.55976 10.0083 3.22426C11.4911 2.88875 13.0348 2.93434 14.4952 3.35677C15.9556 3.77921 17.2853 4.56471 18.36 5.64L23 10M1 14L5.64 18.36C6.71475 19.4353 8.04437 20.2208 9.50481 20.6432C10.9652 21.0657 12.5089 21.1113 13.9917 20.7758C15.4745 20.4402 16.8482 19.7346 17.9845 18.7246C19.1209 17.7146 19.9828 16.4332 20.49 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>Enviar Novo Firmware</span>
              </button>
            )}
          </div>
        </div>

        {/* Info Card */}
        <div className="bg-white rounded-[20px] p-6 shadow-sm w-full max-w-5xl mx-auto mt-6">
          <h3 className="text-[18px] font-bold text-[#424242] mb-4">
            Informações
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[#697077] text-[14px]">
            <div className="flex items-start gap-2">
              <span className="text-[#ff6200] font-bold">•</span>
              <span>Apenas arquivos com extensão <strong>.BIN</strong> são aceitos</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-[#ff6200] font-bold">•</span>
              <span>O firmware será armazenado no bucket S3 configurado</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-[#ff6200] font-bold">•</span>
              <span>Use o formato de versão semântica (ex: 1.0.0, 2.1.3)</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-[#ff6200] font-bold">•</span>
              <span>Após o upload, os dispositivos poderão baixar a atualização</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
